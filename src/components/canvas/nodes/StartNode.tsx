import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { StartNodeData } from '@/types/workflow';

interface CustomStartNodeData extends StartNodeData {
  selected?: boolean;
}

export const StartNode = memo(({ data, selected }: NodeProps<CustomStartNodeData>) => {
  return (
    <div
      className={`px-4 py-2 shadow-lg rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white min-w-[150px] ${
        selected ? 'ring-2 ring-green-300' : ''
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-white rounded-full"></div>
        <div className="font-semibold">{data.title || 'Start'}</div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
});

StartNode.displayName = 'StartNode';

