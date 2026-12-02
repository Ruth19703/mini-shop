c
import { useState } from "react";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import AddProduct from "./pages/AddProduct";

function App() {
  const [activePage, setActivePage] = useState("home");

  const renderPage = () => {
    switch (activePage) {
      case "products":
        return <Products />;
      case "categories":
        return <Categories />;
      case "add-product":
        return <AddProduct />;
      default:
        return <Home onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F5F8]">
      <nav className="sticky top-0 z-50 bg-[#142B4A] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button
            onClick={() => setActivePage("home")}
            className="text-2xl font-extrabold tracking-wide"
          >
            Mini<span className="text-[#D9A441]">Shop.</span>
          </button>

          <div className="hidden items-center gap-8 md:flex">
            {[
              ["Home", "home"],
              ["Products", "products"],
              ["Categories", "categories"],
              ["Add Product", "add-product"],
            ].map(([label, page]) => (
              <button
                key={page}
                onClick={() => setActivePage(page)}
                className={`text-sm font-medium transition hover:text-[#D9A441] ${
                  activePage === page ? "text-[#D9A441]" : "text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setActivePage("products")}
            className="rounded-lg bg-[#D9A441] px-5 py-2.5 text-sm font-bold text-[#142B4A] transition hover:bg-white"
          >
            Shop Now
          </button>
        </div>
      </nav>

      <main>{renderPage()}</main>

      <footer className="mt-16 bg-[#142B4A] px-6 py-8 text-center text-white">
        <p className="text-lg font-bold">
          Mini<span className="text-[#D9A441]">Shop.</span>
        </p>
        <p className="mt-2 text-sm text-blue-100">
          Find your favorites. Shop with confidence.
        </p>
        <p className="mt-4 text-xs text-blue-200">
          © 2026 MiniShop. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;

