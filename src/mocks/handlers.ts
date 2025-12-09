import { http, HttpResponse } from 'msw';
import { Automation, WorkflowGraph, SimulationResult, SimulationStep } from '@/types/workflow';

// Mock automations data
// Must support GET /automations - Returns mock automated actions
const mockAutomations: Automation[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
];

export const handlers = [
  // GET /automations
  http.get('/api/automations', () => {
    return HttpResponse.json(mockAutomations);
  }),

  // POST /simulate
  http.post('/api/simulate', async ({ request }) => {
    const body = await request.json() as { workflow: WorkflowGraph };
    const { workflow } = body;
    const { nodes, edges } = workflow;

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const steps: SimulationStep[] = [];
    
    // Find start node
    const startNode = nodes.find((n) => n.type === 'start');
    if (!startNode) {
      return HttpResponse.json({
        steps: [],
        success: false,
        error: 'No start node found',
      } as SimulationResult);
    }

    // Build execution order (BFS traversal)
    const visited = new Set<string>();
    const queue: string[] = [startNode.id];
    const executionOrder: string[] = [];

    while (queue.length > 0) {
      const currentNodeId = queue.shift()!;
      if (visited.has(currentNodeId)) continue;

      visited.add(currentNodeId);
      executionOrder.push(currentNodeId);

      // Find connected nodes
      const connectedNodes = edges
        .filter((e) => e.source === currentNodeId)
        .map((e) => e.target);

      queue.push(...connectedNodes);
    }

    // Simulate execution with realistic timing
    let timestamp = Date.now();
    for (const nodeId of executionOrder) {
      const node = nodes.find((n) => n.id === nodeId);
      if (!node) continue;

      // Get node title based on type
      let nodeTitle = nodeId;
      if (node.type === 'end') {
        nodeTitle = (node.data as any).message || nodeId;
      } else {
        nodeTitle = (node.data as any).title || nodeId;
      }

      // Simulate pending state
      steps.push({
        nodeId,
        nodeType: node.type,
        status: 'pending',
        message: `Queued: ${nodeTitle}`,
        timestamp: timestamp++,
      });

      // Simulate running state
      await new Promise((resolve) => setTimeout(resolve, 200));
      steps.push({
        nodeId,
        nodeType: node.type,
        status: 'running',
        message: `Executing: ${nodeTitle}`,
        timestamp: timestamp++,
      });

      // Simulate completion (with occasional failures for automated steps)
      await new Promise((resolve) => setTimeout(resolve, 300));
      const shouldFail = node.type === 'automated' && Math.random() < 0.1; // 10% failure rate
      
      steps.push({
        nodeId,
        nodeType: node.type,
        status: shouldFail ? 'failed' : 'completed',
        message: shouldFail 
          ? `Failed: ${nodeTitle} - Error occurred during execution`
          : `Completed: ${nodeTitle}`,
        timestamp: timestamp++,
      });
    }

    return HttpResponse.json({
      steps,
      success: true,
    } as SimulationResult);
  }),
];

