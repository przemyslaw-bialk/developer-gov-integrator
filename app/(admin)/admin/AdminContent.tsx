import SectionHeader from "@/components/ui/SectionHeader";
import SectionSubtittle from "@/components/ui/SectionSubtittle";
import { getUserInvestments } from "@/services/investment.service";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import TotalInvestmentValue from "@/components/(admin)/investment/TotalInvestmentValue";
import { getUserAparmtents } from "@/services/apartment.service";
import TotalQtnOfApartments from "@/components/(admin)/apartment/TotalQtnOfApartments";
import SoldApartments from "@/components/(admin)/apartment/SoldApartments";
import AvailableApartments from "@/components/(admin)/apartment/AvailableApartments";

const AdminContent = async () => {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  const id = user?.id;

  if (!id) return null;

  const investments = await getUserInvestments(id);
  const apartments = await getUserAparmtents(id.toString());

  return (
    <div>
      <SectionHeader>Pulpit</SectionHeader>
      <SectionSubtittle>Podsumowanie Twoich inwestycji</SectionSubtittle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 mt-6 ">
        <TotalInvestmentValue apartments={apartments} />
        <TotalQtnOfApartments apartments={apartments} />
        <SoldApartments apartments={apartments} />
        <AvailableApartments apartments={apartments} />
      </div>
    </div>
  );
};

export default AdminContent;
