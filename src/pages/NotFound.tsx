
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-nordic-gray-100 dark:bg-nordic-gray-800 p-4">
      <div className="text-center max-w-md">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-nordic-gray-800 dark:text-white">404</h1>
        <p className="text-xl text-nordic-gray-600 dark:text-nordic-gray-300 mb-8">
          Oops! The page you're looking for isn't here.
        </p>
        <a 
          href="/" 
          className="inline-flex items-center gap-2 bg-nordic-blue text-white py-2.5 px-5 rounded-md hover:bg-nordic-blue-dark transition-colors"
        >
          <ArrowLeft size={18} />
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
