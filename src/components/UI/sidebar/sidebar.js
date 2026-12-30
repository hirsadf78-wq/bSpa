import { InjectStyle } from "../../../utils/InjectStyle.js"

export function sidebar(state,mastercat){
    InjectStyle("/src/components/UI/sidebar/sidebar.css" , "sidebar_style")
    
    return`
<div class="sidebar">
<div class="sidebar__title">Category</div>
<div class="sidebar__cats">
  ${mastercat.map(c => `
    <button type="button"
            class="sidebar__cat-btn ${state.category === c ? "is-active" : ""}"
            data-cat="${c}">${c}</button>
  `).join("")}
</div>

  <ul class="sidebar__items">
    
  </ul>

  <div class="sidebar__title">Price
<input class="sidebar__inputvalue" type="number" value="${state.Price}">  </div>






</div>
    `
}

export function useSidebarEffects(onUpdateCallback){

  document.querySelector(".sidebar__inputvalue").addEventListener("input" , e => {
    onUpdateCallback({Price : Number(e.target.value)})
  })

  document.querySelectorAll(".sidebar__cat-btn").forEach(btn => {
    btn.addEventListener("click" , () => {
      document.querySelectorAll(".sidebar__cat-btn").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      onUpdateCallback({category : btn.dataset.cat});
    })
  })
}


