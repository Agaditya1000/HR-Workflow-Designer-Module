import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { ApprovalNodeData } from '@/types/workflow';
import { ErrorIndicator } from './ErrorIndicator';

interface CustomApprovalNodeData extends ApprovalNodeData {
  selected?: boolean;
}

export const ApprovalNode = memo(({ data, selected }: NodeProps<CustomApprovalNodeData>) => {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-600 text-white min-w-[180px] ${
        selected ? 'ring-2 ring-yellow-300' : ''
      }`}
    >
      <div className="font-semibold mb-1">{data.title || 'Approval'}</div>
      <div className="text-xs opacity-90">{data.approverRole}</div>
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
});

ApprovalNode.displayName = 'ApprovalNode';

