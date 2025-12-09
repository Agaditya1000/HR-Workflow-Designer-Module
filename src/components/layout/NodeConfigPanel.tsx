import { useWorkflowStore } from '@/store/workflowStore';
import { NodeType } from '@/types/workflow';
import {
  StartNodeForm,
  TaskNodeForm,
  ApprovalNodeForm,
  AutomatedStepNodeForm,
  EndNodeForm,
} from '@/components/nodeForms';
import { useWorkflowActions } from '@/hooks/useWorkflowActions';

export const NodeConfigPanel = () => {
  const { selectedNode, updateNodeData } = useWorkflowStore();
  const { handleUpdateNode } = useWorkflowActions();

  if (!selectedNode) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-6 h-full overflow-y-auto">
        <div className="text-center text-gray-500 mt-8">
          <p className="text-lg font-medium mb-2">No Node Selected</p>
          <p className="text-sm">Click on a node to configure it</p>
        </div>
      </div>
    );
  }

  const handleUpdate = (data: any) => {
    handleUpdateNode(selectedNode.id, data);
  };

  const renderForm = () => {
    switch (selectedNode.type) {
      case 'start':
        return <StartNodeForm data={selectedNode.data as any} onUpdate={handleUpdate} />;
      case 'task':
        return <TaskNodeForm data={selectedNode.data as any} onUpdate={handleUpdate} />;
      case 'approval':
        return <ApprovalNodeForm data={selectedNode.data as any} onUpdate={handleUpdate} />;
      case 'automated':
        return <AutomatedStepNodeForm data={selectedNode.data as any} onUpdate={handleUpdate} />;
      case 'end':
        return <EndNodeForm data={selectedNode.data as any} onUpdate={handleUpdate} />;
      default:
        return <div>Unknown node type</div>;
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-6 h-full overflow-y-auto">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-1">
          Configure Node
        </h2>
        <p className="text-sm text-gray-500 capitalize">{selectedNode.type} Node</p>
      </div>
      <div className="border-t border-gray-200 pt-4">{renderForm()}</div>
    </div>
  );
};

