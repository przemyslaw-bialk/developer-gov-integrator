import { RiLineChartLine } from "react-icons/ri";

const TotalInvestmentValue = () => {
  return (
    <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
      <div>
        <p className="text-sm text-muted font-semibold tracking-tight">
          Łączna wartość inwestycji
        </p>
        <p className="mt-2 text-3xl font-semibold text-text">10000 zł</p>
      </div>
      <RiLineChartLine className="text-accent text-3xl" />{" "}
    </div>
  );
};

export default TotalInvestmentValue;
