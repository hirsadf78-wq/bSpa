import { InjectStyle } from "../../../utils/InjectStyle.js"

export function Slider(){
    InjectStyle("/src/components/UI/slider/slider.css" , "SliderCss")
    return`
            <div id="slider">
            <div id="gal">
                <img class="desktop" src="/src/assets/img/71ROLBmB4AL._SX3000_.jpg" alt="slider1">
                <img class="desktop" src="/src/assets/img/61Yx5-N155L._SX3000_.jpg" alt="slider2">
                <img class="desktop" src="/src/assets/img/71qcoYgEhzL._SX3000_.jpg" alt="slider3">

                <img class="phonePO" src="/src/assets/img/miniSliderPhon/j1.jpg" alt="slider1">
                <img class="phonePO" src="/src/assets/img/miniSliderPhon/j2.jpg" alt="slider1">
                <img class="phonePO" src="/src/assets/img/miniSliderPhon/j3.jpg" alt="slider1">
                <img class="phonePO" src="/src/assets/img/miniSliderPhon/j4.jpg" alt="slider1">
                <img class="phonePO" src="/src/assets/img/miniSliderPhon/j5.jpg" alt="slider1">
                <img class="phonePO" src="/src/assets/img/miniSliderPhon/j6.jpg" alt="slider1">
            </div>
            <div id="holderBB">
                <div><img id="left" src="/src/assets/img/left-arrow-backup-2-svgrepo-com.svg"></div>
                 <div><img id="right" src="/src/assets/img/right-arrow-backup-2-svgrepo-com.svg"></div>
            </div>
            <div id="grad-bg">
                    
                </div>
        </div>
    `
}



export function UseSliderEffects() {

    const gal = document.querySelector("#gal");
    const left = document.querySelector("#left");
    const right = document.querySelector("#right");

    if (!gal || !left || !right) return;

    let pos = 0;
    let posN = 0;
    let theEndImg = 0;
    let DarPix = "px";

    const imgNum = gal.querySelectorAll(".phonePO");
    const imgNumDES = gal.querySelectorAll(".desktop");

    function run() {

        let phone = document.querySelector(".phonePO");

        if (getComputedStyle(phone).display == "none") {

            posN = 100;
            theEndImg = -((imgNumDES.length - 1) * 100);
            DarPix = "%";
            gal.style.width = "300%";

        } else {

            posN = 380;
            theEndImg = -((imgNum.length - 1) * posN);
            DarPix = "px";
            gal.style.width = (imgNum.length * posN) + "px";

        }

        pos = 0;
        gal.style.left = "0px";
    }

    function goLeft() {

        if (pos >= 0) {
            pos = theEndImg;
        } else {
            pos = pos + posN;
        }

        gal.style.left = pos + DarPix;
    }

    function goRight() {

        if (pos <= theEndImg) {
            pos = 0;
        } else {
            pos = pos - posN;
        }

        gal.style.left = pos + DarPix;
    }

    left.addEventListener("click", goLeft);
    right.addEventListener("click", goRight);

    if (document.readyState == "complete") {
        run();
    } else {
        window.addEventListener("load", run);
    }

    window.addEventListener("resize", run);

}

