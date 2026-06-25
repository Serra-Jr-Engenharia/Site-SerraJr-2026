import React from "react";
import Marquee from "react-fast-marquee";

interface TechItem {
  name: string;
  icon: string;
  dotColor: string;
}

const techStack: TechItem[] = [
  { name: "React", icon: "code", dotColor: "bg-primary" },
  { name: "Next.js", icon: "bolt", dotColor: "bg-secondary-container" },
  { name: "TypeScript", icon: "verified", dotColor: "bg-tertiary-fixed" },
  { name: "Tailwind", icon: "brush", dotColor: "bg-primary" },
  { name: "Node.js", icon: "dns", dotColor: "bg-secondary-container" },
  { name: "Zod", icon: "rule", dotColor: "bg-tertiary-fixed" },
  { name: "Prisma", icon: "storage", dotColor: "bg-primary" },
  { name: "PostgreSQL", icon: "database", dotColor: "bg-secondary-container" },
];

const StackMarquee: React.FC = () => {
  return (
    <section className="py-12 bg-on-surface text-surface overflow-hidden border-y-6 border-black">
      <Marquee autoFill gradient={false} speed={40}>
        {techStack.map((tech, index) => (
          <React.Fragment key={tech.name}>
            <div className="flex items-center gap-4 px-6">
              <span className="material-symbols-outlined text-4xl">{tech.icon}</span>
              <span className="text-2xl min-[1101px]:text-3xl font-black uppercase tracking-tighter">
                {tech.name}
              </span>
            </div>
            {index < techStack.length - 1 && (
              <div className={`w-4 h-4 rounded-full ${techStack[index].dotColor}`} />
            )}
          </React.Fragment>
        ))}
        <div className={`w-4 h-4 rounded-full ${techStack[techStack.length - 1].dotColor}`} />
      </Marquee>
    </section>
  );
};

export default StackMarquee;
