
function ProductCard({ product, onOpenProduct }) {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <p className="mb-2 text-sm capitalize text-gray-500">
          {product.category}
        </p>

        <h3 className="mb-2 font-semibold text-[#142B4A]">
          {product.title}
        </h3>

        <p className="mb-3 text-lg font-bold text-[#285B91]">
          ${product.price}
        </p>

        <p className="mb-4 text-sm text-gray-600">
          ⭐ {product.rating}
        </p>

        <button
          onClick={() => onOpenProduct(product)}
          className="w-full rounded-lg bg-[#142B4A] px-4 py-2 text-white hover:bg-[#285B91]"
        >
          View Product
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
