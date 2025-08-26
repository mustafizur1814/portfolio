import { ReactNode } from 'react';

interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description?: string;
  content?: ReactNode;
}

interface TimelineProps {
  items: TimelineItem[];
}

/**
 * Timeline component for displaying experience and education
 */
export function Timeline({ items }: TimelineProps) {
  return (
    <div className="space-y-8">
      {items.map((item, index) => (
        <div key={item.id} className="relative">
          {/* Timeline line */}
          {index !== items.length - 1 && (
            <div className="absolute left-4 top-12 w-0.5 h-full bg-indigo-200 dark:bg-indigo-800" />
          )}
          
          {/* Timeline dot */}
          <div className="absolute left-2 top-6 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white dark:border-gray-900 shadow-lg" />
          
          {/* Content */}
          <div className="ml-12">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-semibold">
                    {item.subtitle}
                  </p>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full mt-2 md:mt-0">
                  {item.period}
                </span>
              </div>
              
              {item.description && (
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {item.description}
                </p>
              )}
              
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}