
import { useEffect, useRef, useState } from "react";

interface TimelineItemProps {
  period: string;
  title: string;
  company: string;
  description: string;
}

export default function TimelineItem({
  period,
  title,
  company,
  description,
}: TimelineItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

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

    if (timelineRef.current) {
      observer.observe(timelineRef.current);
    }

    return () => {
      if (timelineRef.current) {
        observer.unobserve(timelineRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={timelineRef}
      className={`flex-shrink-0 w-[280px] md:w-[350px] bg-white dark:bg-nordic-gray-800 rounded-lg shadow-md p-5 transition-all duration-500 mr-4 md:mr-6 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <span className="text-sm font-medium text-nordic-blue">
        {period}
      </span>
      <h3 className="text-lg font-semibold mt-1 text-nordic-gray-800 dark:text-white">
        {title}
      </h3>
      <h4 className="text-md text-nordic-gray-600 dark:text-nordic-gray-300 mb-2">
        {company}
      </h4>
      <p className="text-sm text-nordic-gray-500 dark:text-nordic-gray-400">
        {description}
      </p>
    </div>
  );
}
