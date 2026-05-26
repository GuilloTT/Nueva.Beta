import { useEffect, useState } from 'react';

interface SnowflakeData {
  id: number;
  left: string;
  size: string;
  delay: string;
  duration: string;
  opacity: number;
}

export default function SnowParticles() {
  const [snowflakes, setSnowflakes] = useState<SnowflakeData[]>([]);

  useEffect(() => {
    // Generate snowflakes once mounted
    const flakes: SnowflakeData[] = Array.from({ length: 45 }).map((_, i) => {
      const sizeValue = Math.random() * 4 + 2; // 2px to 6px
      const delayValue = Math.random() * 15; // 0s to 15s delay
      const durationValue = Math.random() * 15 + 10; // 10s to 25s duration
      return {
        id: i,
        left: `${Math.random() * 100}%`,
        size: `${sizeValue}px`,
        delay: `${delayValue}s`,
        duration: `${durationValue}s`,
        opacity: Math.random() * 0.6 + 0.3,
      };
    });
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 no-print" id="snow-container">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake absolute bg-white rounded-full opacity-0"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            animationIterationCount: 'infinite',
            animationName: 'snowfall',
            animationTimingFunction: 'linear',
            opacity: flake.opacity,
          }}
          id={`snowflake-${flake.id}`}
        />
      ))}
    </div>
  );
}
