import { ArrowLeft } from "lucide-react";
import { useT } from "@/i18n";

const NotFound = () => {
  const t = useT();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-[var(--text-primary)]">
      <div className="max-w-md text-center">
        <p className="font-mono-ui text-sm text-[var(--accent)]">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em]">
          {t("Nothing detected here.", "Intet fundet her.")}
        </h1>
        <p className="mt-4 text-[var(--text-secondary)]">
          {t("The page you're looking for doesn't exist.", "Siden, du leder efter, findes ikke.")}
        </p>
        <a href="/" className="btn-primary mt-8 inline-flex">
          <ArrowLeft size={16} aria-hidden="true" />
          {t("Back to the start", "Tilbage til forsiden")}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
