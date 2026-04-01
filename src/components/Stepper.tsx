import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  id: string;
  title: string;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  orientation = 'horizontal',
}) => {
  const isCompleted = (index: number) => index < currentStep;
  const isCurrent = (index: number) => index === currentStep;

  if (orientation === 'vertical') {
    return (
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-medium transition-all
                  ${isCompleted(index)
                    ? 'bg-primary-600 text-white'
                    : isCurrent(index)
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }
                `}
              >
                {isCompleted(index) ? <Check size={16} /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-0.5 flex-1 my-2 ${
                  isCompleted(index) ? 'bg-primary-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
            <div className="pb-8">
              <p className={`font-medium ${isCurrent(index) ? 'text-primary-600' : 'text-gray-900'}`}>
                {step.title}
              </p>
              {step.description && (
                <p className="text-sm text-gray-500 mt-1">{step.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all
                ${isCompleted(index)
                  ? 'bg-primary-600 text-white'
                  : isCurrent(index)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }
              `}
            >
              {isCompleted(index) ? <Check size={18} /> : index + 1}
            </div>
            <div className="mt-2 text-center">
              <p className={`text-sm font-medium ${
                isCurrent(index) ? 'text-primary-600' : 'text-gray-900'
              }`}>
                {step.title}
              </p>
              {step.description && (
                <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
              )}
            </div>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`flex-1 h-0.5 mx-4 ${
                isCompleted(index) ? 'bg-primary-600' : 'bg-gray-200'
              }`}
              style={{ minWidth: 60 }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
