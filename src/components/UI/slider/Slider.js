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
    const slider = document.querySelector("#slider");
    const left = document.querySelector("#left");
    const right = document.querySelector("#right");

    if (!gal || !slider || !left || !right) return;

    const mobileQuery = window.matchMedia("(max-width: 599px)");

    let pos = 0;
    let posN = 0;
    let theEndImg = 0;
    let unit = "px";

    const mobileImages = gal.querySelectorAll(".phonePO");
    const desktopImages = gal.querySelectorAll(".desktop");

    function run() {
        const isMobile = mobileQuery.matches;

        pos = 0;
        gal.style.left = "0px";

        if (isMobile) {
            // Mobile mode
            const firstImage = mobileImages[0];

            if (!firstImage) return;

            posN = firstImage.getBoundingClientRect().width;

            theEndImg = -((mobileImages.length - 1) * posN);

            unit = "px";

            gal.style.width = (mobileImages.length * posN) + "px";

        } else {
            // Desktop mode
            posN = 100;

            theEndImg = -((desktopImages.length - 1) * 100);

            unit = "%";

            gal.style.width = "300%";
        }
    }

    function goLeft() {
        if (pos >= 0) {
            pos = theEndImg;
        } else {
            pos += posN;
        }

        gal.style.left = pos + unit;
    }

    function goRight() {
        if (pos <= theEndImg) {
            pos = 0;
        } else {
            pos -= posN;
        }

        gal.style.left = pos + unit;
    }

    // Prevent duplicate event listeners
    left.onclick = goLeft;
    right.onclick = goRight;

    // Wait until browser has applied layout and CSS
    requestAnimationFrame(() => {
        requestAnimationFrame(run);
    });

    // Recalculate when screen size changes
    window.addEventListener("resize", run);

    // Recalculate when crossing mobile/desktop breakpoint
    mobileQuery.addEventListener("change", run);
}


