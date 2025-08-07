import { contentModules, ContentModule } from '@/content';

export interface LoadingTask {
  id: string;
  moduleId: string;
  priority: number;
  status: 'pending' | 'loading' | 'completed' | 'failed';
  progress: number;
  startTime?: number;
  endTime?: number;
  error?: Error;
  retryCount: number;
  maxRetries: number;
}

export interface LoadingQueue {
  tasks: LoadingTask[];
  activeTask?: LoadingTask;
  completedTasks: LoadingTask[];
  failedTasks: LoadingTask[];
}

export interface LoadingServiceConfig {
  maxConcurrentLoads: number;
  retryDelay: number;
  maxRetries: number;
  timeoutMs: number;
  priorityThreshold: number;
}

const DEFAULT_CONFIG: LoadingServiceConfig = {
  maxConcurrentLoads: 3,
  retryDelay: 1000,
  maxRetries: 3,
  timeoutMs: 10000,
  priorityThreshold: 5
};

export class ProgressiveLoadingService {
  private config: LoadingServiceConfig;
  private queue: LoadingQueue;
  private contentCache: Map<string, any>;
  private loadingPromises: Map<string, Promise<any>>;
  private subscribers: Map<string, Set<(data: any) => void>>;
  private globalSubscribers: Set<(queue: LoadingQueue) => void>;
  private isProcessing: boolean = false;

  constructor(config: Partial<LoadingServiceConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.queue = {
      tasks: [],
      completedTasks: [],
      failedTasks: []
    };
    this.contentCache = new Map();
    this.loadingPromises = new Map();
    this.subscribers = new Map();
    this.globalSubscribers = new Set();
  }

