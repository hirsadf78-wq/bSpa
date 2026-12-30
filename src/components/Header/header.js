import { InjectStyle } from "../../utils/InjectStyle.js"
import { langM , UselangMEffects} from "./langM.js"
import { blackview , UseBlackviewEffects} from "./blackview.js"

export function Header(){

    InjectStyle("/src/components/Header/header.css", "header-style");



    return`
    <div id="header">
        <div id="top">
            <ul class="phoneTop">
                <li id="catt" class="phoneTop"> <img src="/src/assets/img/burger-menu-svgrepo-com.svg"></li>

            </ul>
            <div class="logo"><img style="width: 100%; height: auto;" src="/src/assets/img/Amazon_logo.webp" alt="amazon"></div>

            <div class="sing">
                <div class="user">Hello, Sign in</div>
                <div class="accList">Account & Lists <img src="/src/assets/img/download.png"></i></div>
             </div>

             <div class="cart"><img src="/src/assets/img/download (1).png" alt="cart"></div>

            <div class="search">
                            <div class="cat"> All <img src="/src/assets/img/Black_triangle.svg"></div>
                            <input class="input" type="text" placeholder="Search Amazon">
                            <div class="submit"><img src="/src/assets/img/54481.png"></div>
                        </div>


            <div class="deliver headerDeskTop">
                <img src="/src/assets/img/location-pointer-white-icon.webp">

                <div>
                    
                    <h5>Deliver to</h5>
                    <h3>Germany</h3>
                </div>
            </div>

             <div class="Lan headerDeskTop">
                <img src="/src/assets/img/Flag_of_the_United_States.svg" alt="american flag">
                <div>
                    EN <img src="/src/assets/img/download.png"></i>
                </div>
                
             </div>

             <div class="order headerDeskTop">
                <div class="return">Returns</div>
                <div class="orderList">& Orders</div>
             </div>


        </div>
        <div id="bottom">
            <ul>
                <li id="cattT" class="headerDeskTop"> <img src="/src/assets/img/burger-menu-svgrepo-com.svg"> All</li>
                <li>Today's Deals</li>
                <li>Customer Service</li>
                <li>Registry</li>
                <li>Gift Cards</li>
                <li>Sell</li>
            </ul>
        </div>
        <div class="deliverr phoneTop">
                <img src="/src/assets/img/location-pointer-white-icon.webp">

                <div>
                    <h5>Deliver to </h5>
                    <h3> Germany</h3>
                </div>
            </div>
    </div>
          ${langM()}

        ${blackview()}
    `
}

export function UseHeaderEffects(updatecallback){
    
UselangMEffects();
UseBlackviewEffects();


const input = document.querySelector(".input");

input.addEventListener("input" , e => {
    updatecallback({search : e.target.value})
})


}