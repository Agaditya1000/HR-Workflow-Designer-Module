import { Automation, WorkflowGraph, SimulationResult } from '@/types/workflow';

const API_BASE_URL = '/api';

export const apiClient = {
  // GET /automations
  async getAutomations(): Promise<Automation[]> {
    const response = await fetch(`${API_BASE_URL}/automations`);
    if (!response.ok) {
      throw new Error(`Failed to fetch automations: ${response.statusText}`);
    }
    return response.json();
  },

  // POST /simulate
  async simulateWorkflow(workflow: WorkflowGraph): Promise<SimulationResult> {
    const response = await fetch(`${API_BASE_URL}/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ workflow }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(error.error || `Simulation failed: ${response.statusText}`);
    }

    return response.json();
  },
};

