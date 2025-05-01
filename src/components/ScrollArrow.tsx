
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

export default function ScrollArrow() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      onClick={scrollToAbout}
      className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white dark:bg-nordic-gray-800 rounded-full p-3 shadow-md transition-all duration-300 hover:bg-nordic-blue hover:text-white ${
        isVisible ? "opacity-70" : "opacity-0 pointer-events-none"
      }`}
      aria-label="Scroll to about section"
    >
      <ChevronDown className="animate-bounce" size={24} />
    </button>
  );
}
