import { InjectStyle } from "../../utils/InjectStyle.js"

export function blackview(){
    InjectStyle("/src/components/Header/menu.css", "header__blackview-style");

        return`
            <div class="blackVview">
            <div class="menuBurger">
                <div class="top"><div class="toTopPro"><img id="closeMenu" src="/src/assets/img/profile-round-1342-svgrepo-com.svg"><a>Hello, mohammad</a> <img class="close" src="/src/assets/img/close-square-svgrepo-com.svg"></div></div>
            
            <div class="bottom" >
                <div class="divInfor">
                    <h2>Digital Content & Devices</h2>
                    <div>
                        <div>prime Video <img src="/src/assets/img/right-2-svgrepo-com.svg"></div>
                        <div>amazon Music <img src="/src/assets/img/right-2-svgrepo-com.svg"></div>
                        <div>prime Video <img src="/src/assets/img/right-2-svgrepo-com.svg"></div>
                        <div>prime Video <img src="/src/assets/img/right-2-svgrepo-com.svg"></div>
                    </div>
                </div>
                <div class="divInfor">
                    <h2>Digital Content & Devices</h2>
                    <div>
                        <div>prime Video <img src="/src/assets/img/right-2-svgrepo-com.svg"></div>
                        <div>amazon Music <img src="/src/assets/img/right-2-svgrepo-com.svg"></div>
                        <div>prime Video <img src="/src/assets/img/right-2-svgrepo-com.svg"></div>
                        <div>prime Video <img src="/src/assets/img/right-2-svgrepo-com.svg"></div>
                    </div>
                </div>
              
                
            </div>
            </div>
            <div class="withoutColorClose"></div>
        </div>

        `



}

export function UseBlackviewEffects(){

      let      blackViiew = document.querySelector(".blackVview");
        let    withoutColorClose = document.querySelector(".withoutColorClose");
        let    menuBurger = document.querySelector(".menuBurger");
        let    closeMenu = document.querySelector(".close");
         let   AllLit = document.querySelector("#catt");
         let   AllLitT = document.querySelector("#cattT");
          let  body = document.body
             

            function close(){
                blackViiew.style.visibility = "hidden";
                 menuBurger.style.left = "-400px" ;  
                 body.style.overflow = "auto"          
                }
                function open(){
                blackViiew.style.visibility = "visible";
                 menuBurger.style.left = "0" ;  
                body.style.overflow = "hidden"
                }

            closeMenu.onclick = close;
            withoutColorClose.onclick = close;
            AllLit.onclick = open;
            AllLitT.onclick = open;

}