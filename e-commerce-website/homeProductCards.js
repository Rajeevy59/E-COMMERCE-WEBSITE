import { addToCart } from "./addToCart";
import { homeQuantityToggle } from "./homeQuantityToggle";

const productContainer = document.querySelector("#productContainer");
const productTemplate = document.querySelector("#productTemplate");
const searchInput = document.querySelector("#productSearch");
const filterButtons = document.querySelectorAll(".filter-btn");

let allProducts = [];
let selectedCategory = "all";
let searchQuery = "";

const renderProducts = (products) => {
  if (!productContainer || !productTemplate) return;

  // Clear existing cards before rendering filtered list
  productContainer.innerHTML = "";

  if (!products || products.length === 0) {
    productContainer.innerHTML = `<p style="font-size: 1.8rem; color: #64748b; text-align: center; grid-column: 1 / -1; padding: 3rem 0;">No gadgets match your search or category filter.</p>`;
    return;
  }

  products.forEach((curProd) => {
    const { brand, category, description, id, image, name, price, stock } =
      curProd;

    const productClone = document.importNode(productTemplate.content, true);

    productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);

    productClone.querySelector(".category").textContent = category;
    productClone.querySelector(".productName").textContent = name;
    productClone.querySelector(".productImage").src = image;
    productClone.querySelector(".productImage").alt = name;
    productClone.querySelector(".productStock").textContent = stock;
    productClone.querySelector(".productDescription").textContent = description;
    productClone.querySelector(".productPrice").textContent = `₹${price}`;
    productClone.querySelector(".productActualPrice").textContent = `₹${
      price * 4
    }`;

    productClone
      .querySelector(".stockElement")
      .addEventListener("click", (event) => {
        homeQuantityToggle(event, id, stock);
      });

    productClone
      .querySelector(".add-to-cart-button")
      .addEventListener("click", (event) => {
        addToCart(event, id, stock);
      });

    productContainer.append(productClone);
  });
};

const applyFilters = () => {
  const filtered = allProducts.filter((prod) => {
    const matchesCategory =
      selectedCategory === "all" ||
      prod.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery) ||
      prod.brand.toLowerCase().includes(searchQuery) ||
      prod.description.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  renderProducts(filtered);
};

// Listen for typing in Search Input
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    applyFilters();
  });
}

// Listen for clicks on Category Filter Buttons
if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCategory = btn.dataset.category;
      applyFilters();
    });
  });
}

export const showProductContainer = (products) => {
  if (!products) {
    return false;
  }
  allProducts = products;
  renderProducts(allProducts);
};
