import React from "react";
import Marquee from "react-fast-marquee";

interface ToolItem {
  name: string;
  icon: string;
  dotColor: string;
}

const tools: ToolItem[] = [
  { name: "Arduino", icon: "memory", dotColor: "bg-primary-fixed" },
  { name: "Raspberry Pi", icon: "memory", dotColor: "bg-secondary-container" },
  { name: "CLP", icon: "settings_ethernet", dotColor: "bg-primary-fixed" },
  { name: "SCADA", icon: "monitoring", dotColor: "bg-secondary-container" },
  { name: "Python", icon: "code", dotColor: "bg-primary-fixed" },
  { name: "C++", icon: "code", dotColor: "bg-secondary-container" },
  { name: "Altium", icon: "electrical_services", dotColor: "bg-primary-fixed" },
  { name: "EPLAN", icon: "draw", dotColor: "bg-secondary-container" },
];

const StackMarquee: React.FC = () => {
  return (
    <section className="py-12 bg-on-surface text-surface overflow-hidden border-y-6 border-black">
      <Marquee autoFill gradient={false} speed={40}>
        <div className="flex items-center">
          {tools.map((tool) => (
            <React.Fragment key={tool.name}>
              <div className="flex items-center gap-4 px-6 shrink-0">
                <span className="material-symbols-outlined text-4xl text-secondary-container leading-none shrink-0">{tool.icon}</span>
                <span className="text-2xl desktop:text-3xl font-black uppercase tracking-tighter leading-none">{tool.name}</span>
              </div>
              <div className="flex items-center shrink-0">
                <span className={`w-4 h-4 rounded-full ${tool.dotColor}`} />
              </div>
            </React.Fragment>
          ))}
        </div>
      </Marquee>
    </section>
  );
};

export default StackMarquee;
