import { Header, UseHeaderEffects } from "../components/Header/header.js";
import { Footer } from "../components/Footer/footer.js";
import { InjectStyle } from "../utils/InjectStyle.js";
import { Slider , UseSliderEffects } from "../components/UI/slider/Slider.js";
import { alertText } from "../components/UI/alertText/alertText.js";
import { ProductOneCard } from "../components/UI/productsCards/ProductOneCard.js";
import { ProductFourCard } from "../components/UI/productsCards/ProductFourCards.js";
import { lineProducts, useLineProducts } from "../components/UI/lineProducts/lineProducts.js";




export async function LandingPage() {


    InjectStyle("/src/app/page.css" , "LandingPageCSS")

    const GetProducts = await fetch("/src/mock/product.json");
    const Products = await GetProducts.json()

    const  MobileProducts = [...Products].filter(x => x.category === "mobile")
    return`
        ${Header()}
        <div id="content">
            ${Slider()}
             <div id="mainProduct">
                ${alertText({ text: "You are on amazon.com. You can also shop on Amazon Germany for millions of products with fast local delivery.", link: "#" })}
                 <div class="productss">
                    
                    ${Products.slice(8,16).map(pr => ProductOneCard(pr)).join("")}
                    ${lineProducts(Products.slice(0,20),"your best sellers")}
                    ${Products.slice(20,28).map(pr =>ProductFourCard(pr)).join("")}
                    ${lineProducts(MobileProducts,"our best sellers")}

                 </div>
             </div>
        </div>

        ${Footer()}
    `
}


export function initLandingPageEffects(){
    UseSliderEffects();
    UseHeaderEffects();
    useLineProducts();
}