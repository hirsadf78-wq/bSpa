
import { InjectStyle } from "../../../utils/InjectStyle.js"

export function lineProducts(products, titleLine) {

    InjectStyle(
        "/src/components/UI/lineProducts/line-product.css",
        "LineProducts-style"
    );

    return `
        <div class="lineProduct">

            <h2>${titleLine}</h2>

            <div class="allimgLineProduct">

                ${products.map(product => `
                    <div class="imgBox">
                        <img class="allimgLineProducts"
                        src="src/assets/img/${product.images[0]}">
                    </div>
                `).join("")}

            </div>

            <div class="botHolder">

                <div class="left">
                    <img src="src/assets/img/left-arrow-backup-2-svgrepo-com.svg">
                </div>

                <div class="right">
                    <img src="src/assets/img/right-arrow-backup-2-svgrepo-com.svg">
                </div>

            </div>
        </div>
    `;
}




export function useLineProducts() {

    const allProducts = document.querySelectorAll(".lineProduct");

    allProducts.forEach(line => {

        const rightline = line.querySelector(".right");
        const leftline = line.querySelector(".left");
        const imgbox = line.querySelectorAll(".imgBox");

        let PositionLine = 0;

        const imgOut = Math.max(0, (imgbox.length - 9) * 150);

        function updatePosition() {
            imgbox.forEach(i => {
                i.style.left = PositionLine + "px";
            });
        }

        function moveRight() {

            if (PositionLine > -imgOut) {
                PositionLine = Math.max(PositionLine - 150, -imgOut);
            } else {
                PositionLine = 0;
            }

            updatePosition();
        }

        function moveLeft() {

            if (PositionLine < 0) {
                PositionLine = Math.min(PositionLine + 150, 0);
                updatePosition();
            }
        }

        rightline.addEventListener("click", moveRight);
        leftline.addEventListener("click", moveLeft);

        const interval = setInterval(moveRight, 2000);

    });
}


