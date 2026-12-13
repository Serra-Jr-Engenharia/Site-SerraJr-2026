import React from "react";
import Marquee from "react-fast-marquee";

interface TechItem {
  name: string;
  icon: string;
  dotColor: string;
}

const techStack: TechItem[] = [
  { name: "React", icon: "code", dotColor: "bg-primary-fixed" },
  { name: "Next.js", icon: "bolt", dotColor: "bg-secondary-container" },
  { name: "TypeScript", icon: "verified", dotColor: "bg-primary-fixed" },
  { name: "Tailwind", icon: "brush", dotColor: "bg-secondary-container" },
  { name: "Node.js", icon: "dns", dotColor: "bg-primary-fixed" },
  { name: "Zod", icon: "rule", dotColor: "bg-secondary-container" },
  { name: "Prisma", icon: "storage", dotColor: "bg-primary-fixed" },
  { name: "PostgreSQL", icon: "database", dotColor: "bg-secondary-container" },
];

const StackMarquee: React.FC = () => {
  return (
    <section className="py-12 bg-on-surface text-surface overflow-hidden border-y-6 border-black">
      <Marquee autoFill gradient={false} speed={40}>
        <div className="flex items-center">
          {techStack.map((tech) => (
            <React.Fragment key={tech.name}>
              <div className="flex items-center gap-4 px-6 shrink-0">
                <span className="material-symbols-outlined text-4xl text-secondary-container leading-none shrink-0">{tech.icon}</span>
                <span className="text-2xl desktop:text-3xl font-black uppercase tracking-tighter leading-none">
                  {tech.name}
                </span>
              </div>
              <div className="flex items-center shrink-0">
                <span className={`w-4 h-4 rounded-full ${tech.dotColor}`} />
              </div>
            </React.Fragment>
          ))}
        </div>
      </Marquee>
    </section>
  );
};

export default StackMarquee;
