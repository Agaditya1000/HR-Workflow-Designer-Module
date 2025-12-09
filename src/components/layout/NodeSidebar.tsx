import { useCallback } from 'react';
import { NodeType } from '@/types/workflow';

const NODE_TYPES: Array<{ type: NodeType; label: string; icon: string; color: string }> = [
  { type: 'start', label: 'Start', icon: '▶', color: 'bg-green-500' },
  { type: 'task', label: 'Task', icon: '✓', color: 'bg-blue-500' },
  { type: 'approval', label: 'Approval', icon: '✓', color: 'bg-yellow-500' },
  { type: 'automated', label: 'Automated', icon: '⚡', color: 'bg-purple-500' },
  { type: 'end', label: 'End', icon: '■', color: 'bg-red-500' },
];

export const NodeSidebar = () => {
  const onDragStart = useCallback(
    (event: React.DragEvent, nodeType: NodeType) => {
      event.dataTransfer.setData('application/reactflow', nodeType);
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  return (
    <div className="w-full bg-white p-4 h-full overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Node Types</h2>
        <p className="text-xs text-gray-500">
          Drag and drop nodes onto the canvas
        </p>
      </div>
      <div className="space-y-2">
        {NODE_TYPES.map((node) => (
          <div
            key={node.type}
            draggable
            onDragStart={(e) => onDragStart(e, node.type)}
            className={`${node.color} text-white p-3 rounded-lg cursor-grab active:cursor-grabbing shadow-md hover:shadow-lg transition-shadow`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">{node.icon}</span>
              <span className="font-medium">{node.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

