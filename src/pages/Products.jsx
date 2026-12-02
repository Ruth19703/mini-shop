import { useState } from "react";

import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import ProductGridSkeleton from "../components/ProductGridSkeleton";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

function Products({ onOpenProduct }) {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  const {
    products,
    loading,
    error,
    refreshing,
    retry,
  } = useProducts(category);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="font-semibold uppercase tracking-widest text-[#285B91]">
            Our collection
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#142B4A]">
            Explore Products
          </h1>

          <p className="mt-2 text-gray-500">
            Discover products selected for you.
          </p>
        </div>
      </div>

      <div className="my-8 flex flex-col gap-4 md:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#285B91]"
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter products by category"
          className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-[#142B4A] outline-none focus:border-[#285B91]"
        >
          <option value="">All Categories</option>
          <option value="beauty">Beauty</option>
          <option value="fragrances">Fragrances</option>
          <option value="furniture">Furniture</option>
          <option value="groceries">Groceries</option>
          <option value="home-decoration">Home Decoration</option>
          <option value="kitchen-accessories">Kitchen Accessories</option>
          <option value="laptops">Laptops</option>
          <option value="mens-shirts">Men's Shirts</option>
          <option value="mens-shoes">Men's Shoes</option>
          <option value="mens-watches">Men's Watches</option>
          <option value="mobile-accessories">Mobile Accessories</option>
          <option value="motorcycle">Motorcycle</option>
          <option value="skin-care">Skin Care</option>
          <option value="smartphones">Smartphones</option>
          <option value="sports-accessories">Sports Accessories</option>
          <option value="sunglasses">Sunglasses</option>
          <option value="tablets">Tablets</option>
          <option value="tops">Tops</option>
          <option value="vehicle">Vehicle</option>
          <option value="womens-bags">Women's Bags</option>
          <option value="womens-dresses">Women's Dresses</option>
          <option value="womens-jewellery">Women's Jewellery</option>
          <option value="womens-shoes">Women's Shoes</option>
          <option value="womens-watches">Women's Watches</option>
        </select>
      </div>

      {refreshing && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 text-sm font-semibold text-[#285B91]"
        >
          Updating products...
        </div>
      )}

      {error && products.length > 0 && (
        <div className="mb-6">
          <ErrorState message={error} onRetry={retry} />
        </div>
      )}

      {loading ? (
        <ProductGridSkeleton />
      ) : error && products.length === 0 ? (
        <ErrorState message={error} onRetry={retry} />
      ) : filteredProducts.length === 0 ? (
        <EmptyState
          title="No products found"
          message="Try another search term or choose a different category."
          actionLabel="Clear Search"
          onAction={() => setSearch("")}
        />
      ) : (
        <div
          className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 transition-opacity duration-300 ${
            refreshing ? "pointer-events-none opacity-40" : "opacity-100"
          }`}
          aria-live="polite"
          aria-busy={refreshing}
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;