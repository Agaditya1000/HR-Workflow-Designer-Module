import { create } from 'zustand';
import { Node, Edge, addEdge, applyNodeChanges, applyEdgeChanges, Connection } from 'reactflow';
import { NodeType, NodeData } from '@/types/workflow';
import { useHistoryStore } from './historyStore';

// Extended node type to support custom node data
export type ExtendedWorkflowNode = Node & {
  type: string;
  data: any;
};

interface WorkflowStore {
  nodes: ExtendedWorkflowNode[];
  edges: Edge[];
  selectedNode: ExtendedWorkflowNode | null;
  setNodes: (nodes: ExtendedWorkflowNode[], skipHistory?: boolean) => void;
  setEdges: (edges: Edge[], skipHistory?: boolean) => void;
  onNodesChange: (changes: any) => void;
  onEdgesChange: (changes: any) => void;
  onConnect: (connection: Connection) => void;
  addNode: (type: NodeType, position: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<NodeData>) => void;
  selectNode: (nodeId: string | null) => void;
  deleteNode: (nodeId: string) => void;
  deleteEdge: (edgeId: string) => void;
  resetWorkflow: () => void;
}

const generateNodeId = (type: NodeType): string => {
  return `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const createDefaultNodeData = (type: NodeType): NodeData => {
  switch (type) {
    case 'start':
      return { title: '', metadata: {} };
    case 'task':
      return { 
        title: '', 
        description: '', 
        assignee: '', 
        dueDate: '', 
        customFields: {} 
      };
    case 'approval':
      return { 
        title: '', 
        approverRole: '', 
        autoApproveThreshold: 0 
      };
    case 'automated':
      return { 
        title: '', 
        actionId: '', 
        actionParams: {} 
      };
    case 'end':
      return { message: '', summary: false };
    default:
      throw new Error(`Unknown node type: ${type}`);
  }
};

export const useWorkflowStore = create<WorkflowStore>((set, get) => {
  // Helper to save state to history
  const saveToHistory = () => {
    const state = get();
    useHistoryStore.getState().pushState({
      nodes: [...state.nodes],
      edges: [...state.edges],
    });
  };

  return {
    nodes: [],
    edges: [],
    selectedNode: null,

    setNodes: (nodes, skipHistory = false) => {
      if (!skipHistory) {
        saveToHistory();
      }
      set({ nodes });
    },
    setEdges: (edges, skipHistory = false) => {
      if (!skipHistory) {
        saveToHistory();
      }
      set({ edges });
    },

    onNodesChange: (changes: any) => {
      const newNodes = applyNodeChanges(changes, get().nodes) as ExtendedWorkflowNode[];
      // Only save to history if there are actual changes (not just selection/position)
      if (changes.some((c: any) => c.type !== 'select' && c.type !== 'position')) {
        saveToHistory();
      }
      set({ nodes: newNodes });
    },

    onEdgesChange: (changes: any) => {
      const newEdges = applyEdgeChanges(changes, get().edges);
      // Only save to history if there are actual changes (not just selection)
      if (changes.some((c: any) => c.type !== 'select')) {
        saveToHistory();
      }
      set({ edges: newEdges });
    },

    onConnect: (connection) => {
      saveToHistory();
      set({
        edges: addEdge(connection, get().edges),
      });
    },

    addNode: (type, position) => {
      const existingNodes = get().nodes;
      
      // Prevent multiple start nodes
      if (type === 'start' && existingNodes.some(n => n.type === 'start')) {
        alert('Only one Start node is allowed in a workflow');
        return;
      }

      saveToHistory();
      const newNode: ExtendedWorkflowNode = {
        id: generateNodeId(type),
        type,
        position,
        data: createDefaultNodeData(type),
      };

      set({ nodes: [...existingNodes, newNode] });
    },

    updateNodeData: (nodeId, data) => {
      saveToHistory();
      set({
        nodes: get().nodes.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, ...data } }
            : node
        ),
        selectedNode: get().selectedNode?.id === nodeId
          ? { ...get().selectedNode!, data: { ...get().selectedNode!.data, ...data } }
          : get().selectedNode,
      });
    },

    selectNode: (nodeId) => {
      if (!nodeId) {
        set({ selectedNode: null });
        return;
      }
      const node = get().nodes.find((n) => n.id === nodeId);
      set({ selectedNode: node || null });
    },

    deleteNode: (nodeId) => {
      saveToHistory();
      const { nodes, edges } = get();
      set({
        nodes: nodes.filter((n) => n.id !== nodeId),
        edges: edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
        selectedNode: get().selectedNode?.id === nodeId ? null : get().selectedNode,
      });
    },

    deleteEdge: (edgeId) => {
      saveToHistory();
      set({
        edges: get().edges.filter((e) => e.id !== edgeId),
      });
    },

    resetWorkflow: () => {
      useHistoryStore.getState().clear();
      set({ nodes: [], edges: [], selectedNode: null });
    },
  };
});

