import { useCallback } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { NodeType } from '@/types/workflow';

export const useWorkflowActions = () => {
  const { addNode, deleteNode, deleteEdge, updateNodeData, resetWorkflow } = useWorkflowStore();

  const handleAddNode = useCallback(
    (type: NodeType, position: { x: number; y: number }) => {
      addNode(type, position);
    },
    [addNode]
  );

  const handleDeleteNode = useCallback(
    (nodeId: string) => {
      if (window.confirm('Are you sure you want to delete this node?')) {
        deleteNode(nodeId);
      }
    },
    [deleteNode]
  );

  const handleDeleteEdge = useCallback(
    (edgeId: string) => {
      deleteEdge(edgeId);
    },
    [deleteEdge]
  );

  const handleUpdateNode = useCallback(
    (nodeId: string, data: any) => {
      updateNodeData(nodeId, data);
    },
    [updateNodeData]
  );

  const handleReset = useCallback(() => {
    if (window.confirm('Are you sure you want to reset the entire workflow?')) {
      resetWorkflow();
    }
  }, [resetWorkflow]);

  return {
    handleAddNode,
    handleDeleteNode,
    handleDeleteEdge,
    handleUpdateNode,
    handleReset,
  };
};

