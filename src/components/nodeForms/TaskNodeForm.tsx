import { useState, useEffect } from 'react';
import { TaskNodeData } from '@/types/workflow';

interface TaskNodeFormProps {
  data: TaskNodeData;
  onUpdate: (data: Partial<TaskNodeData>) => void;
}

export const TaskNodeForm = ({ data, onUpdate }: TaskNodeFormProps) => {
  const [title, setTitle] = useState(data.title || '');
  const [description, setDescription] = useState(data.description || '');
  const [assignee, setAssignee] = useState(data.assignee || '');
  const [dueDate, setDueDate] = useState(data.dueDate || '');
  const [customFields, setCustomFields] = useState<Array<{ key: string; value: string }>>(
    Object.entries(data.customFields || {}).map(([k, v]) => ({ key: k, value: v }))
  );

  useEffect(() => {
    setTitle(data.title || '');
    setDescription(data.description || '');
    setAssignee(data.assignee || '');
    setDueDate(data.dueDate || '');
    setCustomFields(Object.entries(data.customFields || {}).map(([k, v]) => ({ key: k, value: v })));
  }, [data]);

  const handleUpdate = () => {
    const customFieldsObj = customFields.reduce((acc, item) => {
      if (item.key) acc[item.key] = item.value;
      return acc;
    }, {} as Record<string, string>);

    onUpdate({
      title,
      description,
      assignee,
      dueDate,
      customFields: customFieldsObj,
    });
  };

  const addCustomField = () => {
    setCustomFields([...customFields, { key: '', value: '' }]);
  };

  const removeCustomField = (index: number) => {
    setCustomFields(customFields.filter((_, i) => i !== index));
  };

  const handleCustomFieldChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...customFields];
    updated[index] = { ...updated[index], [field]: value };
    setCustomFields(updated);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            onUpdate({ title: e.target.value });
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter task title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            onUpdate({ description: e.target.value });
          }}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter task description"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Assignee *
        </label>
        <input
          type="text"
          value={assignee}
          onChange={(e) => {
            setAssignee(e.target.value);
            onUpdate({ assignee: e.target.value });
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter assignee name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Due Date
        </label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => {
            setDueDate(e.target.value);
            onUpdate({ dueDate: e.target.value });
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Custom Fields
          </label>
          <button
            onClick={addCustomField}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            + Add Field
          </button>
        </div>
        <div className="space-y-2">
          {customFields.map((item, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={item.key}
                onChange={(e) => {
                  handleCustomFieldChange(index, 'key', e.target.value);
                  handleUpdate();
                }}
                placeholder="Key"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={item.value}
                onChange={(e) => {
                  handleCustomFieldChange(index, 'value', e.target.value);
                  handleUpdate();
                }}
                placeholder="Value"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => {
                  removeCustomField(index);
                  handleUpdate();
                }}
                className="px-3 py-2 text-red-600 hover:text-red-800"
              >
                ×
              </button>
            </div>
          ))}
          {customFields.length === 0 && (
            <p className="text-sm text-gray-500">No custom fields. Click "Add Field" to add one.</p>
          )}
        </div>
      </div>
    </div>
  );
};

