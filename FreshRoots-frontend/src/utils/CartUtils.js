const API_BASE = "http://localhost:8080/cart";

export async function getCart() {
  const token = localStorage.getItem("jwtToken");

  const res = await fetch(`${API_BASE}`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) throw new Error("Failed to fetch cart");

  const cart = await res.json();
  return cart;
}

export async function addToCart(productId, quantity = 1) {
  const token = localStorage.getItem("jwtToken");

  const res = await fetch(`${API_BASE}/add`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId, quantity }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Failed to add to cart");
  }

  const cart = await getCart();
  const newCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  localStorage.setItem("cartCount", newCount);
  window.dispatchEvent(new Event("cartCountUpdated"));

  return "Added to cart!";
}
