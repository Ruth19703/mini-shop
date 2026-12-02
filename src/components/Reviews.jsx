import { useState } from "react";

function Reviews() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("boom");
  }

  return (
    <section className="mt-10 rounded-xl bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#142B4A]">
            Customer Reviews
          </h2>

          <p className="mt-2 text-gray-500">
            Customers love shopping with MiniShop.
          </p>
        </div>

        <span className="text-lg font-bold text-[#D9A441]">
          ★★★★★
        </span>
      </div>

      <div className="mt-6 rounded-lg bg-[#EAF1F8] p-4">
        <p className="font-semibold text-[#142B4A]">
          Great product and excellent quality!
        </p>

        <p className="mt-2 text-sm text-gray-600">
          Sample customer review.
        </p>
      </div>

      <button
        onClick={() => setShouldCrash(true)}
        className="mt-6 rounded-lg border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-50"
      >
        Test Reviews Error
      </button>
    </section>
  );
}

export default Reviews;