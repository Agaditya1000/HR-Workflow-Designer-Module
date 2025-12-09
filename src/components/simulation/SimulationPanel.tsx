import { useState } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { serializeWorkflow } from '@/utils/serializer';
import { validateWorkflow } from '@/utils/validator';
import { simulateWorkflow } from '@/api/mockApi';
import { SimulationStep } from '@/types/workflow';

export const SimulationPanel = () => {
  const { nodes, edges } = useWorkflowStore();
  const [isRunning, setIsRunning] = useState(false);
  const [steps, setSteps] = useState<SimulationStep[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(true);

  const handleSimulate = async () => {
    setErrors([]);
    setSteps([]);

    // Serialize workflow
    const graph = serializeWorkflow(nodes, edges);

    // Validate workflow structure
    const validationErrors = validateWorkflow(graph);
    if (validationErrors.length > 0) {
      setErrors(validationErrors.map((e) => e.message));
      return;
    }

    setIsRunning(true);
    try {
      // Send to API
      const result = await simulateWorkflow(graph);
      setSteps(result.steps);
      if (!result.success && result.error) {
        setErrors([result.error]);
      }
    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'Simulation failed']);
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusColor = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'running':
        return 'text-blue-600 bg-blue-50';
      case 'failed':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
        >
          Open Simulation Panel
        </button>
      </div>
    );
  }

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40" style={{ height: '300px', maxHeight: '40vh' }}>
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800">Workflow Simulation</h3>
          <div className="flex gap-2">
            <button
              onClick={handleSimulate}
              disabled={isRunning || nodes.length === 0}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {isRunning ? 'Running...' : 'Run Simulation'}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm"
              title="Minimize"
            >
              ↓
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {errors.length > 0 && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-semibold text-red-800 mb-2">Validation Errors:</h4>
              <ul className="list-disc list-inside text-sm text-red-700">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {steps.length === 0 && !isRunning && (
            <div className="text-center text-gray-500 py-8">
              <p>Click "Run Simulation" to execute the workflow</p>
            </div>
          )}

          {isRunning && (
            <div className="text-center text-gray-500 py-8">
              <p>Simulating workflow execution...</p>
            </div>
          )}

          {steps.length > 0 && (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Execution Timeline
              </div>
              {steps.map((step, index) => (
                <div
                  key={`${step.nodeId}-${step.status}-${index}`}
                  className={`p-3 rounded-lg border-l-4 ${getStatusColor(step.status)} ${
                    step.status === 'completed' ? 'border-green-500' :
                    step.status === 'running' ? 'border-blue-500' :
                    step.status === 'failed' ? 'border-red-500' :
                    'border-gray-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium capitalize text-sm">{step.nodeType}</span>
                      <span className="text-xs opacity-60">({step.nodeId.substring(0, 8)}...)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                        step.status === 'completed' ? 'bg-green-100 text-green-700' :
                        step.status === 'running' ? 'bg-blue-100 text-blue-700' :
                        step.status === 'failed' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {step.status}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(step.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm mt-1">{step.message}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

