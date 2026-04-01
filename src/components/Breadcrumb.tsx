import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = <ChevronRight size={14} className="text-gray-400" />,
}) => {
  return (
    <nav className="flex items-center">
      <ol className="flex items-center gap-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center">
              {index > 0 && <span className="mx-2">{separator}</span>}
              {isLast || !item.href ? (
                <span
                  className={`text-sm ${
                    isLast ? 'font-medium text-gray-900' : 'text-gray-500'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  onClick={item.onClick}
                  className="text-sm text-gray-500 hover:text-primary-600 transition-colors flex items-center gap-1"
                >
                  {item.icon}
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export const BreadcrumbHome: React.FC = () => (
  <a
    href="/"
    className="text-gray-500 hover:text-primary-600 transition-colors"
  >
    <Home size={16} />
  </a>
);
