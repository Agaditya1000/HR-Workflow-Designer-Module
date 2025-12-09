import React, { useState } from 'react';
import { NodeSidebar } from './NodeSidebar';
import { NodeConfigPanel } from './NodeConfigPanel';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [showNodeSidebar, setShowNodeSidebar] = useState(true);

  return (
    <div className="flex flex-1 bg-gray-50 overflow-hidden" style={{ height: '100vh' }}>
      {/* Node Sidebar (Collapsible) */}
      {showNodeSidebar && (
        <div className="w-64 bg-white border-r border-gray-200 relative flex-shrink-0 h-full">
          <button
            onClick={() => setShowNodeSidebar(false)}
            className="absolute top-2 right-2 z-10 p-1.5 text-gray-400 hover:text-gray-600 bg-white rounded shadow-sm hover:bg-gray-50"
            title="Hide sidebar"
          >
            ←
          </button>
          <NodeSidebar />
        </div>
      )}

      {!showNodeSidebar && (
        <button
          onClick={() => setShowNodeSidebar(true)}
          className="fixed left-64 top-1/2 -translate-y-1/2 z-30 bg-white border border-gray-200 rounded-r-lg px-2 py-4 shadow-lg hover:bg-gray-50 transition-all"
          title="Show node types"
        >
          <span className="text-lg text-gray-600">→</span>
        </button>
      )}

      {/* Main Canvas Area */}
      <div 
        className="flex-1 relative" 
        style={{ 
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div style={{ flex: 1, position: 'relative', width: '100%', height: '100%' }}>
          {children}
        </div>
      </div>

      {/* Right Side - Node Config Panel */}
      <NodeConfigPanel />
    </div>
  );
};

