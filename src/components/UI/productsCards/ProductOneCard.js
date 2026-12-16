import { InjectStyle } from "../../../utils/InjectStyle.js";

export function ProductOneCard(products){
    InjectStyle("/src/components/UI/productsCards/product-single.css" , "ProductsCard-One")
    if (!products) return "";
    return`
        <div class="product">
                 <h3>${products.title.slice(0,30)}</h3>
                <img src="src/assets/img/${products.images[0]}" alt="product1">
                <a href="#">shop gaming</a>
            </div>
    `
}
