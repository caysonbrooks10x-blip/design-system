import React from 'react';
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';

interface AlertProps {
  type?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export const Alert: React.FC<AlertProps> = ({
  type = 'info',
  title,
  children,
  dismissible = false,
  onDismiss,
}) => {
  const styles = {
    info: {
      bg: 'bg-blue-50 border-blue-200',
      icon: <Info className="text-blue-500" size={20} />,
      text: 'text-blue-800',
    },
    success: {
      bg: 'bg-green-50 border-green-200',
      icon: <CheckCircle className="text-green-500" size={20} />,
      text: 'text-green-800',
    },
    warning: {
      bg: 'bg-yellow-50 border-yellow-200',
      icon: <AlertCircle className="text-yellow-500" size={20} />,
      text: 'text-yellow-800',
    },
    error: {
      bg: 'bg-red-50 border-red-200',
      icon: <XCircle className="text-red-500" size={20} />,
      text: 'text-red-800',
    },
  };

  const style = styles[type];

  return (
    <div className={`${style.bg} border rounded-lg p-4 flex items-start gap-3`}>
      <div className="flex-shrink-0 mt-0.5">{style.icon}</div>
      <div className="flex-1">
        {title && <h4 className={`font-semibold ${style.text} mb-1`}>{title}</h4>}
        <p className={`${style.text} text-sm`}>{children}</p>
      </div>
      {dismissible && (
        <button onClick={onDismiss} className={`flex-shrink-0 ${style.text} hover:opacity-70`}>
          <XCircle size={18} />
        </button>
      )}
    </div>
  );
};
