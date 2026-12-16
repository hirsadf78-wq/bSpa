import { initLandingPageEffects, LandingPage } from "./app/page.js";
import { ProductsPage , initProductsEffects } from "./app/Products/page.js";

const root = document.getElementById("root");
const path = "ProductsPage";

async function  routerPipeline(){
    if(path === "LandingPage"){
        root.innerHTML = await LandingPage();
        initLandingPageEffects();
    }
    if(path === "ProductsPage"){
        root.innerHTML =  await ProductsPage();
        initProductsEffects();
    }
    
}

document.addEventListener("DOMContentLoaded", () => {

    routerPipeline()
});

