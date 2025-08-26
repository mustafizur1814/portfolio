import { Section } from './Section';
import { Timeline } from './Timeline';
import { education } from '@/data/site';
import { GraduationCap, Calendar } from 'lucide-react';

/**
 * Education section component displaying academic background
 */
export function Education() {
  const timelineItems = education.map((edu) => ({
    id: edu.id,
    title: edu.degree,
    subtitle: edu.institution,
    period: edu.period,
    content: (
      <div className="space-y-3">
        <div className="flex items-center text-gray-700 dark:text-gray-300">
          <GraduationCap className="h-5 w-5 mr-3 text-indigo-600 dark:text-indigo-400" />
          <span className="font-semibold">Field of Study:</span>
          <span className="ml-2">{edu.field}</span>
        </div>
        <div className="flex items-center text-gray-700 dark:text-gray-300">
          <Calendar className="h-5 w-5 mr-3 text-indigo-600 dark:text-indigo-400" />
          <span className="font-semibold">Duration:</span>
          <span className="ml-2">{edu.period}</span>
        </div>
      </div>
    ),
  }));

  return (
    <Section 
      id="education" 
      title="Education" 
      subtitle="My academic background and qualifications"
      className="bg-white dark:bg-gray-900"
    >
      <Timeline items={timelineItems} />
    </Section>
  );
}