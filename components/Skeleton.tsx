export default function GridSkeleton() {
  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="glass h-96 animate-pulse rounded-3xl" />
      ))}
    </div>
  );
}
