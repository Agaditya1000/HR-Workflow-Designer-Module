import { ExtendedWorkflowNode } from '@/store/workflowStore';
import { NodeType } from '@/types/workflow';

export interface NodeTemplate {
  id: string;
  name: string;
  description: string;
  type: NodeType;
  data: any;
  icon?: string;
}

export const nodeTemplates: NodeTemplate[] = [
  {
    id: 'template-approval-hr',
    name: 'HR Approval',
    description: 'Standard HR approval step',
    type: 'approval',
    icon: '✓',
    data: {
      title: 'HR Approval',
      approverRole: 'HR Manager',
      autoApproveThreshold: 0,
    },
  },
  {
    id: 'template-task-onboarding',
    name: 'Onboarding Task',
    description: 'Employee onboarding task',
    type: 'task',
    icon: '📋',
    data: {
      title: 'Complete Onboarding',
      description: 'Employee onboarding process',
      assignee: 'HR Coordinator',
      dueDate: '',
      customFields: {},
    },
  },
  {
    id: 'template-automated-email',
    name: 'Send Email',
    description: 'Automated email notification',
    type: 'automated',
    icon: '📧',
    data: {
      title: 'Send Email Notification',
      actionId: 'send_email',
      actionParams: {},
    },
  },
  {
    id: 'template-approval-manager',
    name: 'Manager Approval',
    description: 'Manager approval step',
    type: 'approval',
    icon: '👔',
    data: {
      title: 'Manager Approval',
      approverRole: 'Manager',
      autoApproveThreshold: 0,
    },
  },
  {
    id: 'template-task-document',
    name: 'Document Review',
    description: 'Document review task',
    type: 'task',
    icon: '📄',
    data: {
      title: 'Review Documents',
      description: 'Review and verify documents',
      assignee: 'Document Reviewer',
      dueDate: '',
      customFields: {},
    },
  },
];

/**
 * Create a node from a template
 */
export const createNodeFromTemplate = (
  template: NodeTemplate,
  position: { x: number; y: number }
): ExtendedWorkflowNode => {
  return {
    id: `${template.type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: template.type,
    position,
    data: { ...template.data },
  };
};

