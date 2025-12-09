import { NodeTypes } from 'reactflow';
import { StartNode } from '@/components/canvas/nodes/StartNode';
import { TaskNode } from '@/components/canvas/nodes/TaskNode';
import { ApprovalNode } from '@/components/canvas/nodes/ApprovalNode';
import { AutomatedStepNode } from '@/components/canvas/nodes/AutomatedStepNode';
import { EndNode } from '@/components/canvas/nodes/EndNode';

export const nodeTypes: NodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedStepNode,
  end: EndNode,
};

