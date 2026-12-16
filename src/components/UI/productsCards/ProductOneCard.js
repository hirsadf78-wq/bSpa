import { InjectStyle } from "../../../utils/InjectStyle.js";

export function ProductOneCard({titleCard = "the best products", products}){
    InjectStyle("/src/components/UI/productsCards/product-single.css" , "ProductsCard-One")
    if (!products) return "";
    return`
        <div class="product">
                 <h3>${titleCard}</h3>
                <img src="src/assets/img/${products.images[0]}" alt="product1">
                <a href="#">shop gaming</a>
            </div>
    `
}
