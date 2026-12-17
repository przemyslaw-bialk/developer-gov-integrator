import Link from "next/link";
import { PiBuildingsLight, PiPlusCircleLight } from "react-icons/pi";

const FastAdminActions = () => {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
      <h3 className="font-semibold text-text">Szybkie akcje</h3>

      <p className="mt-1 text-sm text-muted">
        Najczęściej wykonywane operacje.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/admin/add"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          <PiBuildingsLight size={18} />
          Dodaj inwestycję
        </Link>

        <Link
          href="/admin/apartments/add"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:bg-secondary"
        >
          <PiPlusCircleLight size={18} />
          Dodaj mieszkanie
        </Link>
      </div>
    </div>
  );
};

export default FastAdminActions;
