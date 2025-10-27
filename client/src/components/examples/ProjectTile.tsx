import ProjectTile from '../ProjectTile';
import type { Project } from '@shared/schema';

export default function ProjectTileExample() {
  const project: Project = {
    id: '1',
    name: 'Math Academy',
    description: 'Interactive mathematics learning platform with step-by-step problem solving',
    subdomain: 'math.fundaclass.eu.org',
    icon: '📐',
    status: 'live',
    category: 'Mathematics'
  };

  return (
    <div className="p-8 max-w-sm">
      <ProjectTile project={project} />
    </div>
  );
}