  // Add a loading task to the queue
  addTask(moduleId: string, priority: number = 5): string {
    const taskId = `${moduleId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const task: LoadingTask = {
      id: taskId,
      moduleId,
      priority,
      status: 'pending',
      progress: 0,
      retryCount: 0,
      maxRetries: this.config.maxRetries
    };

    // Insert task in priority order (higher priority first)
    const insertIndex = this.queue.tasks.findIndex(t => t.priority < priority);
    if (insertIndex === -1) {
      this.queue.tasks.push(task);
    } else {
      this.queue.tasks.splice(insertIndex, 0, task);
    }

    this.notifyGlobalSubscribers();
    this.processQueue();
    
    return taskId;
  }

  // Subscribe to content loading for a specific module
  subscribe(moduleId: string, callback: (data: any) => void): () => void {
    if (!this.subscribers.has(moduleId)) {
      this.subscribers.set(moduleId, new Set());
    }
    
    this.subscribers.get(moduleId)!.add(callback);
    
    // If content is already cached, notify immediately
    if (this.contentCache.has(moduleId)) {
      callback(this.contentCache.get(moduleId));
    }
    
    return () => {
      this.subscribers.get(moduleId)?.delete(callback);
    };
  }

  // Subscribe to global queue changes
  subscribeToQueue(callback: (queue: LoadingQueue) => void): () => void {
    this.globalSubscribers.add(callback);
    callback(this.queue); // Notify immediately with current state
    
    return () => {
      this.globalSubscribers.delete(callback);
    };
  }

  // Get cached content for a module
  getContent(moduleId: string): any | null {
    return this.contentCache.get(moduleId) || null;
  }

  // Check if content is cached
  isCached(moduleId: string): boolean {
    return this.contentCache.has(moduleId);
  }

  // Get loading status for a module
  getLoadingStatus(moduleId: string): 'not-started' | 'pending' | 'loading' | 'completed' | 'failed' {
    const activeTask = this.queue.activeTask;
    if (activeTask?.moduleId === moduleId) {
      return activeTask.status;
    }
    
    const pendingTask = this.queue.tasks.find(t => t.moduleId === moduleId);
    if (pendingTask) {
      return pendingTask.status;
    }
    
    const completedTask = this.queue.completedTasks.find(t => t.moduleId === moduleId);
    if (completedTask) {
      return 'completed';
    }
    
    const failedTask = this.queue.failedTasks.find(t => t.moduleId === moduleId);
    if (failedTask) {
      return 'failed';
    }
    
    return 'not-started';
  }

  // Process the loading queue
  private async processQueue(): Promise<void> {
    if (this.isProcessing || this.queue.tasks.length === 0) {
      return;
    }

    this.isProcessing = true;

    try {
      while (this.queue.tasks.length > 0) {
        const task = this.queue.tasks.shift()!;
        await this.processTask(task);
      }
    } finally {
      this.isProcessing = false;
    }
  }

  // Process a single loading task
  private async processTask(task: LoadingTask): Promise<void> {
    this.queue.activeTask = task;
    task.status = 'loading';
    task.startTime = Date.now();
    
    this.notifyGlobalSubscribers();

    try {
      const content = await this.loadModuleContent(task);
      
      // Cache the content
      this.contentCache.set(task.moduleId, content);
      
      // Update task status
      task.status = 'completed';
      task.endTime = Date.now();
      task.progress = 100;
      
      // Move to completed tasks
      this.queue.completedTasks.push(task);
      
      // Notify subscribers
      this.notifyModuleSubscribers(task.moduleId, content);
      
    } catch (error) {
      await this.handleTaskError(task, error as Error);
    } finally {
      this.queue.activeTask = undefined;
      this.notifyGlobalSubscribers();
    }
  }

  // Load content for a specific module
  private async loadModuleContent(task: LoadingTask): Promise<any> {
    const module = contentModules.find(m => m.id === task.moduleId);
    if (!module) {
      throw new Error(`Module ${task.moduleId} not found`);
    }

    // Check if already loading
    if (this.loadingPromises.has(task.moduleId)) {
      return this.loadingPromises.get(task.moduleId);
    }

    // Create loading promise with timeout
    const loadingPromise = Promise.race([
      module.dynamicContent(),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Loading timeout')), this.config.timeoutMs)
      )
    ]);

    this.loadingPromises.set(task.moduleId, loadingPromise);

    try {
      const content = await loadingPromise;
      this.loadingPromises.delete(task.moduleId);
      return content;
    } catch (error) {
      this.loadingPromises.delete(task.moduleId);
      throw error;
    }
  }

  // Handle task errors and retries
  private async handleTaskError(task: LoadingTask, error: Error): Promise<void> {
    task.error = error;
    task.retryCount++;

    if (task.retryCount <= task.maxRetries) {
      // Retry with exponential backoff
      const delay = this.config.retryDelay * Math.pow(2, task.retryCount - 1);
      
      setTimeout(() => {
        task.status = 'pending';
        task.error = undefined;
        
        // Re-add to queue with lower priority
        const newPriority = Math.max(1, task.priority - 1);
        task.priority = newPriority;
        
        const insertIndex = this.queue.tasks.findIndex(t => t.priority < newPriority);
        if (insertIndex === -1) {
          this.queue.tasks.push(task);
        } else {
          this.queue.tasks.splice(insertIndex, 0, task);
        }
        
        this.notifyGlobalSubscribers();
        this.processQueue();
      }, delay);
    } else {
      // Max retries exceeded
      task.status = 'failed';
      task.endTime = Date.now();
      this.queue.failedTasks.push(task);
    }
  }

  // Notify subscribers for a specific module
  private notifyModuleSubscribers(moduleId: string, content: any): void {
    const moduleSubscribers = this.subscribers.get(moduleId);
    if (moduleSubscribers) {
      moduleSubscribers.forEach(callback => {
        try {
          callback(content);
        } catch (error) {
          console.error(`Error in subscriber callback for ${moduleId}:`, error);
        }
      });
    }
  }

  // Notify global queue subscribers
  private notifyGlobalSubscribers(): void {
    this.globalSubscribers.forEach(callback => {
      try {
        callback(this.queue);
      } catch (error) {
        console.error('Error in global queue subscriber:', error);
      }
    });
  }

  // Preload modules with high priority
  preloadModules(moduleIds: string[], priority: number = 8): void {
    moduleIds.forEach(moduleId => {
      if (!this.isCached(moduleId) && this.getLoadingStatus(moduleId) === 'not-started') {
        this.addTask(moduleId, priority);
      }
    });
  }

  // Clear cache for a specific module
  clearCache(moduleId: string): void {
    this.contentCache.delete(moduleId);
    this.loadingPromises.delete(moduleId);
  }

  // Clear all cache
  clearAllCache(): void {
    this.contentCache.clear();
    this.loadingPromises.clear();
  }

  // Get queue statistics
  getQueueStats() {
    return {
      pending: this.queue.tasks.length,
      active: this.queue.activeTask ? 1 : 0,
      completed: this.queue.completedTasks.length,
      failed: this.queue.failedTasks.length,
      cached: this.contentCache.size,
      totalProcessed: this.queue.completedTasks.length + this.queue.failedTasks.length
    };
  }

  // Pause queue processing
  pause(): void {
    this.isProcessing = false;
  }

  // Resume queue processing
  resume(): void {
    if (!this.isProcessing && this.queue.tasks.length > 0) {
      this.processQueue();
    }
  }
}

// Global service instance
export const progressiveLoadingService = new ProgressiveLoadingService();

