import React from 'react';
import { Check, Minus } from 'lucide-react';

interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  label?: string;
  onChange?: (checked: boolean) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  indeterminate = false,
  disabled = false,
  label,
  onChange,
}) => {
  const handleClick = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  return (
    <label className={`inline-flex items-center gap-2 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <div
        onClick={handleClick}
        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200
          ${checked || indeterminate
            ? 'bg-primary-600 border-primary-600 text-white'
            : 'border-gray-300 bg-white hover:border-primary-400'
          }
          ${disabled ? 'bg-gray-100 border-gray-300' : ''}
        `}
      >
        {checked && <Check size={14} strokeWidth={3} />}
        {indeterminate && !checked && <Minus size={14} strokeWidth={3} />}
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
        className="sr-only"
      />
      {label && <span className="text-gray-700 text-sm">{label}</span>}
    </label>
  );
};
