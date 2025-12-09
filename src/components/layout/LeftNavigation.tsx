import { useState } from 'react';
import logoImage from '@/images/logo.png.jpg';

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

interface NavItem {
  id: NavigationItem;
  label: string;
  icon: string;
  badge?: number;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

// Grid icon component for Dashboard
const GridIcon = ({ className }: { className?: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className={className}>
    <rect x="1" y="1" width="4" height="4" />
    <rect x="6" y="1" width="4" height="4" />
    <rect x="11" y="1" width="4" height="4" />
    <rect x="1" y="6" width="4" height="4" />
    <rect x="6" y="6" width="4" height="4" />
    <rect x="11" y="6" width="4" height="4" />
    <rect x="1" y="11" width="4" height="4" />
    <rect x="6" y="11" width="4" height="4" />
    <rect x="11" y="11" width="4" height="4" />
  </svg>
);

const navSections: NavSection[] = [
  {
    title: 'General',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'grid' }, // Special case for grid icon
      { id: 'compliance', label: 'Compliance', icon: '🛡️' },
      { id: 'scheduler', label: 'Scheduler', icon: '🕐' },
      { id: 'analytics', label: 'Analytics', icon: '📊' },
    ],
  },
  {
    title: 'Automation',
    items: [
      { id: 'integrations', label: 'Integrations', icon: '🔗' },
      { id: 'repository', label: 'Repository', icon: '📦' },
      { id: 'workflows', label: 'Workflows', icon: '✓' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { id: 'member', label: 'Member', icon: '👥' },
      { id: 'inbox', label: 'Inbox', icon: '📬' },
      { id: 'messages', label: 'Messages', icon: '💬' },
    ],
  },
];

interface LeftNavigationProps {
  currentPage: NavigationItem;
  onNavigate: (page: NavigationItem) => void;
}

export const LeftNavigation = ({ currentPage, onNavigate }: LeftNavigationProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleItemClick = (itemId: NavigationItem) => {
    onNavigate(itemId);
  };

  const handleSettingsClick = () => {
    alert('Settings page coming soon!');
  };

  const handleHelpClick = () => {
    alert('Help & Support page coming soon!');
  };

  const width = isCollapsed ? 'w-16' : 'w-64';

  return (
    <div className={`${width} bg-white border-r border-gray-200 flex flex-col h-full transition-all duration-300`}>
      {/* Logo Section */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <img 
              src={logoImage} 
              alt="HR Automate Studio" 
              className="w-8 h-8 object-contain"
            />
            <span className="text-lg font-semibold text-gray-800">HR Automate Studio</span>
          </div>
        )}
        {isCollapsed && (
          <img 
            src={logoImage} 
            alt="HR Automate Studio" 
            className="w-8 h-8 object-contain mx-auto"
          />
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-gray-400 hover:text-gray-600 p-1"
          title={isCollapsed ? 'Expand' : 'Collapse'}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto py-4">
        {navSections.map((section, sectionIdx) => (
          <div key={sectionIdx} className="mb-6 px-2">
            {!isCollapsed && (
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 px-3">
                {section.title}
              </div>
            )}
            {section.items.map((item, itemIdx) => {
              const isActive = currentPage === item.id;
              return (
                <div
                  key={itemIdx}
                  onClick={() => handleItemClick(item.id)}
                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors mb-1 ${
                    isActive
                      ? 'bg-red-50 text-red-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  title={isCollapsed ? item.label : ''}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600 rounded-r" />
                  )}
                  {item.icon === 'grid' ? (
                    <GridIcon className={isActive ? 'text-red-600' : 'text-gray-500'} />
                  ) : (
                    <span className={`text-lg ${isActive ? 'text-red-600' : 'text-gray-500'}`}>
                      {item.icon}
                    </span>
                  )}
                  {!isCollapsed && (
                    <>
                      <span className={`flex-1 text-sm font-medium ${isActive ? 'text-red-600' : 'text-gray-700'}`}>
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {isCollapsed && item.badge && (
                    <span className="absolute -top-1 -right-1 bg-gray-200 text-gray-700 text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom Items */}
      <div className="border-t border-gray-200 py-4 px-2">
        <div
          onClick={handleSettingsClick}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors text-gray-600 ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title={isCollapsed ? 'Settings' : ''}
        >
          <span className="text-lg">⚙️</span>
          {!isCollapsed && <span className="text-sm font-medium text-gray-700">Settings</span>}
        </div>
        <div
          onClick={handleHelpClick}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors text-gray-600 mt-1 ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title={isCollapsed ? 'Help & Support' : ''}
        >
          <span className="text-lg">❓</span>
          {!isCollapsed && <span className="text-sm font-medium text-gray-700">Help & Support</span>}
        </div>
      </div>
    </div>
  );
};

