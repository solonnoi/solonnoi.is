
import { Mail, Phone, Linkedin, Download } from "lucide-react";

export default function ContactCard() {
  return (
    <div className="fixed bottom-4 left-0 right-0 mx-auto w-11/12 max-w-md md:max-w-lg bg-white dark:bg-nordic-gray-800 rounded-lg shadow-lg p-4 z-30 flex flex-wrap items-center justify-between gap-2 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90">
      <a
        href="mailto:solonnoi@gmail.com"
        className="flex items-center gap-2 text-sm text-nordic-gray-700 dark:text-nordic-gray-300 hover:text-nordic-blue dark:hover:text-nordic-blue transition-colors"
        aria-label="Email me"
      >
        <Mail size={18} />
        <span className="hidden sm:inline">solonnoi@gmail.com</span>
      </a>
      
      <a
        href="tel:+3548656564"
        className="flex items-center gap-2 text-sm text-nordic-gray-700 dark:text-nordic-gray-300 hover:text-nordic-blue dark:hover:text-nordic-blue transition-colors"
        aria-label="Call me"
      >
        <Phone size={18} />
        <span className="hidden sm:inline">+354 865 6564</span>
      </a>
      
      <a
        href="https://www.linkedin.com/in/s%C3%B3lon-n%C3%B3i-sindrason-a18a40125/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-sm text-nordic-gray-700 dark:text-nordic-gray-300 hover:text-nordic-blue dark:hover:text-nordic-blue transition-colors"
        aria-label="LinkedIn profile"
      >
        <Linkedin size={18} />
        <span className="hidden sm:inline">LinkedIn</span>
      </a>
      
      <a
        href="/CV_en.pdf"
        download
        className="flex items-center gap-2 text-sm font-medium text-white bg-nordic-blue px-3 py-1.5 rounded-md hover:bg-nordic-blue/90 transition-colors"
        aria-label="Download CV"
      >
        <Download size={18} />
        <span>CV</span>
      </a>
    </div>
  );
}
