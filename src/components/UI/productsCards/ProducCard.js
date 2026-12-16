import { InjectStyle } from "../../../utils/InjectStyle.js";

export function ProductCard(product) {
  if (!product) return "";

  InjectStyle(
    "/src/components/UI/productsCards/product-card.css",
    "ProductCardCSS"
  );

  const image = product.images?.[0]
    ? `/src/assets/img/${product.images[0]}`
    : "";

  return `
    <div class="product-card">
      <div class="product-card__image-box">
        <img
          class="product-card__image"
          src="${image}"
          alt="${product.title}"
        >
      </div>

      <div class="product-card__info">
        <h2 class="product-card__title">${product.title}</h2>

        <div class="product-card__rating">
          <span>${product.rating ?? 0}</span>
          <span class="product-card__stars">★★★★★</span>
        </div>

        <div class="product-card__price">${product.price}</div>
        <div class="product-card__stock">
          ${product.stock} in stock
        </div>

        <button class="product-card__button" type="button">
          See options
        </button>
      </div>
    </div>
  `;
}