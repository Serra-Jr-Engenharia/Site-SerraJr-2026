import React from "react";
import Marquee from "react-fast-marquee";

const StackMarquee: React.FC = () => {
  const stack = [
    { name: "React Native", icon: "code" },
    { name: "Flutter", icon: "flutter_dash" },
    { name: "Swift", icon: "phone_iphone" },
    { name: "Kotlin", icon: "android" },
    { name: "Firebase", icon: "local_fire_department" },
    { name: "Expo", icon: "rocket_launch" },
    { name: "Dart", icon: "data_object" },
    { name: "TypeScript", icon: "javascript" },
  ];

  return (
    <div className="border-b-6 border-black bg-primary text-white py-4 min-[1101px]:py-6 overflow-hidden">
      <Marquee autoFill gradient={false} speed={40}>
        {stack.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex items-center gap-3 mx-8 min-[1101px]:mx-12"
          >
            <span className="material-symbols-outlined text-2xl min-[1101px]:text-3xl text-tertiary-fixed">
              {item.icon}
            </span>
            <span className="font-mono text-lg min-[1101px]:text-xl font-bold uppercase tracking-wider">
              {item.name}
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default StackMarquee;
