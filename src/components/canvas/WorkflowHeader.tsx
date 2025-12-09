import { useRef, useState } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { useHistoryStore } from '@/store/historyStore';
import { downloadWorkflow, importWorkflow } from '@/utils/workflowExport';
import { useReactFlow } from 'reactflow';
import { nodeTemplates, createNodeFromTemplate } from '@/utils/nodeTemplates';

export const WorkflowHeader = () => {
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
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUndo = () => {
    if (!canUndo()) return;
    
    const state = undo();
    if (state) {
      // Skip history when restoring from undo
      setNodes(state.nodes, true);
      setEdges(state.edges, true);
      setTimeout(() => fitView(), 100);
    }
  };

  const handleRedo = () => {
    if (!canRedo()) return;
    
    const state = redo();
    if (state) {
      // Skip history when restoring from redo
      setNodes(state.nodes, true);
      setEdges(state.edges, true);
      setTimeout(() => fitView(), 100);
    }
  };

  const handleAutoLayout = () => {
    const startNode = nodes.find(n => n.type === 'start');
    if (!startNode) {
      alert('No start node found. Please add a start node first.');
      return;
    }

    const layoutedNodes = [...nodes];
    const visited = new Set<string>();
    const levels: Map<string, number> = new Map();
    const queue: Array<{ id: string; level: number }> = [{ id: startNode.id, level: 0 }];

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

    const nodesByLevel = new Map<number, string[]>();
    levels.forEach((level, nodeId) => {
      if (!nodesByLevel.has(level)) {
        nodesByLevel.set(level, []);
      }
      nodesByLevel.get(level)!.push(nodeId);
    });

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
    <div className="bg-white border-b border-gray-200 shadow-sm z-30 flex-shrink-0">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side - Title */}
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold text-gray-800">HR Workflow Designer</h1>
        </div>

        {/* Right side - Toolbar */}
        <div className="flex items-center gap-2">
          {/* Undo/Redo */}
          <button
            onClick={handleUndo}
            disabled={!canUndo()}
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded flex items-center gap-1.5 transition-colors"
            title="Undo (Ctrl+Z)"
          >
            <span>↶</span>
            <span>Undo</span>
          </button>
          <button
            onClick={handleRedo}
            disabled={!canRedo()}
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded flex items-center gap-1.5 transition-colors"
            title="Redo (Ctrl+Y)"
          >
            <span>↷</span>
            <span>Redo</span>
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Auto Layout */}
          <button
            onClick={handleAutoLayout}
            className="px-3 py-1.5 text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 rounded flex items-center gap-1.5 transition-colors"
            title="Auto-layout workflow"
          >
            <span>⚡</span>
            <span>Auto Layout</span>
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Export/Import */}
          <button
            onClick={handleExport}
            className="px-3 py-1.5 text-sm bg-green-50 hover:bg-green-100 text-green-700 rounded flex items-center gap-1.5 transition-colors"
            title="Export workflow as JSON"
          >
            <span>⬇</span>
            <span>Export</span>
          </button>
          <button
            onClick={handleImport}
            className="px-3 py-1.5 text-sm bg-purple-50 hover:bg-purple-100 text-purple-700 rounded flex items-center gap-1.5 transition-colors"
            title="Import workflow from JSON"
          >
            <span>⬆</span>
            <span>Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Templates */}
          <div className="relative">
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="px-3 py-1.5 text-sm bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded flex items-center gap-1.5 transition-colors"
              title="Node Templates"
            >
              <span>📦</span>
              <span>Templates</span>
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

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Clear */}
          <button
            onClick={() => {
              if (confirm('Are you sure you want to clear the workflow? This cannot be undone.')) {
                resetWorkflow();
                useHistoryStore.getState().clear();
              }
            }}
            className="px-3 py-1.5 text-sm bg-red-50 hover:bg-red-100 text-red-700 rounded flex items-center gap-1.5 transition-colors"
            title="Clear workflow"
          >
            <span>🗑</span>
            <span>Clear</span>
          </button>
        </div>
      </div>
    </div>
  );
};

