import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectTileProps {
  project: Project;
}

const statusConfig = {
  live: { label: "Live", variant: "default" as const },
  beta: { label: "Beta", variant: "secondary" as const },
  "coming-soon": { label: "Coming Soon", variant: "outline" as const },
};

export default function ProjectTile({ project }: ProjectTileProps) {
  const handleClick = () => {
    if (project.status !== 'coming-soon') {
      window.open(`https://${project.subdomain}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <Card
      className={`group relative min-h-[280px] p-6 md:p-8 flex flex-col transition-all duration-200 ${
        project.status !== 'coming-soon' 
          ? 'hover-elevate active-elevate-2 cursor-pointer' 
          : 'cursor-not-allowed opacity-75'
      }`}
      onClick={handleClick}
      data-testid={`card-project-${project.id}`}
    >
      <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-xl bg-primary/10 text-primary text-2xl md:text-3xl font-semibold">
        {project.icon}
      </div>

      <h3 className="mt-4 text-lg md:text-xl font-semibold" data-testid={`text-project-name-${project.id}`}>
        {project.name}
      </h3>

      <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-grow">
        {project.description}
      </p>

      <div className="mt-auto pt-4 flex items-center justify-between">
        <Badge variant={statusConfig[project.status].variant} data-testid={`badge-status-${project.id}`}>
          {statusConfig[project.status].label}
        </Badge>
        
        {project.status !== 'coming-soon' && (
          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
        )}
      </div>
    </Card>
  );
}
