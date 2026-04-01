import React, { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  variant?: 'underline' | 'pills' | 'boxed';
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTab,
  onChange,
  variant = 'underline',
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const activeContent = tabs.find((t) => t.id === activeTab)?.content;

  return (
    <div>
      <div
        className={`flex gap-1 ${
          variant === 'underline'
            ? 'border-b border-gray-200'
            : variant === 'pills'
              ? 'bg-gray-100 p-1 rounded-lg'
              : ''
        }`}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            disabled={tab.disabled}
            onClick={() => handleTabClick(tab.id)}
            className={`relative px-4 py-2 font-medium transition-all duration-200 flex items-center gap-2
              ${variant === 'underline' ? '' : 'rounded-lg'}
              ${
                activeTab === tab.id
                  ? variant === 'underline'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : variant === 'pills'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'bg-primary-600 text-white'
                  : tab.disabled
                    ? 'text-gray-400 cursor-not-allowed'
                    : variant === 'underline'
                      ? 'text-gray-500 hover:text-gray-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }
            `}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4">{activeContent}</div>
    </div>
  );
};
