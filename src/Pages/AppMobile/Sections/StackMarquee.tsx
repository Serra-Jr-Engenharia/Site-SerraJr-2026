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
    <div className="border-y-6 border-black bg-primary text-white py-4 desktop:py-6 overflow-hidden">
      <Marquee autoFill gradient={false} speed={40}>
        {stack.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex items-center gap-3 mx-8 desktop:mx-12"
          >
            <span className="material-symbols-outlined text-2xl desktop:text-3xl text-secondary-container">
              {item.icon}
            </span>
            <span className="font-mono text-lg desktop:text-xl font-bold uppercase tracking-wider">
              {item.name}
            </span>
            {index < stack.length - 1 && (
              <span
                className={`ml-5 inline-block w-3 h-3 rounded-full border-2 border-black shrink-0 ${
                  index % 2 === 0
                    ? "bg-secondary-container"
                    : "bg-secondary-container"
                }`}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default StackMarquee;
