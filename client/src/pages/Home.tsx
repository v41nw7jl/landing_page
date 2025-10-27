import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import Footer from "@/components/Footer";
import type { Project } from "@shared/schema";
import { 
  Calculator, 
  Microscope, 
  Languages, 
  BookOpen, 
  Palette, 
  Music, 
  Code, 
  Globe, 
  TrendingUp, 
  Brain, 
  Library,
  Heart
} from "lucide-react";

// TODO: Replace with actual project configuration
// This data should eventually come from a config file or API
const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Math Academy',
    description: 'Interactive mathematics learning platform with step-by-step problem solving and adaptive quizzes',
    subdomain: 'math.fundaclass.eu.org',
    iconComponent: Calculator,
    status: 'live',
    category: 'Mathematics'
  },
  {
    id: '2',
    name: 'Science Lab',
    description: 'Virtual science experiments and simulations for physics, chemistry, and biology',
    subdomain: 'science.fundaclass.eu.org',
    iconComponent: Microscope,
    status: 'live',
    category: 'Science'
  },
  {
    id: '3',
    name: 'Language Center',
    description: 'Multi-language learning resources with interactive exercises and pronunciation guides',
    subdomain: 'language.fundaclass.eu.org',
    iconComponent: Languages,
    status: 'beta',
    category: 'Languages'
  },
  {
    id: '4',
    name: 'History Hub',
    description: 'Explore world history through interactive timelines and multimedia content',
    subdomain: 'history.fundaclass.eu.org',
    iconComponent: BookOpen,
    status: 'live',
    category: 'History'
  },
  {
    id: '5',
    name: 'Art Studio',
    description: 'Digital art creation tools and tutorials for beginners and advanced artists',
    subdomain: 'art.fundaclass.eu.org',
    iconComponent: Palette,
    status: 'live',
    category: 'Arts'
  },
  {
    id: '6',
    name: 'Music Theory',
    description: 'Learn music theory, composition, and instrument techniques with interactive lessons',
    subdomain: 'music.fundaclass.eu.org',
    iconComponent: Music,
    status: 'beta',
    category: 'Music'
  },
  {
    id: '7',
    name: 'Code Academy',
    description: 'Programming tutorials and challenges for web development, Python, and more',
    subdomain: 'code.fundaclass.eu.org',
    iconComponent: Code,
    status: 'live',
    category: 'Technology'
  },
  {
    id: '8',
    name: 'Geography Explorer',
    description: 'Interactive maps and geographical information about countries and cultures',
    subdomain: 'geography.fundaclass.eu.org',
    iconComponent: Globe,
    status: 'live',
    category: 'Geography'
  },
  {
    id: '9',
    name: 'Economics Lab',
    description: 'Understand economics principles through simulations and real-world case studies',
    subdomain: 'economics.fundaclass.eu.org',
    iconComponent: TrendingUp,
    status: 'coming-soon',
    category: 'Economics'
  },
  {
    id: '10',
    name: 'Philosophy Forum',
    description: 'Explore philosophical concepts and engage in thoughtful discussions',
    subdomain: 'philosophy.fundaclass.eu.org',
    iconComponent: Brain,
    status: 'coming-soon',
    category: 'Philosophy'
  },
  {
    id: '11',
    name: 'Literature Library',
    description: 'Access classic and contemporary literature with analysis and discussion guides',
    subdomain: 'literature.fundaclass.eu.org',
    iconComponent: Library,
    status: 'live',
    category: 'Literature'
  },
  {
    id: '12',
    name: 'Health & Wellness',
    description: 'Learn about nutrition, fitness, and mental health with expert-guided resources',
    subdomain: 'health.fundaclass.eu.org',
    iconComponent: Heart,
    status: 'beta',
    category: 'Health'
  },
];

export default function Home() {
  const [searchValue, setSearchValue] = useState('');

  const filteredProjects = useMemo(() => {
    if (!searchValue.trim()) {
      return mockProjects;
    }

    const searchLower = searchValue.toLowerCase();
    return mockProjects.filter(
      (project) =>
        project.name.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower) ||
        project.category?.toLowerCase().includes(searchLower)
    );
  }, [searchValue]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header onSearchChange={setSearchValue} searchValue={searchValue} />
      
      <main className="flex-grow">
        <Hero projectCount={mockProjects.length} />
        
        <section className="container mx-auto px-4 md:px-8 pb-20">
          <ProjectGrid projects={filteredProjects} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
