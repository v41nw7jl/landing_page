import ProjectGrid from '../ProjectGrid';
import type { Project } from '@shared/schema';
import { Calculator, Microscope, Languages } from 'lucide-react';

export default function ProjectGridExample() {
  const projects: Project[] = [
    {
      id: '1',
      name: 'Math Academy',
      description: 'Interactive mathematics learning platform',
      subdomain: 'math.fundaclass.eu.org',
      iconComponent: Calculator,
      status: 'live',
    },
    {
      id: '2',
      name: 'Science Lab',
      description: 'Virtual science experiments and simulations',
      subdomain: 'science.fundaclass.eu.org',
      iconComponent: Microscope,
      status: 'live',
    },
    {
      id: '3',
      name: 'Language Center',
      description: 'Multi-language learning resources',
      subdomain: 'language.fundaclass.eu.org',
      iconComponent: Languages,
      status: 'beta',
    },
  ];

  return (
    <div className="p-8">
      <ProjectGrid projects={projects} />
    </div>
  );
}
