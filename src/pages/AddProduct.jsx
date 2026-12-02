import { useState } from "react";
import { addProduct } from "../services/api";

function AddProduct() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const result = await addProduct({
        ...form,
        price: Number(form.price),
      });

      setSuccess(`Product "${result.title}" was added successfully.`);

      setForm({
        title: "",
        price: "",
        category: "",
        description: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-extrabold text-[#142B4A]">
          Add New Product
        </h1>

        <p className="mt-3 text-gray-500">
          Enter the information about your product.
        </p>

        {success && (
          <div
            role="status"
            className="mt-6 rounded-lg bg-green-50 p-4 text-green-700"
          >
            {success}
          </div>
        )}

        {error && (
          <div role="alert" className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="title" className="mb-2 block font-semibold">
              Product Name
            </label>

            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3"
              placeholder="Enter product name"
            />
          </div>

          <div>
            <label htmlFor="price" className="mb-2 block font-semibold">
              Price
            </label>

            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3"
              placeholder="Enter price"
            />
          </div>

          <div>
            <label htmlFor="category" className="mb-2 block font-semibold">
              Category
            </label>

            <input
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-200 px-4 py-3"
              placeholder="Enter category"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block font-semibold"
            >
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full rounded-lg border border-gray-200 px-4 py-3"
              placeholder="Describe the product"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#142B4A] px-6 py-3 font-bold text-white transition hover:bg-[#285B91] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>
        </form>

        <p className="mt-5 text-xs text-gray-500">
          Note: DummyJSON simulates product creation. New products are not
          permanently saved on its server.
        </p>
      </div>
    </section>
  );
}

export default AddProduct;