function ProductDetailsSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-2">
      <div className="skeleton h-96 rounded-2xl" />

      <div className="space-y-6">
        <div className="skeleton h-5 w-1/3 rounded" />
        <div className="skeleton h-10 w-4/5 rounded" />
        <div className="skeleton h-8 w-1/4 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-12 w-1/2 rounded-lg" />
      </div>
    </div>
  );
}

export default ProductDetailsSkeleton;