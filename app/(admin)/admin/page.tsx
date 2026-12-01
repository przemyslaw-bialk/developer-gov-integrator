import { Suspense } from "react";
import Spinner from "@/components/ui/Spinner";
import AdminContent from "./AdminContent";

const ApartmentsPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <AdminContent />
    </Suspense>
  );
};

export default ApartmentsPage;
