import { useState, useEffect } from 'react';
import { AutomatedStepNodeData } from '@/types/workflow';
import { Automation } from '@/types/workflow';
import { fetchAutomations } from '@/api/mockApi';

interface AutomatedStepNodeFormProps {
  data: AutomatedStepNodeData;
  onUpdate: (data: Partial<AutomatedStepNodeData>) => void;
}

export const AutomatedStepNodeForm = ({ data, onUpdate }: AutomatedStepNodeFormProps) => {
  const [title, setTitle] = useState(data.title || '');
  const [actionId, setActionId] = useState(data.actionId || '');
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [actionParams, setActionParams] = useState<Record<string, string>>(data.actionParams || {});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchAutomations()
      .then((data) => {
        setAutomations(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Failed to load automations');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setTitle(data.title || '');
    setActionId(data.actionId || '');
    setActionParams(data.actionParams || {});
  }, [data]);

  const selectedAutomation = automations.find((a) => a.id === actionId);

  const handleActionChange = (newActionId: string) => {
    setActionId(newActionId);
    const newParams: Record<string, string> = {};
    const automation = automations.find((a) => a.id === newActionId);
    if (automation) {
      automation.params.forEach((param) => {
        newParams[param] = actionParams[param] || '';
      });
    }
    setActionParams(newParams);
    onUpdate({ actionId: newActionId, actionParams: newParams });
  };

  const handleParamChange = (param: string, value: string) => {
    const updated = { ...actionParams, [param]: value };
    setActionParams(updated);
    onUpdate({ actionParams: updated });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            onUpdate({ title: e.target.value });
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter step title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Action *
        </label>
        {loading ? (
          <div className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 text-sm">
            Loading actions...
          </div>
        ) : error ? (
          <div className="w-full px-3 py-2 border border-red-300 rounded-md bg-red-50 text-red-700 text-sm">
            {error}
          </div>
        ) : (
          <select
            value={actionId}
            onChange={(e) => handleActionChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select an action</option>
            {automations.map((automation) => (
              <option key={automation.id} value={automation.id}>
                {automation.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAutomation && selectedAutomation.params.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Action Parameters
          </label>
          <div className="space-y-2">
            {selectedAutomation.params.map((param) => (
              <div key={param}>
                <label className="block text-xs text-gray-600 mb-1">{param}</label>
                <input
                  type="text"
                  value={actionParams[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={`Enter ${param}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

