import { Badge } from '@/components/ui/badge';
import { Section } from './Section';
import { Timeline } from './Timeline';
import { experience } from '@/data/site';
import { CheckCircle } from 'lucide-react';

/**
 * Experience section component displaying work history
 */
export function Experience() {
  const timelineItems = experience.map((exp) => ({
    id: exp.id,
    title: exp.title,
    subtitle: exp.company,
    period: exp.period,
    description: exp.description,
    content: (
      <div className="space-y-4">
        {/* Responsibilities */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Key Responsibilities
          </h4>
          <ul className="space-y-2">
            {exp.responsibilities.map((responsibility, index) => (
              <li key={index} className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">
                  {responsibility}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Technologies & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {exp.skills.map((skill) => (
              <Badge 
                key={skill} 
                variant="outline" 
                className="border-indigo-200 text-indigo-700 dark:border-indigo-800 dark:text-indigo-300"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    ),
  }));

  return (
    <Section 
      id="experience" 
      title="Professional Experience" 
      subtitle="My journey in telecommunications and network operations"
      className="bg-slate-50 dark:bg-gray-800"
    >
      <Timeline items={timelineItems} />
    </Section>
  );
}