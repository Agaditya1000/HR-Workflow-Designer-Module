import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { AutomatedStepNodeData } from '@/types/workflow';

interface CustomAutomatedStepNodeData extends AutomatedStepNodeData {
  selected?: boolean;
}

export const AutomatedStepNode = memo(({ data, selected }: NodeProps<CustomAutomatedStepNodeData>) => {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 text-white min-w-[180px] ${
        selected ? 'ring-2 ring-purple-300' : ''
      }`}
    >
      <div className="font-semibold mb-1">{data.title || 'Automated Step'}</div>
      {data.actionId && (
        <div className="text-xs opacity-90">Action: {data.actionId}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
});

AutomatedStepNode.displayName = 'AutomatedStepNode';

