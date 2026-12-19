import SectionHeader from "@/components/ui/SectionHeader";
import SectionSubtittle from "@/components/ui/SectionSubtittle";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import TotalInvestmentValue from "@/components/(admin)/investment/TotalInvestmentValue";
import { getUserAparmtents } from "@/services/apartment.service";
import TotalQtnOfApartments from "@/components/(admin)/apartment/TotalQtnOfApartments";
import SoldApartments from "@/components/(admin)/apartment/SoldApartments";
import AvailableApartments from "@/components/(admin)/apartment/AvailableApartments";
import ApartmentStatusChart from "@/components/(admin)/apartment/charts/ApartmentStatusChart";
import AverageApartmentPrice from "@/components/(admin)/apartment/AverageApartmentPrice";
import AverageApartmentArea from "@/components/(admin)/apartment/AverageApartmentArea";
import { getUserInvestments } from "@/services/investment.service";
import UserInvestements from "@/components/(admin)/investment/UserInvestments";
import ApartmentSoldAndReservedChart from "@/components/(admin)/apartment/charts/ApartmentSoldAndReservedChart";
import FastAdminActions from "@/components/(admin)/fast-admin-actions/FastAdminActions";
import ReservedApartments from "@/components/(admin)/apartment/ReservedApartments";

const AdminContent = async () => {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  const id = user?.id;

  if (!id) return null;

  const apartments = await getUserAparmtents(id.toString());
  const investments = await getUserInvestments(id.toString());

  console.log(investments);

  const plainApartments = JSON.parse(JSON.stringify(apartments));

  return (
    <div>
      <SectionHeader>Pulpit</SectionHeader>
      <SectionSubtittle>Podsumowanie Twoich inwestycji</SectionSubtittle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 mt-6 ">
        <TotalQtnOfApartments apartments={apartments} />
        <SoldApartments apartments={apartments} />
        <AvailableApartments apartments={apartments} />
        <ReservedApartments apartments={apartments} />
      </div>
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-start">
        <div className="w-full flex-1">
          <ApartmentSoldAndReservedChart apartments={plainApartments} />
        </div>

        <div className="flex w-full flex-col gap-4 md:w-auto">
          <TotalInvestmentValue apartments={apartments} />
          <FastAdminActions />
        </div>
      </div>
      <div className="mt-12">
        <ApartmentStatusChart apartments={plainApartments} />
      </div>
      <AverageApartmentPrice apartments={apartments} />
      <AverageApartmentArea apartments={apartments} />
      <UserInvestements investments={investments} />
    </div>
  );
};

export default AdminContent;
