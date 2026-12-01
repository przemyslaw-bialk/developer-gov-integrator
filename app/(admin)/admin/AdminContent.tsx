import SectionHeader from "@/components/ui/SectionHeader";
import SectionSubtittle from "@/components/ui/SectionSubtittle";
import { BsHouseAdd } from "react-icons/bs";
import { PiHandshakeLight } from "react-icons/pi";
import { BsHouses } from "react-icons/bs";
import { getUserInvestments } from "@/services/investment.service";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import TotalInvestmentValue from "@/components/(admin)/investment/TotalInvestmentValue";

const AdminContent = async () => {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  const id = user?.id;

  if (!id) return null;

  const investments = await getUserInvestments(id);
  console.log(investments);
  return (
    <div>
      <SectionHeader>Pulpit</SectionHeader>
      <SectionSubtittle>Podsumowanie Twoich inwestycji</SectionSubtittle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 mt-6 ">
        <TotalInvestmentValue />

        <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
          <div className="flex flex-col ">
            <p className="text-sm text-muted font-semibold tracking-tight">
              Liczba mieszkań
            </p>
            <p className="mt-2 text-3xl font-semibold text-text">15</p>
          </div>
          <BsHouses className="text-accent text-3xl" />
        </div>
        <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
          <div>
            <p className="text-sm text-muted font-semibold tracking-tight">
              Sprzedane mieszkania
            </p>
            <p className="mt-2 text-3xl font-semibold text-text">15</p>
          </div>
          <PiHandshakeLight className="text-accent text-3xl" />
        </div>
        <div className="rounded-xl border border-border bg-surface flex items-center justify-between p-5 shadow-sm">
          <div>
            <p className="text-sm text-muted font-semibold tracking-tight">
              Dostępne mieszkania
            </p>
            <p className="mt-2 text-3xl font-semibold text-text">15</p>
          </div>
          <BsHouseAdd className="text-accent text-3xl" />
        </div>
      </div>
    </div>
  );
};

export default AdminContent;
