import React from 'react';
import { X } from 'lucide-react';

interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  removable?: boolean;
  onRemove?: () => void;
}

export const Tag: React.FC<TagProps> = ({
  children,
  variant = 'default',
  removable = false,
  onRemove,
}) => {
  const variants = {
    default: 'bg-gray-100 text-gray-700',
    primary: 'bg-primary-100 text-primary-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-sm font-medium ${variants[variant]}`}
    >
      {children}
      {removable && (
        <button
          onClick={onRemove}
          className="ml-1 hover:bg-black/10 rounded p-0.5 transition-colors"
        >
          <X size={12} />
        </button>
      )}
    </span>
  );
};

export const TagGroup: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div className="flex flex-wrap gap-2">{children}</div>
);
