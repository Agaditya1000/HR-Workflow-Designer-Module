import React, { useCallback, useRef, useEffect, useState } from 'react';
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useReactFlow,
  Node as ReactFlowNode,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '@/store/workflowStore';
import { nodeTypes } from '@/config/nodeTypes';
import { NodeType } from '@/types/workflow';
import { useWorkflowActions } from '@/hooks/useWorkflowActions';
import { WorkflowHeader } from './WorkflowHeader';
import { validateWorkflow } from '@/utils/validator';
import { serializeWorkflow } from '@/utils/serializer';
import { ExtendedWorkflowNode } from '@/store/workflowStore';
import { useHistoryStore } from '@/store/historyStore';

interface WorkflowCanvasProps {
  onNodeClick?: (nodeId: string | null) => void;
}

// Component to handle drag and drop - must be inside ReactFlow
const DragDropHandler = ({ reactFlowWrapper }: { reactFlowWrapper: React.RefObject<HTMLDivElement> }) => {
  const { screenToFlowPosition } = useReactFlow();
  const { handleAddNode } = useWorkflowActions();

  useEffect(() => {
    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'move';
      }
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      const type = e.dataTransfer?.getData('application/reactflow') as NodeType;
      if (type && reactFlowWrapper.current) {
        const position = screenToFlowPosition({
          x: e.clientX,
          y: e.clientY,
        });
        handleAddNode(type, position);
      }
    };

    const wrapper = reactFlowWrapper.current;
    if (wrapper) {
      wrapper.addEventListener('dragover', handleDragOver);
      wrapper.addEventListener('drop', handleDrop);
      return () => {
        wrapper.removeEventListener('dragover', handleDragOver);
        wrapper.removeEventListener('drop', handleDrop);
      };
    }
  }, [screenToFlowPosition, handleAddNode, reactFlowWrapper]);

  return null;
};

export const WorkflowCanvas = ({ onNodeClick }: WorkflowCanvasProps) => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    selectNode,
    deleteNode,
    selectedNode,
  } = useWorkflowStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [validationErrors, setValidationErrors] = useState<Map<string, string[]>>(new Map());
  const { undo, redo, canUndo, canRedo } = useHistoryStore();

  // Debug: Log to ensure component is rendering
  useEffect(() => {
    console.log('WorkflowCanvas rendered', { 
      nodesCount: nodes.length, 
      edgesCount: edges.length,
      reactFlowWrapper: reactFlowWrapper.current ? 'exists' : 'null'
    });
  }, [nodes.length, edges.length]);

  // Validate workflow and mark nodes with errors
  useEffect(() => {
    if (nodes.length > 0) {
      const graph = serializeWorkflow(nodes, edges);
      const errors = validateWorkflow(graph);
      const errorMap = new Map<string, string[]>();

      errors.forEach(error => {
        if (error.nodeId) {
          const existing = errorMap.get(error.nodeId) || [];
          errorMap.set(error.nodeId, [...existing, error.message]);
        }
      });

      setValidationErrors(errorMap);
    } else {
      setValidationErrors(new Map());
    }
  }, [nodes, edges]);

  // Add error markers to nodes
  const nodesWithErrors: ExtendedWorkflowNode[] = nodes.map(node => {
    const errors = validationErrors.get(node.id);
    if (errors && errors.length > 0) {
      return {
        ...node,
        data: {
          ...node.data,
          errors,
        },
      };
    }
    return node;
  });

  const onNodeClickHandler = useCallback(
    (_event: React.MouseEvent, node: ReactFlowNode) => {
      selectNode(node.id);
      onNodeClick?.(node.id);
    },
    [selectNode, onNodeClick]
  );

  const onPaneClick = useCallback(() => {
    selectNode(null);
    onNodeClick?.(null);
  }, [selectNode, onNodeClick]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      // Delete node
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedNode) {
        event.preventDefault();
        deleteNode(selectedNode.id);
        return;
      }

      // Undo (Ctrl+Z or Cmd+Z)
      if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey) {
        event.preventDefault();
        if (canUndo()) {
          const state = undo();
          if (state) {
            // Skip history when restoring from undo
            useWorkflowStore.getState().setNodes(state.nodes, true);
            useWorkflowStore.getState().setEdges(state.edges, true);
          }
        }
        return;
      }

      // Redo (Ctrl+Y or Ctrl+Shift+Z or Cmd+Shift+Z)
      if (
        ((event.ctrlKey || event.metaKey) && event.key === 'y') ||
        ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'z')
      ) {
        event.preventDefault();
        if (canRedo()) {
          const state = redo();
          if (state) {
            // Skip history when restoring from redo
            useWorkflowStore.getState().setNodes(state.nodes, true);
            useWorkflowStore.getState().setEdges(state.edges, true);
          }
        }
        return;
      }
    },
    [selectedNode, deleteNode, undo, redo, canUndo, canRedo]
  );

  return (
    <div
      ref={reactFlowWrapper}
      className="w-full h-full flex flex-col"
      style={{ 
        height: '100%', 
        width: '100%',
        position: 'relative',
        minHeight: '600px'
      }}
      onKeyDown={onKeyDown}
      tabIndex={0}
    >
      {/* Header Bar */}
      <WorkflowHeader />
      
      {/* Canvas Area */}
      <div className="flex-1 relative" style={{ overflow: 'hidden' }}>
        <ReactFlow
          nodes={nodesWithErrors}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClickHandler}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
          style={{ width: '100%', height: '100%' }}
          defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        >
          <Background 
          variant={BackgroundVariant.Dots}
          gap={20} 
          size={1}
          color="#e5e7eb"
        />
        <Controls position="bottom-left" />
        <MiniMap
          position="bottom-right"
          nodeColor={(node: ReactFlowNode) => {
            const colors: Record<string, string> = {
              start: '#10b981',
              task: '#3b82f6',
              approval: '#eab308',
              automated: '#a855f7',
              end: '#ef4444',
            };
            return colors[node.type || 'task'] || '#gray';
          }}
        />
          <DragDropHandler reactFlowWrapper={reactFlowWrapper} />
        </ReactFlow>
      </div>
    </div>
  );
};
