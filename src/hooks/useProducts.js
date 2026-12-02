import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../services/api";
import useDelayedFlag from "./useDelayedFlag";

function useProducts(category = "") {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [isFetching, setIsFetching] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  const showDelayedLoading = useDelayedFlag(
    isFetching && products.length === 0,
    350
  );

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      setIsFetching(true);
      setError("");

      try {
        const data = await getProducts(category);

        if (active) {
          setProducts(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (active) {
          setIsFetching(false);
        }
      }
    }

    fetchProducts();

    return () => {
      active = false;
    };
  }, [category, retryCount]);

  const retry = useCallback(() => {
    setRetryCount((previous) => previous + 1);
  }, []);

  return {
    products,
    error,
    loading: showDelayedLoading,
    refreshing: isFetching && products.length > 0,
    retry,
  };
}

export default useProducts;