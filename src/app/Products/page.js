import { Footer } from "../../components/Footer/footer.js";
import { Header } from "../../components/Header/header.js";
import { InjectStyle } from "../../utils/InjectStyle.js";
import { sidebar } from "../../components/UI/sidebar/sidebar.js";
import { ProductCard } from "../../components/UI/productsCards/ProducCard.js";

InjectStyle("/src/app/Products/page.css" , "ProductsPageCSS")


export async function ProductsPage(){

    const GetProducts = await fetch("/src/mock/product.json");
    const Product = GetProducts.json();

    return`
        ${Header()}

             <div class="products-layout">
                ${sidebar()}
                <main class="products-content">
                    ${ProductCard(Product[0])}
                </main>
            </div>


        ${Footer()}
    
    `
}



export function initProductsEffects(){



}