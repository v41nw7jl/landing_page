import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, LucideIcon } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectTileProps {
  project: Project;
}

const statusConfig = {
  live: { label: "Live", variant: "default" as const, color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" },
  beta: { label: "Beta", variant: "secondary" as const, color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20" },
  "coming-soon": { label: "Coming Soon", variant: "outline" as const, color: "bg-muted/50 text-muted-foreground" },
};

const getGradient = (index: number) => {
  const gradients = [
    "from-violet-500/10 to-purple-500/10",
    "from-blue-500/10 to-cyan-500/10",
    "from-pink-500/10 to-rose-500/10",
    "from-orange-500/10 to-amber-500/10",
    "from-emerald-500/10 to-teal-500/10",
    "from-indigo-500/10 to-blue-500/10",
  ];
  return gradients[index % gradients.length];
};

export default function ProjectTile({ project }: ProjectTileProps) {
  const handleClick = () => {
    if (project.status !== 'coming-soon') {
      window.open(`https://${project.subdomain}`, '_blank', 'noopener,noreferrer');
    }
  };

  const IconComponent = project.iconComponent as LucideIcon;
  const tileIndex = parseInt(project.id) || 0;

  return (
    <Card
      className={`group relative min-h-[280px] p-6 md:p-8 flex flex-col transition-all duration-300 border-2 overflow-hidden ${
        project.status !== 'coming-soon' 
          ? 'hover-elevate active-elevate-2 cursor-pointer hover:scale-[1.02] hover:shadow-xl' 
          : 'cursor-not-allowed opacity-70'
      }`}
      onClick={handleClick}
      data-testid={`card-project-${project.id}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${getGradient(tileIndex)} opacity-50 -z-10`} />
      
      <div className={`flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${getGradient(tileIndex)} border-2 border-white/20 shadow-lg`}>
        {IconComponent && <IconComponent className="w-7 h-7 md:w-8 md:h-8 text-primary" />}
      </div>

      <h3 className="mt-5 text-xl md:text-2xl font-bold" data-testid={`text-project-name-${project.id}`}>
        {project.name}
      </h3>

      <p className="mt-3 text-sm md:text-base text-muted-foreground line-clamp-2 flex-grow leading-relaxed">
        {project.description}
      </p>

      <div className="mt-auto pt-6 flex items-center justify-between gap-3">
        <Badge className={statusConfig[project.status].color} data-testid={`badge-status-${project.id}`}>
          {statusConfig[project.status].label}
        </Badge>
        
        {project.status !== 'coming-soon' && (
          <div className="flex items-center gap-1.5 text-xs font-medium text-primary group-hover:gap-2 transition-all">
            <span>Visit</span>
            <ExternalLink className="h-4 w-4" />
          </div>
        )}
      </div>
    </Card>
  );
}
