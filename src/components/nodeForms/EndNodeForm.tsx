import { useState, useEffect } from 'react';
import { EndNodeData } from '@/types/workflow';

interface EndNodeFormProps {
  data: EndNodeData;
  onUpdate: (data: Partial<EndNodeData>) => void;
}

export const EndNodeForm = ({ data, onUpdate }: EndNodeFormProps) => {
  const [message, setMessage] = useState(data.message || '');
  const [summary, setSummary] = useState(data.summary || false);

  useEffect(() => {
    setMessage(data.message || '');
    setSummary(data.summary || false);
  }, [data]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          End Message
        </label>
        <input
          type="text"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            onUpdate({ message: e.target.value });
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter end message"
        />
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={summary}
            onChange={(e) => {
              setSummary(e.target.checked);
              onUpdate({ summary: e.target.checked });
            }}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm font-medium text-gray-700">
            Show Summary
          </span>
        </label>
        <p className="mt-1 text-xs text-gray-500">
          Display a summary when the workflow completes
        </p>
      </div>
    </div>
  );
};

