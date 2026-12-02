import { useEffect, useState } from "react";
import { getCategories } from "../services/api";
import ProductGridSkeleton from "../components/ProductGridSkeleton";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

function Categories({ onNavigate }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchCategories() {
    setLoading(true);
    setError("");

    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-extrabold text-[#142B4A]">
        Product Categories
      </h1>

      <p className="mt-3 text-gray-500">
        Choose a category to explore its products.
      </p>

      {loading ? (
        <div className="mt-8">
          <ProductGridSkeleton />
        </div>
      ) : error ? (
        <div className="mt-8">
          <ErrorState message={error} onRetry={fetchCategories} />
        </div>
      ) : categories.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No categories available"
            message="There are no product categories to show right now."
          />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onNavigate("products")}
              className="rounded-xl bg-white p-7 text-left font-bold capitalize text-[#142B4A] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {category.replaceAll("-", " ")}
              <p className="mt-3 text-sm font-normal text-[#285B91]">
                Explore category →
              </p>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default Categories;