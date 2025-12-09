import { create } from 'zustand';
import { ExtendedWorkflowNode } from './workflowStore';
import { Edge } from 'reactflow';

interface WorkflowState {
  nodes: ExtendedWorkflowNode[];
  edges: Edge[];
}

interface HistoryStore {
  past: WorkflowState[];
  future: WorkflowState[];
  maxHistorySize: number;
  
  // Actions
  pushState: (state: WorkflowState) => void;
  undo: () => WorkflowState | null;
  redo: () => WorkflowState | null;
  canUndo: () => boolean;
  canRedo: () => boolean;
  clear: () => void;
}

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  past: [],
  future: [],
  maxHistorySize: 50,

  pushState: (state) => {
    set((current) => {
      // Don't add if it's the same as the last state
      const lastState = current.past[current.past.length - 1];
      if (lastState && 
          JSON.stringify(lastState.nodes) === JSON.stringify(state.nodes) &&
          JSON.stringify(lastState.edges) === JSON.stringify(state.edges)) {
        return current; // No change, don't add to history
      }
      
      const newPast = [...current.past, state];
      // Limit history size
      if (newPast.length > current.maxHistorySize) {
        newPast.shift();
      }
      return {
        past: newPast,
        future: [], // Clear future when new action is performed
      };
    });
  },

  undo: () => {
    const { past } = get();
    if (past.length === 0) return null;
    if (past.length === 1) {
      // Only one state, can't undo
      return null;
    }

    // Get the previous state (second to last, since last is current)
    const currentState = past[past.length - 1];
    const previousState = past[past.length - 2];
    
    set((current) => ({
      past: current.past.slice(0, -1), // Remove current state
      future: [currentState, ...current.future], // Add current to future for redo
    }));

    return previousState;
  },

  redo: () => {
    const { future } = get();
    if (future.length === 0) return null;

    // Get the next state from future
    const nextState = future[0];
    set((current) => ({
      past: [...current.past, nextState],
      future: current.future.slice(1),
    }));

    return nextState;
  },

  canUndo: () => get().past.length > 1, // Need at least 2 states (current + previous)
  canRedo: () => get().future.length > 0,

  clear: () => set({ past: [], future: [] }),
}));

