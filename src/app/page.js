import { Header, UseHeaderEffects } from "../components/Header/header.js";
import { Footer } from "../components/Footer/footer.js";
import { InjectStyle } from "../utils/InjectStyle.js";
import { Slider , UseSliderEffects } from "../components/UI/slider/Slider.js";
import { alertText } from "../components/UI/alertText/alertText.js";
import { ProductOneCard } from "../components/UI/productsCards/ProductOneCard.js";




export async function LandingPage() {


    InjectStyle("/src/app/page.css" , "LandingPageCSS")

    const GetProducts = await fetch("/src/mock/product.json");
    const Products = await GetProducts.json()


    return`
        ${Header()}
        <div id="content">
            ${Slider()}
             <div id="mainProduct">
                ${alertText({ text: "You are on amazon.com. You can also shop on Amazon Germany for millions of products with fast local delivery.", link: "#" })}
                 <div class="productss">

                     ${ProductOneCard({titleCard : "oUR BEST products", products : Products[0]  })}


                 </div>
             </div>
        </div>

        ${Footer()}
    `
}


export function initLandingPageEffects(){
    UseSliderEffects();
    UseHeaderEffects();
}