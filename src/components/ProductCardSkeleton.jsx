function ProductCardSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-xl bg-white shadow-sm"
      aria-hidden="true"
    >
      <div className="skeleton h-52 w-full" />

      <div className="space-y-4 p-5">
        <div className="skeleton h-3 w-1/3 rounded" />

        <div className="skeleton h-5 w-4/5 rounded" />

        <div className="flex justify-between">
          <div className="skeleton h-6 w-1/4 rounded" />
          <div className="skeleton h-5 w-1/5 rounded" />
        </div>

        <div className="skeleton h-11 w-full rounded-lg" />
      </div>
    </div>
  );
}

export default ProductCardSkeleton;