import Spinner from "@/components/ui/Spinner";
import { Suspense } from "react";
import InvestmentContent from "./InvestmentContent";
import SectionHeader from "@/components/ui/SectionHeader";
import SectionSubtittle from "@/components/ui/SectionSubtittle";

const InvestmentPage = () => {
  return (
    <div>
      <SectionHeader>Inwestycje</SectionHeader>
      <SectionSubtittle>Zarządzaj Twoimi inwestycjami</SectionSubtittle>
      <Suspense fallback={<Spinner />}>
        <InvestmentContent />
      </Suspense>
    </div>
  );
};

export default InvestmentPage;
