import { InjectStyle } from "../../../../utils/InjectStyle.js";
export function Pagination() {
  InjectStyle(
    "/src/app/Products/_components/Pagination/Pagination.css",
    "paginationCSS"
  );

  return `
    <div class="pagination">
      <button class="pagination__previous" type="button">
        ‹ Previous
      </button>

      <button class="pagination__page pagination__page--active" type="button">
        1
      </button>

      <button class="pagination__page" type="button">2</button>
      <button class="pagination__page" type="button">3</button>

      <span class="pagination__dots">...</span>

      <button class="pagination__page" type="button">400</button>

      <button class="pagination__next" type="button">
        Next ›
      </button>
    </div>
  `;
}