import { ErrorBoundary } from "react-error-boundary";

import ProductDetailsSkeleton from "../components/ProductDetailsSkeleton";
import Reviews from "../components/Reviews";

function ReviewsFallback({ resetErrorBoundary }) {
  return (
    <div className="mt-10 rounded-xl bg-red-50 p-6" role="alert">
      <h2 className="font-bold text-red-800">
        Reviews could not be displayed.
      </h2>

      <button
        onClick={resetErrorBoundary}
        className="mt-4 rounded-lg bg-[#142B4A] px-5 py-2 text-white"
      >
        Try Again
      </button>
    </div>
  );
}

function ProductDetails({ product, onBack }) {
  if (!product) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-12">
        <ProductDetailsSkeleton />

        <button
          onClick={onBack}
          className="rounded-lg bg-[#142B4A] px-6 py-3 text-white"
        >
          Back to Products
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <button
        onClick={onBack}
        className="mb-8 font-semibold text-[#285B91] hover:underline"
      >
        ← Back to Products
      </button>

      <div className="grid grid-cols-1 gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
        <div className="flex min-h-80 items-center justify-center rounded-xl bg-[#EAF1F8] p-8">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-80 max-w-full object-contain"
          />
        </div>

        <div>
          <p className="font-semibold uppercase tracking-widest text-[#285B91]">
            {product.category}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-[#142B4A]">
            {product.title}
          </h1>

          <p className="mt-5 text-2xl font-extrabold text-[#142B4A]">
            ${product.price}
          </p>

          <p className="mt-4 text-[#D9A441]">
            ★ {product.rating} / 5
          </p>

          <p className="mt-6 leading-7 text-gray-600">
            {product.description}
          </p>

          <button className="mt-8 rounded-lg bg-[#142B4A] px-8 py-3 font-bold text-white hover:bg-[#285B91]">
            Add to Cart
          </button>
        </div>
      </div>

      <ErrorBoundary
        FallbackComponent={ReviewsFallback}
        resetKeys={[product.id]}
      >
        <Reviews />
      </ErrorBoundary>
    </section>
  );
}

export default ProductDetails;