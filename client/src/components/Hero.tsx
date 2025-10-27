import { Badge } from "@/components/ui/badge";

interface HeroProps {
  projectCount: number;
}

export default function Hero({ projectCount }: HeroProps) {
  return (
    <section className="relative w-full pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6" data-testid="badge-project-count">
            {projectCount} Active Projects
          </Badge>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Your Gateway to Educational Excellence
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Access all your learning resources and educational projects from one central hub. 
            Explore, learn, and grow with FundaClass's collection of interactive platforms.
          </p>
        </div>
      </div>
    </section>
  );
}
