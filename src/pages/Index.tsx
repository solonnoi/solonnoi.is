
import { useState, useEffect, useRef } from "react";
import ThemeToggle from "../components/ThemeToggle";
import ProjectCard from "../components/ProjectCard";
import TimelineItem from "../components/TimelineItem";
import ProgressBar from "../components/ProgressBar";
import Badge from "../components/Badge";
import ContactCard from "../components/ContactCard";
import ScrollArrow from "../components/ScrollArrow";
import { ArrowRight, Award, Book, Code, Edit, School } from "lucide-react";

const Index = () => {
  const [scrollX, setScrollX] = useState(0);
  const experienceContainerRef = useRef<HTMLDivElement>(null);
  const projectsContainerRef = useRef<HTMLDivElement>(null);

  // Handle horizontal scrolling for the Experience timeline
  const scrollExperience = (direction: 'left' | 'right') => {
    if (experienceContainerRef.current) {
      const container = experienceContainerRef.current;
      const scrollAmount = 380;
      
      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
      
      setScrollX(container.scrollLeft);
    }
  };
  
  // Handle horizontal scrolling for the Projects carousel
  const scrollProjects = (direction: 'left' | 'right') => {
    if (projectsContainerRef.current) {
      const container = projectsContainerRef.current;
      const scrollAmount = 340;
      
      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-nordic-gray-100 dark:bg-nordic-gray-900 text-nordic-gray-800 dark:text-white overflow-x-hidden">
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-4 text-white">
        <div className="absolute inset-0 bg-gradient-to-b from-nordic-gray-900/90 to-nordic-blue/50 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center blur-[2px]"
          style={{
            backgroundImage: "url('https://source.unsplash.com/photo-1470071459604-3b5ec3a7fe05')",
          }}
        ></div>
        
        <div className="relative z-20 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 animate-slide-down opacity-0" style={{ animationDelay: "0.2s" }}>
            Sólon Nói Sindrason
          </h1>
          <p className="mb-2 text-sm md:text-base text-white/90 italic animate-slide-down opacity-0" style={{ animationDelay: "0.4s" }}>
            "Tækni með hjartað"
          </p>
          <p className="mb-6 text-base md:text-lg text-white/90 animate-slide-down opacity-0" style={{ animationDelay: "0.6s" }}>
            Partner @ Ceto Innovation | Predictive-Maintenance & Data Science
          </p>
          <button
            className="bg-white text-nordic-gray-900 py-2.5 px-5 rounded-full font-medium flex items-center gap-2 mx-auto hover:bg-nordic-blue hover:text-white transition-colors animate-slide-down opacity-0"
            style={{ animationDelay: "0.8s" }}
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See my work <ArrowRight size={18} />
          </button>
        </div>
        
        <ScrollArrow />
      </section>
      
      {/* About Section */}
      <section id="about" className="section-padding bg-white dark:bg-nordic-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">About Me</h2>
          
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden shadow-lg shrink-0">
              <img
                src="https://source.unsplash.com/photo-1472099645785-5658abf4ff4e"
                alt="Sólon Nói Sindrason"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div>
              <p className="text-lg mb-4">
                Icelandic-born, now based in Copenhagen. I specialize in turning data into reliable infrastructure solutions through intelligent predictive maintenance.
              </p>
              <p className="text-nordic-gray-600 dark:text-nordic-gray-300">
                I'm passionate about combining my electrical engineering background with software development to create impactful solutions for critical infrastructure systems. When I'm not coding, you might find me competing in cyclocross races or exploring Scandinavian design.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Experience Timeline Section */}
      <section id="work" className="section-padding bg-nordic-gray-100 dark:bg-nordic-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">Experience</h2>
          
          {/* Desktop timeline scroll controls */}
          <div className="hidden md:flex justify-end gap-2 mb-4">
            <button
              onClick={() => scrollExperience('left')}
              className="p-2 rounded-full bg-white dark:bg-nordic-gray-800 shadow-md hover:bg-nordic-blue hover:text-white transition-colors"
              aria-label="Scroll experience timeline left"
            >
              <ArrowRight size={18} className="transform rotate-180" />
            </button>
            <button
              onClick={() => scrollExperience('right')}
              className="p-2 rounded-full bg-white dark:bg-nordic-gray-800 shadow-md hover:bg-nordic-blue hover:text-white transition-colors"
              aria-label="Scroll experience timeline right"
            >
              <ArrowRight size={18} />
            </button>
          </div>
          
          {/* Timeline container (horizontal on desktop, vertical on mobile) */}
          <div
            ref={experienceContainerRef}
            className="flex md:overflow-x-auto overflow-x-auto overflow-y-hidden py-4 md:pb-4 scrollbar-hidden md:flex-row flex-col gap-4 md:gap-0"
          >
            <TimelineItem
              period="2025 - present"
              title="Partner & Software Engineer"
              company="Ceto Innovation"
              description="Leading predictive maintenance solutions for district heating networks. DTU spin-out focusing on data-driven infrastructure reliability."
            />
            
            <TimelineItem
              period="2024 - present"
              title="SCADA Specialist"
              company="EFLA Consulting Engineers"
              description="Designing and implementing SCADA systems using Honeywell EBI and Angular.js for critical infrastructure monitoring and control."
            />
            
            <TimelineItem
              period="2022 - 2023"
              title="Electrical Design Intern"
              company="EFLA Consulting Engineers"
              description="Designed electrical and lighting systems for commercial and residential projects. Focused on energy efficiency and sustainability."
            />
            
            <TimelineItem
              period="2022 - 2023"
              title="Teaching Assistant"
              company="University of Iceland"
              description="Served as a TA for Digital Circuits, guiding students through practical exercises and theory application."
            />
          </div>
        </div>
      </section>
      
      {/* Featured Projects Section */}
      <section id="projects" className="section-padding bg-white dark:bg-nordic-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">Featured Projects</h2>
          
          {/* Carousel controls */}
          <div className="hidden md:flex justify-end gap-2 mb-4">
            <button
              onClick={() => scrollProjects('left')}
              className="p-2 rounded-full bg-nordic-gray-100 dark:bg-nordic-gray-700 shadow-md hover:bg-nordic-blue hover:text-white transition-colors"
              aria-label="Scroll projects left"
            >
              <ArrowRight size={18} className="transform rotate-180" />
            </button>
            <button
              onClick={() => scrollProjects('right')}
              className="p-2 rounded-full bg-nordic-gray-100 dark:bg-nordic-gray-700 shadow-md hover:bg-nordic-blue hover:text-white transition-colors"
              aria-label="Scroll projects right"
            >
              <ArrowRight size={18} />
            </button>
          </div>
          
          {/* Projects carousel */}
          <div
            ref={projectsContainerRef}
            className="flex overflow-x-auto pb-4 scrollbar-hidden gap-4"
          >
            <ProjectCard
              title="District-Heat AI Dashboard"
              description="Predictive analytics platform for monitoring district heating networks using machine learning for anomaly detection."
              technologies={["Next.js", "Python", "Machine Learning", "TimeSeries DB"]}
              imageUrl="https://source.unsplash.com/photo-1482938289607-e9573fc25ebb"
            />
            
            <ProjectCard
              title="Keflavík Airport SCADA"
              description="Real-time monitoring system for critical airport infrastructure using Honeywell EBI and Angular."
              technologies={["Honeywell EBI", "Angular", "SCADA", "TypeScript"]}
              imageUrl="https://source.unsplash.com/photo-1483058712412-4245e9b90334"
            />
            
            <ProjectCard
              title="Spark e-Racing Telemetry App"
              description="Mobile application for real-time analysis of electric racing vehicle telemetry data."
              technologies={["Flutter", "Dart", "Firebase", "WebSockets"]}
              imageUrl="https://source.unsplash.com/photo-1470813740244-df37b8c1edcb"
            />
          </div>
        </div>
      </section>
      
      {/* Skills Section */}
      <section id="skills" className="section-padding bg-nordic-gray-100 dark:bg-nordic-gray-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">Skills</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <div>
              <ProgressBar name="TypeScript" percentage={90} />
              <ProgressBar name="React/Next.js" percentage={85} />
              <ProgressBar name="Angular" percentage={80} />
              <ProgressBar name="Python" percentage={85} />
            </div>
            
            <div>
              <ProgressBar name="SQL" percentage={75} />
              <ProgressBar name="Flutter" percentage={70} />
              <ProgressBar name="MATLAB" percentage={80} />
              <ProgressBar name="SCADA/Honeywell" percentage={85} />
            </div>
          </div>
        </div>
      </section>
      
      {/* Education Section */}
      <section id="education" className="section-padding bg-white dark:bg-nordic-gray-800">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">Education</h2>
          
          <div className="space-y-6">
            <div className="bg-nordic-gray-100 dark:bg-nordic-gray-900 p-5 rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">M.Sc. Computer Science & Engineering</h3>
                  <p className="text-nordic-gray-600 dark:text-nordic-gray-300">Technical University of Denmark (DTU)</p>
                </div>
                <span className="text-nordic-blue font-medium">2024 - Present</span>
              </div>
              <p className="mt-2 text-sm text-nordic-gray-600 dark:text-nordic-gray-400">
                Specializing in AI and Infrastructure Systems
              </p>
            </div>
            
            <div className="bg-nordic-gray-100 dark:bg-nordic-gray-900 p-5 rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Dual B.Sc. Electrical & Computer Engineering + Computer Science</h3>
                  <p className="text-nordic-gray-600 dark:text-nordic-gray-300">University of Iceland</p>
                </div>
                <span className="text-nordic-blue font-medium">2019 - 2023</span>
              </div>
              <p className="mt-2 text-sm text-nordic-gray-600 dark:text-nordic-gray-400">
                Thesis: "Predictive Maintenance for Critical Infrastructure"
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Achievements Section */}
      <section id="achievements" className="section-padding bg-nordic-gray-100 dark:bg-nordic-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">Achievements</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Badge
              title="Cyclocross National Champion 2019"
              icon={<Award className="w-8 h-8 text-nordic-blue" />}
            />
            
            <Badge
              title="Editor-in-Chief of Raflost"
              icon={<Edit className="w-8 h-8 text-nordic-blue" />}
            />
            
            <Badge
              title="Captain of 'The Academia'"
              icon={<School className="w-8 h-8 text-nordic-blue" />}
            />
            
            <Badge
              title="Co-founder Ceto Innovation"
              icon={<Code className="w-8 h-8 text-nordic-blue" />}
            />
          </div>
        </div>
      </section>
      
      {/* Contact Card (sticky at bottom) */}
      <ContactCard />
      
      {/* Footer */}
      <footer className="py-8 px-4 text-center text-sm text-nordic-gray-600 dark:text-nordic-gray-400 mt-12">
        <p>&copy; {new Date().getFullYear()} Sólon Nói Sindrason. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
