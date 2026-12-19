const InvestmentsNotFound = () => {
  return (
    <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center shadow-sm">
      <h3 className="font-medium text-text">Brak inwestycji</h3>
      <p className="mt-2 text-sm text-muted">
        Nie dodałeś jeszcze żadnej inwestycji.
      </p>
    </div>
  );
};

export default InvestmentsNotFound;
