import { apiClient } from './apiClient';

// Re-export for backward compatibility
export const fetchAutomations = apiClient.getAutomations;
export const simulateWorkflow = apiClient.simulateWorkflow;

