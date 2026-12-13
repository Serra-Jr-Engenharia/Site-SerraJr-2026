import React from "react";
import Marquee from "react-fast-marquee";

interface ToolItem {
  name: string;
  icon: string;
  dotColor: string;
}

const tools: ToolItem[] = [
  { name: "Impressora 3D", icon: "print", dotColor: "bg-secondary-container" },
  { name: "CNC Router", icon: "precision_manufacturing", dotColor: "bg-primary-fixed" },
  { name: "Osciloscópio", icon: "monitoring", dotColor: "bg-secondary-container" },
  { name: "Solda", icon: "bolt", dotColor: "bg-primary-fixed" },
  { name: "Laser Cut", icon: "content_cut", dotColor: "bg-secondary-container" },
  { name: "Microcontroladores", icon: "chip", dotColor: "bg-primary-fixed" },
  { name: "Torno Mecânico", icon: "handyman", dotColor: "bg-secondary-container" },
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
                <span className="text-2xl desktop:text-3xl font-black uppercase tracking-tighter leading-none">
                  {tool.name}
                </span>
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
