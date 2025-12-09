import { WorkflowGraph, WorkflowNode } from '@/types/workflow';
import { ExtendedWorkflowNode } from '@/store/workflowStore';

export const serializeWorkflow = (nodes: ExtendedWorkflowNode[], edges: any[]): WorkflowGraph => {
  return {
    nodes: nodes.map((node) => ({
      id: node.id,
      type: node.type as any, // Allow custom node types
      position: node.position,
      data: node.data,
    })) as WorkflowNode[],
    edges: edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: edge.type,
    })),
  };
};

export const workflowToApiPayload = (graph: WorkflowGraph) => {
  return {
    workflow: {
      nodes: graph.nodes,
      edges: graph.edges,
    },
    metadata: {
      createdAt: new Date().toISOString(),
      version: '1.0',
    },
  };
};

