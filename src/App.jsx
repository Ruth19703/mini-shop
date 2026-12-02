
import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import AddProduct from "./pages/AddProduct";
import ProductDetails from "./pages/ProductDetails";

import "./App.css";

function AppErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F3F5F8] p-6 text-center">
      <h2 className="mb-3 text-2xl font-bold text-[#142B4A]">
        Something went wrong
      </h2>

      <p className="mb-5 text-gray-600">
        {error.message}
      </p>

      <button
        onClick={resetErrorBoundary}
        className="rounded-lg bg-[#142B4A] px-6 py-3 text-white hover:bg-[#285B91]"
      >
        Try Again
      </button>
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);

  function navigateTo(page) {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProduct(product) {
    setSelectedProduct(product);
    navigateTo("details");
  }

  function renderPage() {
    switch (activePage) {
      case "home":
        return <Home onNavigate={navigateTo} />;

      case "products":
        return (
          <Products
            onOpenProduct={openProduct}
          />
        );

      case "categories":
        return <Categories onNavigate={navigateTo} />;

      case "add-product":
        return <AddProduct />;

      case "details":
        return (
          <ProductDetails
            product={selectedProduct}
            onBack={() => navigateTo("products")}
          />
        );

      default:
        return <Home onNavigate={navigateTo} />;
    }
  }

  return (
    <ErrorBoundary
      FallbackComponent={AppErrorFallback}
      onReset={() => navigateTo("home")}
    >
      <div className="min-h-screen bg-[#F3F5F8]">

        {/* Navigation */}
        <header className="bg-[#142B4A] text-white shadow-md">
          <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

            <button
              onClick={() => navigateTo("home")}
              className="text-2xl font-bold"
            >
              MiniShop
            </button>

            <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
              <button
                onClick={() => navigateTo("home")}
                className="hover:text-[#D9A441]"
              >
                Home
              </button>

              <button
                onClick={() => navigateTo("products")}
                className="hover:text-[#D9A441]"
              >
                Products
              </button>

              <button
                onClick={() => navigateTo("categories")}
                className="hover:text-[#D9A441]"
              >
                Categories
              </button>

              <button
                onClick={() => navigateTo("add-product")}
                className="rounded-lg bg-[#D9A441] px-4 py-2 text-[#142B4A] hover:bg-yellow-400"
              >
                Add Product
              </button>
            </div>

          </nav>
        </header>

        {/* Page Content */}
        <main className="mx-auto min-h-[75vh] max-w-7xl px-6 py-8">
          {renderPage()}
        </main>

        {/* Footer */}
        <footer className="bg-[#142B4A] px-6 py-6 text-center text-sm text-white">
          <p>
            © {new Date().getFullYear()} MiniShop. All rights reserved.
          </p>
        </footer>

      </div>
    </ErrorBoundary>
  );
}

export default App;
