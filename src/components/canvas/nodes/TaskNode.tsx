import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { TaskNodeData } from '@/types/workflow';
import { ErrorIndicator } from './ErrorIndicator';

interface CustomTaskNodeData extends TaskNodeData {
  selected?: boolean;
  errors?: string[];
}

export const TaskNode = memo(({ data, selected }: NodeProps<CustomTaskNodeData>) => {
  const hasErrors = data.errors && data.errors.length > 0;

  return (
    <div
      className={`relative px-4 py-3 shadow-lg rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white min-w-[180px] ${
        selected ? 'ring-2 ring-blue-300' : ''
      } ${hasErrors ? 'ring-2 ring-red-500 ring-offset-2' : ''}`}
    >
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <ErrorIndicator errors={data.errors} />
      <div className="font-semibold mb-1">{data.title || 'Task'}</div>
      {data.assignee && (
        <div className="text-xs opacity-90">Assignee: {data.assignee}</div>
      )}
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
});

TaskNode.displayName = 'TaskNode';
