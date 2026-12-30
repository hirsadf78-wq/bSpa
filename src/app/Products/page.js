import { Footer } from "../../components/Footer/footer.js";
import { Header, UseHeaderEffects } from "../../components/Header/header.js";
import { InjectStyle } from "../../utils/InjectStyle.js";
import { sidebar, useSidebarEffects } from "../../components/UI/sidebar/sidebar.js";
import { ProductCard } from "../../components/UI/productsCards/ProducCard.js";
import { Pagination } from "./_components/Pagination/Pagination.js";

InjectStyle("/src/app/Products/page.css" , "ProductsPageCSS")
    let mastercat = [];
    let ProductORG  =  [];

    let state = {
            category: "",
            Price: 1000,
            inStock: false,
            search:"",
            minRating: 0,
            page: 1,
            itemsPerPage: 10
        };

        

    function getComputedProducts(){
        let output = [...ProductORG];
        if(state.Price) output = output.filter(p => p.price <= state.Price );
        if(state.search) output = output.filter(p => p.title.toLowerCase().includes(state.search.toLowerCase()));
        if (state.category) output = output.filter(p => p.category === state.category);
            return output;

    }

export async function ProductsPage(){

    if(ProductORG.length === 0 ){
            const GetProductsORG = await fetch("/src/mock/product.json");
            ProductORG = await GetProductsORG.json();
    }
    
    const filteredItems = getComputedProducts();

    mastercat = [...new Set(ProductORG.map(p => p.category))];

        console.log(mastercat)

    return`
        ${Header()}

             <div class="products-layout">
                ${sidebar(state,mastercat)}
                <main class="products-content">
                    ${filteredItems.slice(0,10).map(pr => ProductCard(pr)).join('')}
                    ${Pagination()}
                </main>
            </div>


        ${Footer()}
    
    `
}



function reRenderPage(newState) {
    state = { ...state, ...newState };

    const filteredItems = getComputedProducts();

    document.querySelector(".products-content").innerHTML = `
        ${filteredItems.slice(0, 10).map(pr => ProductCard(pr)).join("")}
        ${Pagination()}
    `;
}

export function initProductsEffects() {
    useSidebarEffects(reRenderPage); 
    UseHeaderEffects(reRenderPage);
}
