import { useRef, useState } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { useHistoryStore } from '@/store/historyStore';
import { downloadWorkflow, importWorkflow } from '@/utils/workflowExport';
import { useReactFlow, Panel } from 'reactflow';
import { nodeTemplates, createNodeFromTemplate } from '@/utils/nodeTemplates';

export const WorkflowToolbar = () => {
  const { nodes, edges, setNodes, setEdges, resetWorkflow } = useWorkflowStore();
  const { undo, redo, canUndo, canRedo } = useHistoryStore();
  const { fitView, screenToFlowPosition } = useReactFlow();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showTemplates, setShowTemplates] = useState(false);

  const handleExport = () => {
    const name = prompt('Enter workflow name (optional):') || 'workflow';
    downloadWorkflow(nodes, edges, `${name}.json`, {
      name,
      description: 'Exported workflow',
    });
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = e.target?.result as string;
        const { nodes: importedNodes, edges: importedEdges } = importWorkflow(json);
        setNodes(importedNodes);
        setEdges(importedEdges);
        setTimeout(() => fitView(), 100);
        alert('Workflow imported successfully!');
      } catch (error) {
        alert(`Failed to import workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    };
    reader.readAsText(file);
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUndo = () => {
    const state = undo();
    if (state) {
      setNodes(state.nodes);
      setEdges(state.edges);
      setTimeout(() => fitView(), 100);
    }
  };

  const handleRedo = () => {
    const state = redo();
    if (state) {
      setNodes(state.nodes);
      setEdges(state.edges);
      setTimeout(() => fitView(), 100);
    }
  };

  const handleAutoLayout = () => {
    // Simple hierarchical layout
    const startNode = nodes.find(n => n.type === 'start');
    if (!startNode) {
      alert('No start node found. Please add a start node first.');
      return;
    }

    const layoutedNodes = [...nodes];
    const visited = new Set<string>();
    const levels: Map<string, number> = new Map();
    const queue: Array<{ id: string; level: number }> = [{ id: startNode.id, level: 0 }];

    // BFS to assign levels
    while (queue.length > 0) {
      const { id, level } = queue.shift()!;
      if (visited.has(id)) continue;
      visited.add(id);
      levels.set(id, level);

      const outgoingEdges = edges.filter(e => e.source === id);
      outgoingEdges.forEach(edge => {
        if (!visited.has(edge.target)) {
          queue.push({ id: edge.target, level: level + 1 });
        }
      });
    }

    // Group nodes by level
    const nodesByLevel = new Map<number, string[]>();
    levels.forEach((level, nodeId) => {
      if (!nodesByLevel.has(level)) {
        nodesByLevel.set(level, []);
      }
      nodesByLevel.get(level)!.push(nodeId);
    });

    // Position nodes
    const horizontalSpacing = 250;
    const verticalSpacing = 150;
    const startX = 400;
    const startY = 100;

    nodesByLevel.forEach((nodeIds, level) => {
      const count = nodeIds.length;
      const totalWidth = (count - 1) * horizontalSpacing;
      const startXForLevel = startX - totalWidth / 2;

      nodeIds.forEach((nodeId, index) => {
        const node = layoutedNodes.find(n => n.id === nodeId);
        if (node) {
          node.position = {
            x: startXForLevel + index * horizontalSpacing,
            y: startY + level * verticalSpacing,
          };
        }
      });
    });

    setNodes(layoutedNodes);
    setTimeout(() => fitView(), 100);
  };

  return (
    <Panel position="top-right" className="z-20" style={{ margin: '16px', marginLeft: '0' }}>
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-2 flex gap-2 flex-wrap max-w-full">
        {/* Undo/Redo */}
        <button
          onClick={handleUndo}
          disabled={!canUndo()}
          className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded flex items-center gap-1"
          title="Undo (Ctrl+Z)"
        >
          ↶ Undo
        </button>
        <button
          onClick={handleRedo}
          disabled={!canRedo()}
          className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded flex items-center gap-1"
          title="Redo (Ctrl+Y)"
        >
          ↷ Redo
        </button>

        <div className="w-px bg-gray-300 mx-1" />

        {/* Auto Layout */}
        <button
          onClick={handleAutoLayout}
          className="px-3 py-2 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded flex items-center gap-1"
          title="Auto-layout workflow"
        >
          ⚡ Auto Layout
        </button>

        <div className="w-px bg-gray-300 mx-1" />

        {/* Export/Import */}
        <button
          onClick={handleExport}
          className="px-3 py-2 text-sm bg-green-100 hover:bg-green-200 text-green-700 rounded flex items-center gap-1"
          title="Export workflow as JSON"
        >
          ⬇ Export
        </button>
        <button
          onClick={handleImport}
          className="px-3 py-2 text-sm bg-purple-100 hover:bg-purple-200 text-purple-700 rounded flex items-center gap-1"
          title="Import workflow from JSON"
        >
          ⬆ Import
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="w-px bg-gray-300 mx-1" />

        <div className="w-px bg-gray-300 mx-1" />

        {/* Templates */}
        <div className="relative">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="px-3 py-2 text-sm bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded flex items-center gap-1"
            title="Node Templates"
          >
            📦 Templates
          </button>
          {showTemplates && (
            <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
              <div className="p-2">
                <div className="text-xs font-semibold text-gray-600 mb-2 px-2">Node Templates</div>
                {nodeTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => {
                      const center = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
                      const position = screenToFlowPosition(center);
                      const newNode = createNodeFromTemplate(template, position);
                      setNodes([...nodes, newNode]);
                      setShowTemplates(false);
                      setTimeout(() => fitView(), 100);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded flex items-center gap-2 mb-1"
                  >
                    {template.icon && <span>{template.icon}</span>}
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800">{template.name}</div>
                      <div className="text-xs text-gray-500">{template.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="w-px bg-gray-300 mx-1" />

        {/* Clear */}
        <button
          onClick={() => {
            if (confirm('Are you sure you want to clear the workflow? This cannot be undone.')) {
              resetWorkflow();
              useHistoryStore.getState().clear();
            }
          }}
          className="px-3 py-2 text-sm bg-red-100 hover:bg-red-200 text-red-700 rounded flex items-center gap-1"
          title="Clear workflow"
        >
          🗑 Clear
        </button>
      </div>
    </Panel>
  );
};

