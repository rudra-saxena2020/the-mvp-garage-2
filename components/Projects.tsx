import React from 'react';
import { ArrowUpRightIcon } from './Icons';

interface ProjectCardProps {
  category: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ category, title, description, imageUrl, tags }) => (
  <div className="bg-brand-surface rounded-xl ring-1 ring-white/10 shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-brand-primary/20 hover:-translate-y-1">
    <div className="relative">
      <img src={imageUrl} alt={title} className="w-full h-56 object-cover" />
       <div className="absolute top-4 right-4 bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider py-1.5 px-3 rounded-full">
        {category}
      </div>
    </div>
    <div className="p-6">
      <h4 className="text-2xl font-bold text-brand-text-heading mb-2">{title}</h4>
      <p className="text-brand-text mb-4 text-base">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map(tag => (
          <span key={tag} className="text-sm text-brand-accent bg-brand-accent/10 py-1 px-3 rounded-full">{tag}</span>
        ))}
      </div>
      <a href="#" className="font-semibold text-brand-text-heading hover:text-brand-primary transition-colors duration-300 flex items-center gap-1 group/link mt-6">
        View Case Study <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
      </a>
    </div>
  </div>
);

const Projects: React.FC = () => {
  const projects = [
     {
      category: "Productivity",
      title: "TaskMaster",
      description: "Team collaboration tool adopted by 50+ remote teams, boosting efficiency by 30%.",
      imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      tags: ["SaaS", "Web App", "Collaboration", "API"]
    },
    {
      category: "Health & Wellness",
      title: "HealthTrack Pro",
      description: "AI-powered fitness tracking app that gained 1,000+ users in first month.",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      tags: ["AI", "Mobile App", "No-Code", "Analytics"]
    },
    {
      category: "E-commerce",
      title: "LocalEats",
      description: "Hyperlocal food delivery MVP serving 3 neighborhoods, onboarded 50+ restaurants in 2 weeks.",
      imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      tags: ["Marketplace", "Mobile App", "Payments"]
    },
    {
      category: "Education",
      title: "SkillSwap",
      description: "Peer-to-peer learning platform with 500+ active users, facilitating knowledge sharing.",
      imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      tags: ["EdTech", "Community", "Web App"]
    }
  ];

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-text-heading">From Idea to 'I Can't Believe We Built This'</h2>
          <p className="mt-4 text-lg text-brand-text">
            Real products, real impact. See what we've built with founders like you.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {projects.map(project => (
              <ProjectCard key={project.title} {...project} />
            ))}
        </div>
         <div className="container mx-auto px-6 text-center mt-16">
            <a
                href="#contact"
                className="bg-brand-surface/50 border border-white/20 text-brand-text-heading font-medium py-3 px-8 rounded-lg hover:bg-brand-surface hover:border-white/30 transition-all duration-300 transform hover:-translate-y-1"
            >
                Explore More Projects
            </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;