import { Section } from './Section';
import { ProjectCard } from './ProjectCard';
import { projects } from '@/data/site';

/**
 * Projects section component displaying a grid of project cards
 */
export function Projects() {
  return (
    <Section 
      id="projects" 
      title="Featured Projects" 
      subtitle="A selection of projects showcasing my technical expertise"
      className="bg-white dark:bg-gray-900"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}