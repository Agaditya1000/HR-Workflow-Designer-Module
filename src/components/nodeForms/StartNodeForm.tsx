import { useState, useEffect } from 'react';
import { StartNodeData } from '@/types/workflow';

interface StartNodeFormProps {
  data: StartNodeData;
  onUpdate: (data: Partial<StartNodeData>) => void;
}

export const StartNodeForm = ({ data, onUpdate }: StartNodeFormProps) => {
  const [title, setTitle] = useState(data.title || '');
  const [metadata, setMetadata] = useState<Array<{ key: string; value: string }>>(
    Object.entries(data.metadata || {}).map(([k, v]) => ({ key: k, value: v }))
  );

  useEffect(() => {
    setTitle(data.title || '');
    setMetadata(Object.entries(data.metadata || {}).map(([k, v]) => ({ key: k, value: v })));
  }, [data]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleMetadataChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...metadata];
    updated[index] = { ...updated[index], [field]: value };
    setMetadata(updated);
    
    const metadataObj = updated.reduce((acc, item) => {
      if (item.key) acc[item.key] = item.value;
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ metadata: metadataObj });
  };

  const addMetadataField = () => {
    setMetadata([...metadata, { key: '', value: '' }]);
  };

  const removeMetadataField = (index: number) => {
    const updated = metadata.filter((_, i) => i !== index);
    setMetadata(updated);
    
    const metadataObj = updated.reduce((acc, item) => {
      if (item.key) acc[item.key] = item.value;
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ metadata: metadataObj });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Start Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter start title"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Metadata (Key-Value Pairs)
          </label>
          <button
            onClick={addMetadataField}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            + Add Field
          </button>
        </div>
        <div className="space-y-2">
          {metadata.map((item, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={item.key}
                onChange={(e) => handleMetadataChange(index, 'key', e.target.value)}
                placeholder="Key"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={item.value}
                onChange={(e) => handleMetadataChange(index, 'value', e.target.value)}
                placeholder="Value"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => removeMetadataField(index)}
                className="px-3 py-2 text-red-600 hover:text-red-800"
              >
                ×
              </button>
            </div>
          ))}
          {metadata.length === 0 && (
            <p className="text-sm text-gray-500">No metadata fields. Click "Add Field" to add one.</p>
          )}
        </div>
      </div>
    </div>
  );
};

