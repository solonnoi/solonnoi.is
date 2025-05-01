
import { useEffect, useRef, useState } from "react";

interface BadgeProps {
  title: string;
  icon: React.ReactNode;
}

export default function Badge({ title, icon }: BadgeProps) {
  const [isVisible, setIsVisible] = useState(false);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (badgeRef.current) {
      observer.observe(badgeRef.current);
    }

    return () => {
      if (badgeRef.current) {
        observer.unobserve(badgeRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={badgeRef}
      className={`flex flex-col items-center transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="w-12 h-12 md:w-16 md:h-16 bg-white dark:bg-nordic-gray-800 rounded-full flex items-center justify-center shadow-md mb-2">
        {icon}
      </div>
      <p className="text-xs md:text-sm text-center text-nordic-gray-700 dark:text-nordic-gray-300">
        {title}
      </p>
    </div>
  );
}
