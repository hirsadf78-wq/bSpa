
import { InjectStyle } from "../../../utils/InjectStyle.js";

export function ProductFourCard(products) {

    InjectStyle("/src/components/UI/productsCards/product-single.css","ProductsCard-One");

    if (!products) return "";
console.log("Products:", products);
console.log("Images:", products.images);
console.log("Images count:", products.images?.length);
    return `
        <div class="product">
            <h3>${products.category}</h3>

            <div class="mainDivInProduct">
                   ${[0,1,2,3].map(num => `  
                        <div>
                            <img src="src/assets/img/${products.images[num % products.images.length]}">
                            
                        </div>

                    `).join("")}
            </div>

            <a href="#">shop link</a>
        </div>
    `;
}
