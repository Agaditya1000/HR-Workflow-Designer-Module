import { ExtendedWorkflowNode } from '@/store/workflowStore';
import { Edge } from 'reactflow';

export interface WorkflowExport {
  version: string;
  exportedAt: string;
  nodes: ExtendedWorkflowNode[];
  edges: Edge[];
  metadata?: {
    name?: string;
    description?: string;
    author?: string;
  };
}

/**
 * Export workflow to JSON
 */
export const exportWorkflow = (
  nodes: ExtendedWorkflowNode[],
  edges: Edge[],
  metadata?: WorkflowExport['metadata']
): string => {
  const exportData: WorkflowExport = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    nodes,
    edges,
    metadata,
  };

  return JSON.stringify(exportData, null, 2);
};

/**
 * Import workflow from JSON
 */
export const importWorkflow = (jsonString: string): { nodes: ExtendedWorkflowNode[]; edges: Edge[] } => {
  try {
    const data: WorkflowExport = JSON.parse(jsonString);
    
    if (!data.nodes || !data.edges) {
      throw new Error('Invalid workflow format: missing nodes or edges');
    }

    return {
      nodes: data.nodes as ExtendedWorkflowNode[],
      edges: data.edges,
    };
  } catch (error) {
    throw new Error(`Failed to import workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

/**
 * Download workflow as JSON file
 */
export const downloadWorkflow = (
  nodes: ExtendedWorkflowNode[],
  edges: Edge[],
  filename: string = 'workflow.json',
  metadata?: WorkflowExport['metadata']
) => {
  const json = exportWorkflow(nodes, edges, metadata);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

