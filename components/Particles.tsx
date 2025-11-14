
import React from 'react';

const Particles: React.FC = () => {
  const particleCount = 50;
  const particles = Array.from({ length: particleCount });

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((_, i) => {
        const size = Math.random() * 3 + 1;
        const animationDuration = Math.random() * 20 + 15;
        const animationDelay = Math.random() * -20;
        const left = Math.random() * 100;
        const top = Math.random() * 100;

        return (
          <div
            key={i}
            className="absolute rounded-full bg-cyan-400/30 animate-float"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              top: `${top}%`,
              animationDuration: `${animationDuration}s`,
              animationDelay: `${animationDelay}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              transform: `translateY(${Math.random() * 100}vh)`
            }}
          />
        );
      })}
    </div>
  );
};

export default Particles;
