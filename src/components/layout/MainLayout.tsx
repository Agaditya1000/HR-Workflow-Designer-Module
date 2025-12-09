import { useState } from 'react';
import { ReactFlowProvider } from 'reactflow';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LeftNavigation } from '@/components/layout/LeftNavigation';
import { WorkflowCanvas } from '@/components/canvas/WorkflowCanvas';
import { SimulationPanel } from '@/components/simulation/SimulationPanel';
import { DashboardView } from '@/components/dashboard/DashboardView';

type NavigationItem = 
  | 'dashboard'
  | 'compliance'
  | 'scheduler'
  | 'analytics'
  | 'integrations'
  | 'repository'
  | 'workflows'
  | 'member'
  | 'inbox'
  | 'messages';

export const MainLayout = () => {
  const [currentPage, setCurrentPage] = useState<NavigationItem>('dashboard');

  const renderPage = () => {
    if (currentPage === 'workflows') {
      return (
        <ReactFlowProvider>
          <DashboardLayout>
            <div 
              className="relative w-full h-full" 
              style={{ 
                height: '100vh', 
                width: '100%',
                position: 'relative'
              }}
            >
              <WorkflowCanvas />
              <SimulationPanel />
            </div>
          </DashboardLayout>
        </ReactFlowProvider>
      );
    }

    // Dashboard and other pages
    return (
      <div className="flex-1 overflow-y-auto">
        {currentPage === 'dashboard' && <DashboardView />}
        {currentPage === 'compliance' && (
          <div className="w-full h-full flex items-center justify-center bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Compliance</h2>
              <p className="text-gray-600">Compliance management features coming soon</p>
            </div>
          </div>
        )}
        {currentPage === 'scheduler' && (
          <div className="w-full h-full flex items-center justify-center bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Scheduler</h2>
              <p className="text-gray-600">Scheduling features coming soon</p>
            </div>
          </div>
        )}
        {currentPage === 'analytics' && (
          <div className="w-full h-full flex items-center justify-center bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Analytics</h2>
              <p className="text-gray-600">Analytics dashboard coming soon</p>
            </div>
          </div>
        )}
        {currentPage === 'integrations' && (
          <div className="w-full h-full flex items-center justify-center bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Integrations</h2>
              <p className="text-gray-600">Integration management coming soon</p>
            </div>
          </div>
        )}
        {currentPage === 'repository' && (
          <div className="w-full h-full flex items-center justify-center bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Repository</h2>
              <p className="text-gray-600">Repository management coming soon</p>
            </div>
          </div>
        )}
        {currentPage === 'member' && (
          <div className="w-full h-full flex items-center justify-center bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Member</h2>
              <p className="text-gray-600">Member management coming soon</p>
            </div>
          </div>
        )}
        {currentPage === 'inbox' && (
          <div className="w-full h-full flex items-center justify-center bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Inbox</h2>
              <p className="text-gray-600">Inbox features coming soon</p>
            </div>
          </div>
        )}
        {currentPage === 'messages' && (
          <div className="w-full h-full flex items-center justify-center bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Messages</h2>
              <p className="text-gray-600">Messaging features coming soon</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Left Navigation */}
      <LeftNavigation currentPage={currentPage} onNavigate={setCurrentPage} />
      
      {/* Main Content */}
      <div className="flex-1 overflow-hidden" style={{ height: '100vh', width: '100%' }}>
        {renderPage()}
      </div>
    </div>
  );
};

