import { InvestmentType } from "@/schemas/investment.schema";
import Link from "next/link";

type Props = {
  investments: InvestmentType[];
};

const ListOfInvestments = ({ investments }: Props) => {
  return (
    <div className="border border-border bg-surface shadow-sm ">
      {investments.map((investment) => (
        <Link
          key={investment._id.toString()}
          href={`/admin/investments/${investment._id}`}
          className={`group flex items-center justify-between p-4 transition  border-b-2 border-primary last:border-none`}
        >
          <div>
            <h3 className="font-medium text-text">{investment.name}</h3>
            <p className="mt-1 text-sm text-muted">
              Zobacz szczegóły inwestycji
            </p>
          </div>

          <span className="text-sm font-medium text-primary transition group-hover:translate-x-2">
            →
          </span>
        </Link>
      ))}
    </div>
  );
};

export default ListOfInvestments;
