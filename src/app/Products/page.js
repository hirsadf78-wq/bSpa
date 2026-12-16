import { Footer } from "../../components/Footer/footer.js";
import { Header } from "../../components/Header/header.js";
import { InjectStyle } from "../../utils/InjectStyle.js";
import { sidebar } from "../../components/UI/sidebar/sidebar.js";
import { ProductCard } from "../../components/UI/productsCards/ProducCard.js";
import { Pagination } from "./_components/Pagination/Pagination.js";

InjectStyle("/src/app/Products/page.css" , "ProductsPageCSS")


export async function ProductsPage(){

    const GetProducts = await fetch("/src/mock/product.json");
    const Product = await GetProducts.json();


    return`
        ${Header()}

             <div class="products-layout">
                ${sidebar()}
                <main class="products-content">
                    ${Product.slice(0,10).map(pr => ProductCard(pr)).join('')}
                    ${Pagination()}
                </main>
            </div>


        ${Footer()}
    
    `
}



export function initProductsEffects(){



}