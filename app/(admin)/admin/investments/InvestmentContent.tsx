import InvestmentsNotFound from "@/components/(admin)/investment/InvestmentsNotFound";
import ListOfInvestments from "@/components/(admin)/investment/ListOfInvestments";
import requireAdmin from "@/lib/auth/require-admin";
import { getUserInvestments } from "@/services/investment.service";

const InvestmentContent = async () => {
  const user = await requireAdmin();
  const investments = await getUserInvestments(user.id);

  return (
    <div className="mt-6">
      {investments.length === 0 ? (
        <InvestmentsNotFound />
      ) : (
        <ListOfInvestments investments={investments} />
      )}
    </div>
  );
};

export default InvestmentContent;
