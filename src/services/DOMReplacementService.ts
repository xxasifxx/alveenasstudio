export interface ReplacementConfig {
  transitionDuration: number;
  preserveLayout: boolean;
  fadeTransition: boolean;
  maintainScrollPosition: boolean;
  animationEasing: string;
  staggerDelay: number;
}

export interface ReplacementTask {
  id: string;
  targetSelector: string;
  newContent: HTMLElement | string;
  config: ReplacementConfig;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  startTime?: number;
  endTime?: number;
  originalElement?: HTMLElement;
  tempElement?: HTMLElement;
}

const DEFAULT_CONFIG: ReplacementConfig = {
  transitionDuration: 300,
  preserveLayout: true,
  fadeTransition: true,
  maintainScrollPosition: true,
  animationEasing: 'ease-in-out',
  staggerDelay: 50
};

export class DOMReplacementService {
  private tasks: Map<string, ReplacementTask> = new Map();
  private observers: Map<string, MutationObserver | IntersectionObserver> = new Map();
  private resizeObserver?: ResizeObserver;

  constructor() {
    this.setupResizeObserver();
  }

  // Replace content in a DOM element
  async replaceContent(
    targetSelector: string,
    newContent: HTMLElement | string,
    config: Partial<ReplacementConfig> = {}
  ): Promise<void> {
    const fullConfig = { ...DEFAULT_CONFIG, ...config };
    const taskId = `${targetSelector}-${Date.now()}`;

    const task: ReplacementTask = {
      id: taskId,
      targetSelector,
      newContent,
      config: fullConfig,
      status: 'pending',
      startTime: Date.now()
    };

    this.tasks.set(taskId, task);

    try {
      await this.executeReplacement(task);
      task.status = 'completed';
      task.endTime = Date.now();
    } catch (error) {
      task.status = 'failed';
      task.endTime = Date.now();
      console.error(`DOM replacement failed for ${targetSelector}:`, error);
      throw error;
    } finally {
      // Clean up after a delay
      setTimeout(() => {
        this.tasks.delete(taskId);
      }, 5000);
    }
  }

  // Execute the actual DOM replacement
  private async executeReplacement(task: ReplacementTask): Promise<void> {
    const targetElement = document.querySelector(task.targetSelector) as HTMLElement;
    if (!targetElement) {
      throw new Error(`Target element not found: ${task.targetSelector}`);
    }

    task.originalElement = targetElement;
    task.status = 'in-progress';

    // Create new element from content
    const newElement = this.createElementFromContent(task.newContent);
    
    // Measure original dimensions if preserving layout
    const originalDimensions = task.config.preserveLayout 
      ? this.measureElement(targetElement)
      : null;

    // Store scroll position if maintaining it
    const scrollPosition = task.config.maintainScrollPosition 
      ? { x: window.scrollX, y: window.scrollY }
      : null;

    if (task.config.fadeTransition) {
      await this.fadeReplacement(targetElement, newElement, task.config);
    } else {
      await this.directReplacement(targetElement, newElement, task.config);
    }

    // Restore layout if needed
    if (originalDimensions && task.config.preserveLayout) {
      this.restoreLayout(newElement, originalDimensions);
    }

    // Restore scroll position if needed
    if (scrollPosition && task.config.maintainScrollPosition) {
      window.scrollTo(scrollPosition.x, scrollPosition.y);
    }

    // Trigger any necessary re-flows or updates
    this.triggerReflow(newElement);
  }

  // Create HTML element from content
  private createElementFromContent(content: HTMLElement | string): HTMLElement {
    if (content instanceof HTMLElement) {
      return content.cloneNode(true) as HTMLElement;
    }

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    
    // If content has a single root element, return it
    if (tempDiv.children.length === 1) {
      return tempDiv.children[0] as HTMLElement;
    }
    
    // Otherwise, return the wrapper div
    return tempDiv;
  }

  // Measure element dimensions and position
  private measureElement(element: HTMLElement) {
    const rect = element.getBoundingClientRect();
    const computedStyle = window.getComputedStyle(element);
    
    return {
      width: rect.width,
      height: rect.height,
      top: rect.top,
      left: rect.left,
      margin: {
        top: parseFloat(computedStyle.marginTop),
        right: parseFloat(computedStyle.marginRight),
        bottom: parseFloat(computedStyle.marginBottom),
        left: parseFloat(computedStyle.marginLeft)
      },
      padding: {
        top: parseFloat(computedStyle.paddingTop),
        right: parseFloat(computedStyle.paddingRight),
        bottom: parseFloat(computedStyle.paddingBottom),
        left: parseFloat(computedStyle.paddingLeft)
      }
    };
  }

