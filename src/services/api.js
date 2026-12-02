const BASE_URL = "https://dummyjson.com";

export async function getProducts(category = "") {
  const url = category
    ? `${BASE_URL}/products/category/${encodeURIComponent(category)}`
    : `${BASE_URL}/products?limit=30`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to load products. Please try again.");
  }

  const data = await response.json();

  return data.products || [];
}

export async function getCategories() {
  const response = await fetch(`${BASE_URL}/products/categories`);

  if (!response.ok) {
    throw new Error("Unable to load categories.");
  }

  const data = await response.json();

  return data.map((category) =>
    typeof category === "string" ? category : category.slug
  );
}

export async function addProduct(product) {
  const response = await fetch(`${BASE_URL}/products/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error("Unable to add product.");
  }

  return response.json();
}