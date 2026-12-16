import { DEMO_MODE } from "@/lib/config";

const REPO_URL = "https://github.com/itsArnavPrasad/PraanLink";

/** Shown only in the hosted UI-only build (VITE_DEMO_MODE=true). */
export const DemoBanner = () => {
  if (!DEMO_MODE) return null;
  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-amber-300 bg-amber-50 px-4 py-2 text-center text-sm text-amber-900"
    >
      Interface demo: the AI features (voice check-ins, document analysis, reports) need PraanLink&apos;s
      backend, which is not hosted here.{" "}
      <a href={REPO_URL} target="_blank" rel="noreferrer" className="font-medium underline">
        Run the full app locally
      </a>
      .
    </div>
  );
};
