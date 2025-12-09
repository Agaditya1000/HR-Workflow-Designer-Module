import { WorkflowGraph } from '@/types/workflow';

export interface ValidationError {
  nodeId?: string;
  message: string;
}

export const validateWorkflow = (graph: WorkflowGraph): ValidationError[] => {
  const errors: ValidationError[] = [];
  const { nodes, edges } = graph;

  // Check for at least one start node
  const startNodes = nodes.filter((n) => n.type === 'start');
  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one Start node' });
  }
  if (startNodes.length > 1) {
    errors.push({ message: 'Workflow can only have one Start node' });
  }

  // Check for at least one end node
  const endNodes = nodes.filter((n) => n.type === 'end');
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one End node' });
  }

  // Check for cycles using DFS
  const hasCycle = detectCycles(nodes, edges);
  if (hasCycle) {
    errors.push({ message: 'Workflow contains cycles (circular dependencies)' });
  }

  // Check for isolated nodes (nodes with no connections)
  const connectedNodeIds = new Set<string>();
  edges.forEach((edge) => {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  });

  nodes.forEach((node) => {
    const isStartOrEnd = node.type === 'start' || node.type === 'end';
    const hasIncoming = edges.some((e) => e.target === node.id);
    const hasOutgoing = edges.some((e) => e.source === node.id);
    
    if (!isStartOrEnd && !hasIncoming && !hasOutgoing) {
      errors.push({
        nodeId: node.id,
        message: `Node "${(node.data as any).title || node.id}" is not connected to the workflow`,
      });
    }
  });

  // Check for missing connections (nodes that should be connected but aren't)
  nodes.forEach((node) => {
    if (node.type !== 'start' && node.type !== 'end') {
      const hasIncoming = edges.some((e) => e.target === node.id);
      if (!hasIncoming) {
        errors.push({
          nodeId: node.id,
          message: `Node "${(node.data as any).title || node.id}" has no incoming connections`,
        });
      }
    }
  });

  // Validate node-specific data
  nodes.forEach((node) => {
    if (node.type === 'start' && !('title' in node.data)) {
      errors.push({ nodeId: node.id, message: 'Start node must have a title' });
    }
    if (node.type === 'task') {
      const data = node.data as any;
      if (!data.title) {
        errors.push({
          nodeId: node.id,
          message: 'Task node must have a title',
        });
      }
    }
    if (node.type === 'automated') {
      const data = node.data as any;
      if (!data.actionId || data.actionId === '') {
        errors.push({
          nodeId: node.id,
          message: 'Automated step node must have an action selected',
        });
      }
    }
  });

  return errors;
};

// Detect cycles in the workflow graph using DFS
function detectCycles(nodes: any[], edges: any[]): boolean {
  // Build adjacency list
  const adjList = new Map<string, string[]>();
  nodes.forEach((node) => {
    adjList.set(node.id, []);
  });
  edges.forEach((edge) => {
    const targets = adjList.get(edge.source) || [];
    targets.push(edge.target);
    adjList.set(edge.source, targets);
  });

  const visited = new Set<string>();
  const recStack = new Set<string>();

  const dfs = (nodeId: string): boolean => {
    if (recStack.has(nodeId)) {
      return true; // Cycle detected
    }
    if (visited.has(nodeId)) {
      return false;
    }

    visited.add(nodeId);
    recStack.add(nodeId);

    const neighbors = adjList.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (dfs(neighbor)) {
        return true;
      }
    }

    recStack.delete(nodeId);
    return false;
  };

  for (const nodeId of adjList.keys()) {
    if (!visited.has(nodeId)) {
      if (dfs(nodeId)) {
        return true;
      }
    }
  }

  return false;
}

