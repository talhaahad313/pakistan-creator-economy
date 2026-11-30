export default function AdminLoading() {
  return (
    <div aria-busy aria-label="Loading" className="animate-pulse">
      <div className="h-8 w-56 bg-white" />
      <div className="mt-3 h-4 w-80 bg-white" />
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-24 border border-rule bg-white" />
        ))}
      </div>
      <div className="mt-6 h-72 border border-rule bg-white" />
    </div>
  );
}
