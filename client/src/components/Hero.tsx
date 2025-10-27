import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

interface HeroProps {
  projectCount: number;
}

export default function Hero({ projectCount }: HeroProps) {
  return (
    <section className="relative w-full pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20" data-testid="badge-project-count">
            <Sparkles className="w-3 h-3 mr-1.5" />
            {projectCount} Active Projects
          </Badge>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Welcome to FundaClass
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Your central hub for accessing all educational projects. Click any tile below to explore different learning platforms and resources.
          </p>
        </div>
      </div>
    </section>
  );
}
