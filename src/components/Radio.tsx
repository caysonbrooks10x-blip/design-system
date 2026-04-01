import React from 'react';
import { Check } from 'lucide-react';

interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioProps {
  options: RadioOption[];
  value?: string;
  name?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

export const Radio: React.FC<RadioProps> = ({
  options,
  value,
  name = 'radio',
  disabled = false,
  onChange,
}) => {
  return (
    <div className="flex flex-col gap-2">
      {options.map((option) => (
        <label
          key={option.value}
          className={`inline-flex items-center gap-2 cursor-pointer ${
            option.disabled ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <div className="relative">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled || disabled}
              onChange={() => onChange?.(option.value)}
              className="sr-only"
            />
            <div
              className={`w-5 h-5 rounded-full border-2 transition-all duration-200 flex items-center justify-center
                ${value === option.value
                  ? 'border-primary-600 bg-primary-600'
                  : 'border-gray-300 bg-white hover:border-primary-400'
                }
                ${disabled || option.disabled ? 'bg-gray-100' : ''}
              `}
            >
              {value === option.value && (
                <div className="w-2 h-2 rounded-full bg-white" />
              )}
            </div>
          </div>
          <span className="text-gray-700 text-sm">{option.label}</span>
        </label>
      ))}
    </div>
  );
};

interface RadioCardProps {
  options: RadioOption[];
  value?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

export const RadioCard: React.FC<RadioCardProps> = ({
  options,
  value,
  disabled = false,
  onChange,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((option) => (
        <label
          key={option.value}
          className={`relative flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
            ${value === option.value
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
            }
            ${option.disabled || disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input
            type="radio"
            value={option.value}
            checked={value === option.value}
            disabled={option.disabled || disabled}
            onChange={() => onChange?.(option.value)}
            className="sr-only"
          />
          <div
            className={`w-5 h-5 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center
              ${value === option.value
                ? 'border-primary-600 bg-primary-600'
                : 'border-gray-300'
              }
            `}
          >
            {value === option.value && (
              <div className="w-2 h-2 rounded-full bg-white" />
            )}
          </div>
          <span className={`font-medium ${value === option.value ? 'text-primary-700' : 'text-gray-700'}`}>
            {option.label}
          </span>
          {value === option.value && (
            <Check size={18} className="text-primary-600 ml-auto shrink-0" />
          )}
        </label>
      ))}
    </div>
  );
};
