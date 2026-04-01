import React from 'react';

interface TextareaProps {
  value?: string;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  error?: string;
  label?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const Textarea: React.FC<TextareaProps> = ({
  value,
  placeholder,
  rows = 4,
  disabled = false,
  error,
  label,
  onChange,
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <textarea
        value={value}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        onChange={onChange}
        className={`w-full px-4 py-2.5 rounded-lg border transition-all duration-200 outline-none resize-none
          ${error
            ? 'border-danger-500 focus:border-danger-500 focus:ring-2 focus:ring-danger-200'
            : 'border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200'
          }
          ${disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : 'bg-white'}
        `}
      />
      {error && <p className="mt-1 text-sm text-danger-500">{error}</p>}
    </div>
  );
};
