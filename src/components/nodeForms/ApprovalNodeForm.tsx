import { useState, useEffect } from 'react';
import { ApprovalNodeData } from '@/types/workflow';

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onUpdate: (data: Partial<ApprovalNodeData>) => void;
}

const APPROVER_ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'CEO'];

export const ApprovalNodeForm = ({ data, onUpdate }: ApprovalNodeFormProps) => {
  const [title, setTitle] = useState(data.title || '');
  const [approverRole, setApproverRole] = useState(data.approverRole || 'Manager');
  const [autoApproveThreshold, setAutoApproveThreshold] = useState(
    data.autoApproveThreshold?.toString() || '0'
  );

  useEffect(() => {
    setTitle(data.title || '');
    setApproverRole(data.approverRole || 'Manager');
    setAutoApproveThreshold(data.autoApproveThreshold?.toString() || '0');
  }, [data]);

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
          placeholder="Enter approval title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Approver Role
        </label>
        <select
          value={approverRole}
          onChange={(e) => {
            setApproverRole(e.target.value);
            onUpdate({ approverRole: e.target.value });
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Auto-Approve Threshold
        </label>
        <input
          type="number"
          value={autoApproveThreshold}
          onChange={(e) => {
            const value = e.target.value;
            setAutoApproveThreshold(value);
            onUpdate({ autoApproveThreshold: parseInt(value) || 0 });
          }}
          min="0"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="0"
        />
        <p className="mt-1 text-xs text-gray-500">
          Number of approvals required before auto-approval
        </p>
      </div>
    </div>
  );
};

