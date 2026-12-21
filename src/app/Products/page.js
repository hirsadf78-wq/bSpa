import { Footer } from "../../components/Footer/footer.js";
import { Header } from "../../components/Header/header.js";
import { InjectStyle } from "../../utils/InjectStyle.js";
import { sidebar, useSidebarEffects } from "../../components/UI/sidebar/sidebar.js";
import { ProductCard } from "../../components/UI/productsCards/ProducCard.js";
import { Pagination } from "./_components/Pagination/Pagination.js";

InjectStyle("/src/app/Products/page.css" , "ProductsPageCSS")

    let ProductORG  =  [];

    let state = {
            category: "",
            Price: 100,
            inStock: false,
            minRating: 0,
            page: 1,
            itemsPerPage: 10
        };

    function getComputedProducts(){
        let output = [...ProductORG];
        if(state.Price) output = output.filter(p => p.price <= state.Price );

            return output;

    }

export async function ProductsPage(){

    if(ProductORG.length === 0 ){
            const GetProductsORG = await fetch("/src/mock/product.json");
            ProductORG = await GetProductsORG.json();
    }
    
    const filteredItems = getComputedProducts();


    return`
        ${Header()}

             <div class="products-layout">
                ${sidebar(state)}
                <main class="products-content">
                    ${filteredItems.slice(0,10).map(pr => ProductCard(pr)).join('')}
                    ${Pagination()}
                </main>
            </div>


        ${Footer()}
    
    `
}

function reRenderPage(newState){

    state = {...state,...newState};

   const filteredItems = getComputedProducts();


    document.querySelector(".products-layout").innerHTML= `
        ${sidebar(state)}
                <main class="products-content">
                    ${filteredItems.slice(0,10).map(pr => ProductCard(pr)).join('')}
                    ${Pagination()}
                </main>
    `
    useSidebarEffects(reRenderPage);
  
}



export function initProductsEffects(){

useSidebarEffects(reRenderPage);

}