  // Fade transition replacement
  private async fadeReplacement(
    oldElement: HTMLElement,
    newElement: HTMLElement,
    config: ReplacementConfig
  ): Promise<void> {
    return new Promise((resolve) => {
      // Set up new element for fade-in
      newElement.style.opacity = '0';
      newElement.style.transition = `opacity ${config.transitionDuration}ms ${config.animationEasing}`;
      
      // Position new element
      const parent = oldElement.parentNode;
      if (!parent) {
        throw new Error('Target element has no parent');
      }

      // Insert new element after old element
      parent.insertBefore(newElement, oldElement.nextSibling);

      // Start fade out of old element
      oldElement.style.transition = `opacity ${config.transitionDuration}ms ${config.animationEasing}`;
      oldElement.style.opacity = '0';

      // Start fade in of new element
      requestAnimationFrame(() => {
        newElement.style.opacity = '1';
      });

      // Complete transition
      setTimeout(() => {
        // Remove old element
        if (oldElement.parentNode) {
          oldElement.parentNode.removeChild(oldElement);
        }
        
        // Clean up transition styles
        newElement.style.transition = '';
        
        resolve();
      }, config.transitionDuration);
    });
  }

  // Direct replacement without transition
  private async directReplacement(
    oldElement: HTMLElement,
    newElement: HTMLElement,
    config: ReplacementConfig
  ): Promise<void> {
    const parent = oldElement.parentNode;
    if (!parent) {
      throw new Error('Target element has no parent');
    }

    parent.replaceChild(newElement, oldElement);
  }

  // Restore layout dimensions
  private restoreLayout(element: HTMLElement, dimensions: any): void {
    // Apply minimum dimensions to prevent layout shift
    element.style.minWidth = `${dimensions.width}px`;
    element.style.minHeight = `${dimensions.height}px`;
    
    // Remove after a short delay to allow natural sizing
    setTimeout(() => {
      element.style.minWidth = '';
      element.style.minHeight = '';
    }, 100);
  }

  // Trigger reflow and any necessary updates
  private triggerReflow(element: HTMLElement): void {
    // Force reflow
    element.offsetHeight;
    
    // Dispatch custom event for any listeners
    const event = new CustomEvent('dom-replacement-complete', {
      detail: { element },
      bubbles: true
    });
    element.dispatchEvent(event);
    
    // Trigger any intersection observers
    if ('IntersectionObserver' in window) {
      // Small delay to ensure DOM is settled
      setTimeout(() => {
        const event = new Event('scroll');
        window.dispatchEvent(event);
      }, 10);
    }
  }

  // Replace multiple elements with staggered animation
  async replaceMultiple(
    replacements: Array<{
      selector: string;
      content: HTMLElement | string;
      config?: Partial<ReplacementConfig>;
    }>
  ): Promise<void> {
    const promises = replacements.map((replacement, index) => {
      const config = { ...DEFAULT_CONFIG, ...replacement.config };
      
      return new Promise<void>((resolve) => {
        setTimeout(async () => {
          try {
            await this.replaceContent(replacement.selector, replacement.content, config);
            resolve();
          } catch (error) {
            console.error(`Failed to replace ${replacement.selector}:`, error);
            resolve(); // Continue with other replacements
          }
        }, index * config.staggerDelay);
      });
    });

    await Promise.all(promises);
  }

  // Replace content when it becomes visible (intersection observer)
  replaceWhenVisible(
    targetSelector: string,
    newContent: HTMLElement | string,
    config: Partial<ReplacementConfig> = {}
  ): void {
    const targetElement = document.querySelector(targetSelector) as HTMLElement;
    if (!targetElement) {
      console.warn(`Target element not found for lazy replacement: ${targetSelector}`);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(async (entry) => {
          if (entry.isIntersecting) {
            try {
              await this.replaceContent(targetSelector, newContent, config);
              observer.disconnect();
              this.observers.delete(targetSelector);
            } catch (error) {
              console.error(`Lazy replacement failed for ${targetSelector}:`, error);
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    observer.observe(targetElement);
    this.observers.set(targetSelector, observer);
  }

  // Setup resize observer for layout preservation
  private setupResizeObserver(): void {
    if ('ResizeObserver' in window) {
      this.resizeObserver = new ResizeObserver((entries) => {
        entries.forEach((entry) => {
          // Handle any layout adjustments needed after resize
          const element = entry.target as HTMLElement;
          this.triggerReflow(element);
        });
      });
    }
  }

  // Observe element for resize changes
  observeResize(element: HTMLElement): void {
    if (this.resizeObserver) {
      this.resizeObserver.observe(element);
    }
  }

  // Stop observing element for resize changes
  unobserveResize(element: HTMLElement): void {
    if (this.resizeObserver) {
      this.resizeObserver.unobserve(element);
    }
  }

  // Get replacement task status
  getTaskStatus(taskId: string): ReplacementTask | undefined {
    return this.tasks.get(taskId);
  }

  // Get all active tasks
  getActiveTasks(): ReplacementTask[] {
    return Array.from(this.tasks.values()).filter(
      task => task.status === 'pending' || task.status === 'in-progress'
    );
  }

  // Cancel a replacement task
  cancelTask(taskId: string): void {
    const task = this.tasks.get(taskId);
    if (task && task.status !== 'completed') {
      task.status = 'failed';
      this.tasks.delete(taskId);
    }
  }

  // Cleanup all observers and tasks
  cleanup(): void {
    // Disconnect all intersection observers
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    
    // Disconnect resize observer
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    
    // Clear all tasks
    this.tasks.clear();
  }
}

// Global service instance
export const domReplacementService = new DOMReplacementService();

