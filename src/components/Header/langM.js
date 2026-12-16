import { InjectStyle } from "../../utils/InjectStyle.js"

export function langM(){
        InjectStyle("/src/components/Header/langM.css", "header__langM-style");

    return`
        <div id="langM">
            <ul class="langBox">
                Change language
                <li> <span><span class="orangeFix"></span></span>English - EN </li>
            <hr>
            <li> <span><span ></span></span>مازندرانی</li>
            <li> <span><span></span></span>عربی</li>
            <li> <span><span></span></span>چینی</li>
            <li> <span><span></span></span>روسی</li>
            <li> <span><span></span></span>دشمنی</li>
            <li> <span><span></span></span>خیار</li>
            <li> <span><span></span></span>اصفهانی</li>
            <li> <span><span></span></span>مشهدی</li>
            <hr>
            Change currency
                <li> <span><span ></span></span> $بمبعی</li>
                <li> <span><span ></span></span> $ريال</li>
            </ul>
              </div>
    `

}

export function UselangMEffects(){

    
           const li = document.querySelectorAll("#langM > .langBox > li");
           const lanCl = document.querySelector(".Lan");
           const langM = document.querySelector("#langM")

            function addOrange(itemm) {
                itemm.querySelector("span > span").classList.add("orang");
             };
              function deletOrange(itemm) {
                itemm.querySelector("span > span").classList.remove("orang");
             };
             function fixOrang(itemm){
                for(let i of li){
                    i.querySelector("span > span").classList.remove("orangeFix")
                } 
                itemm.querySelector("span > span").classList.add("orangeFix");
                
             }
             function openL(){ 
                langM.style.visibility = "visible";
                 langM.style.opacity = "1";
            }
            function closeL(){ 
                langM.style.visibility = "hidden";
                 langM.style.opacity = "0";
            }

             lanCl.onmouseenter = openL;
            lanCl.onmouseleave = closeL;

            langM.onmouseenter = openL;
            langM.onmouseleave = closeL;
             li.forEach(function(item) {
                item.onclick = function() {
                    fixOrang(item);
                };
            });
             li.forEach(function(item){
                item.onmouseenter = function(){addOrange(item)}
                item.onmouseout = function(){deletOrange(item)}
             })


            // for (let i of li) {
            // i.onmouseenter = function() {
            //     addOrange(i);
            //     }
            // }
            
}