function Home({ onNavigate }) {
  return (
    <div>
      <section className="bg-[#142B4A] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-semibold uppercase tracking-widest text-[#D9A441]">
            Welcome to MiniShop
          </p>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">
            Discover Products You Will Love
          </h1>

          <p className="mt-6 max-w-xl text-lg text-blue-100">
            Explore quality products, discover new favorites, and enjoy
            shopping with confidence.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate("products")}
              className="rounded-lg bg-[#D9A441] px-7 py-3 font-bold text-[#142B4A] hover:bg-white"
            >
              Explore Products
            </button>

            <button
              onClick={() => onNavigate("categories")}
              className="rounded-lg border border-white px-7 py-3 font-bold text-white hover:bg-white hover:text-[#142B4A]"
            >
              Browse Categories
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-3xl font-bold text-[#142B4A]">
          Shop by Category
        </h2>

        <p className="mt-3 text-gray-500">
          Find products in your favorite categories.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            ["Fashion", "Discover clothing and accessories."],
            ["Electronics", "Explore modern electronic products."],
            ["Home & Living", "Find items for your home."],
          ].map(([title, description]) => (
            <button
              key={title}
              onClick={() => onNavigate("categories")}
              className="rounded-xl bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-[#142B4A]">
                {title}
              </h3>

              <p className="mt-3 text-gray-500">{description}</p>

              <span className="mt-5 inline-block font-bold text-[#285B91]">
                Explore →
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;