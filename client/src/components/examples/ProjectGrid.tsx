import ProjectGrid from '../ProjectGrid';
import type { Project } from '@shared/schema';

export default function ProjectGridExample() {
  const projects: Project[] = [
    {
      id: '1',
      name: 'Math Academy',
      description: 'Interactive mathematics learning platform',
      subdomain: 'math.fundaclass.eu.org',
      icon: '📐',
      status: 'live',
    },
    {
      id: '2',
      name: 'Science Lab',
      description: 'Virtual science experiments and simulations',
      subdomain: 'science.fundaclass.eu.org',
      icon: '🔬',
      status: 'live',
    },
    {
      id: '3',
      name: 'Language Center',
      description: 'Multi-language learning resources',
      subdomain: 'language.fundaclass.eu.org',
      icon: '🗣️',
      status: 'beta',
    },
  ];

  return (
    <div className="p-8">
      <ProjectGrid projects={projects} />
    </div>
  );
}
