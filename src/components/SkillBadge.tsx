import { Badge } from '@/components/ui/badge';

interface SkillBadgeProps {
  skill: string;
  variant?: 'default' | 'secondary' | 'outline';
}

/**
 * Skill badge component with hover animations
 */
export function SkillBadge({ skill, variant = 'secondary' }: SkillBadgeProps) {
  return (
    <Badge 
      variant={variant}
      className="text-sm py-2 px-4 hover:scale-105 transition-transform duration-200 cursor-default bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 hover:bg-indigo-200 dark:hover:bg-indigo-800"
    >
      {skill}
    </Badge>
  );
}