import { ConsultationState, ConsultationStep } from '@/types/ConsultationTypes';
import { isValidTierForService } from '@/config/RecommendationConfig';

type StateListener = (state: ConsultationState) => void;

export class ConsultationStateManager {
  private state: ConsultationState;
  private listeners: Set<StateListener>;
  private history: ConsultationState[];
  
  constructor(initialState: ConsultationState = { pathTaken: [], completedSteps: [] }) {
    this.state = initialState;
    this.listeners = new Set();
    this.history = [{ ...initialState }];
  }
  
  /**
   * Get immutable copy of current state
   */
  getState(): ConsultationState {
    return { ...this.state };
  }
  
  /**
   * Update state with validation
   */
  updateState(updates: Partial<ConsultationState>, currentStep: ConsultationStep): void {
    // Validate updates before applying
    this.validateUpdates(updates);
    
    // Apply updates immutably
    const newState: ConsultationState = {
      ...this.state,
      ...updates,
      pathTaken: [...(this.state.pathTaken || []), currentStep],
      completedSteps: [...(this.state.completedSteps || []), currentStep]
    };
    
    this.state = newState;
    
    // Track history for back button
    this.history.push({ ...newState });
    
    // Notify listeners
    this.notifyListeners();
  }
  
  /**
   * Update state without adding to path (for recalculations)
   */
  silentUpdate(updates: Partial<ConsultationState>): void {
    this.state = {
      ...this.state,
      ...updates
    };
    this.notifyListeners();
  }
  
  /**
   * Navigate back to previous state
   */
  goBack(): ConsultationState | null {
    if (this.history.length > 1) {
      this.history.pop(); // Remove current
      this.state = { ...this.history[this.history.length - 1] };
      this.notifyListeners();
      return this.getState();
    }
    return null;
  }
  
  /**
   * Get previous step from path
   */
  getPreviousStep(): ConsultationStep | null {
    const pathTaken = this.state.pathTaken || [];
    if (pathTaken.length > 0) {
      return pathTaken[pathTaken.length - 1] as ConsultationStep;
    }
    return null;
  }
  
  /**
   * Check if can go back
   */
  canGoBack(): boolean {
    return this.history.length > 1;
  }
  
  /**
   * Subscribe to state changes
   */
  subscribe(callback: StateListener): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }
  
  /**
   * Reset state to initial
   */
  reset(): void {
    const initialState: ConsultationState = { pathTaken: [], completedSteps: [] };
    this.state = initialState;
    this.history = [{ ...initialState }];
    this.notifyListeners();
  }
  
  /**
   * Validate state updates
   */
  private validateUpdates(updates: Partial<ConsultationState>): void {
    // Validate serviceType hasn't changed mid-flow (unless it's the first time)
    if (updates.serviceType && this.state.serviceType && 
        updates.serviceType !== this.state.serviceType) {
      console.warn(
        `Attempting to change service type from "${this.state.serviceType}" to "${updates.serviceType}". ` +
        `This may cause routing issues.`
      );
    }
    
    // Validate tier is valid for service
    if (updates.expectedTier && this.state.serviceType) {
      if (!isValidTierForService(this.state.serviceType, updates.expectedTier)) {
        throw new Error(
          `Invalid tier "${updates.expectedTier}" for service "${this.state.serviceType}". ` +
          `Use getValidTiersForService() to get valid tiers.`
        );
      }
    }
    
    // Validate budgetRange exists before checking mismatch
    if (updates.budgetMismatch && !this.state.budgetRange && !updates.budgetRange) {
      console.warn('Budget mismatch detected without budget range set');
    }
  }
  
  /**
   * Notify all listeners of state change
   */
  private notifyListeners(): void {
    this.listeners.forEach(callback => {
      try {
        callback(this.getState());
      } catch (error) {
        console.error('Error in state listener:', error);
      }
    });
  }
  
  /**
   * Debug helper: Get state history
   */
  getHistory(): ConsultationState[] {
    return [...this.history];
  }
  
  /**
   * Debug helper: Get current path
   */
  getCurrentPath(): string[] {
    return this.state.pathTaken || [];
  }
}

// Singleton instance for easier use
export const consultationStateManager = new ConsultationStateManager();
