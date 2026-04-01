import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, MoreVertical } from 'lucide-react';

interface DropdownItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

interface DropdownProps {
  trigger?: React.ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  type?: 'click' | 'hover';
}

export const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items,
  align = 'left',
  type = 'click',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <div
        onClick={() => type === 'click' && setIsOpen(!isOpen)}
        onMouseEnter={() => type === 'hover' && setIsOpen(true)}
        onMouseLeave={() => type === 'hover' && setIsOpen(false)}
      >
        {trigger || (
          <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <MoreVertical size={18} className="text-gray-600" />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          className={`absolute z-50 mt-1 min-w-[160px] bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden
            ${align === 'right' ? 'right-0' : 'left-0'}
          `}
          onMouseEnter={() => type === 'hover' && setIsOpen(true)}
          onMouseLeave={() => type === 'hover' && setIsOpen(false)}
        >
          {items.map((item) => (
            <button
              key={item.id}
              disabled={item.disabled}
              onClick={() => {
                item.onClick?.();
                setIsOpen(false);
              }}
              className={`w-full px-4 py-2.5 text-left flex items-center gap-2 transition-colors
                ${item.danger
                  ? 'text-red-600 hover:bg-red-50'
                  : item.disabled
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const SplitDropdown: React.FC<{
  trigger: React.ReactNode;
  items: DropdownItem[];
  onPrimaryAction?: () => void;
}> = ({ trigger, items, onPrimaryAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-flex" ref={dropdownRef}>
      <button onClick={onPrimaryAction} className="px-4 py-2 bg-primary-600 text-white rounded-l-lg hover:bg-primary-700">
        {trigger}
      </button>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-2 py-2 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 border-l border-primary-700"
      >
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-1 min-w-[160px] bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
          {items.map((item) => (
            <button
              key={item.id}
              disabled={item.disabled}
              onClick={() => {
                item.onClick?.();
                setIsOpen(false);
              }}
              className={`w-full px-4 py-2.5 text-left flex items-center gap-2 transition-colors
                ${item.danger
                  ? 'text-red-600 hover:bg-red-50'
                  : 'text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
