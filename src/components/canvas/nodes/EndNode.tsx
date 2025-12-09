import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { EndNodeData } from '@/types/workflow';
import { ErrorIndicator } from './ErrorIndicator';

interface CustomEndNodeData extends EndNodeData {
  selected?: boolean;
}

export const EndNode = memo(({ data, selected }: NodeProps<CustomEndNodeData>) => {
  return (
    <div
      className={`px-4 py-2 shadow-lg rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white min-w-[150px] ${
        selected ? 'ring-2 ring-red-300' : ''
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="font-semibold">{data.message || 'End'}</div>
        <div className="w-3 h-3 bg-white rounded-full"></div>
      </div>
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
    </div>
  );
});

EndNode.displayName = 'EndNode';

