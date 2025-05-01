
import { useEffect, useRef, useState } from "react";

interface ProgressBarProps {
  name: string;
  percentage: number;
}

export default function ProgressBar({ name, percentage }: ProgressBarProps) {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-nordic-gray-700 dark:text-nordic-gray-300">
          {name}
        </span>
        <span className="text-sm font-medium text-nordic-gray-700 dark:text-nordic-gray-300">
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-nordic-gray-200 dark:bg-nordic-gray-700 rounded-full h-2.5">
        <div
          className="h-2.5 rounded-full bg-nordic-blue transition-all duration-1000 ease-out"
          style={{
            width: show ? `${percentage}%` : "0%",
          }}
        ></div>
      </div>
    </div>
  );
}
