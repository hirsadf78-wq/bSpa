import { initLandingPageEffects, LandingPage } from "./app/page.js";

const root = document.getElementById("root");

async function  routerPipeline(){
    root.innerHTML = await LandingPage();
    initLandingPageEffects();
}

document.addEventListener("DOMContentLoaded", () => {

    routerPipeline()
});

