import { Investment } from "@/schemas/investment.schema";
import { PiBuildingsLight, PiArrowUpRight } from "react-icons/pi";

type Props = {
  investments: Investment[];
};

const UserInvestements = ({ investments }: Props) => {
  return (
    <section className="mt-8">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-text">Moje inwestycje</h2>
        <p className="mt-1 text-sm text-muted">
          Inwestycje przypisane do Twojego konta.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <PiBuildingsLight className="text-xl text-primary" />
            <span className="text-sm font-medium text-text">
              Lista inwestycji
            </span>
          </div>

          <span className="rounded-lg bg-surface-secondary px-3 py-1 text-xs font-medium text-muted">
            {investments.length}
          </span>
        </div>

        {investments.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-sm font-medium text-text">
              Brak przypisanych inwestycji
            </p>
            <p className="mt-1 text-sm text-muted">
              Aktualnie nie masz żadnych inwestycji.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {investments.map((investment, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-surface-secondary/50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-primary">
                    <PiBuildingsLight className="text-lg" />
                  </div>

                  <p className="truncate text-sm font-medium text-text">
                    {investment.name}
                  </p>
                </div>

                <PiArrowUpRight className="shrink-0 text-lg text-muted" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default UserInvestements;
