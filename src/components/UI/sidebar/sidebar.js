import { InjectStyle } from "../../../utils/InjectStyle.js"

export function sidebar(state){
    InjectStyle("/src/components/UI/sidebar/sidebar.css" , "sidebar_style")
    
    return`
<div class="sidebar">
  <div class="sidebar__title">Category
  </div>

  <ul class="sidebar__items">
    
  </ul>

  <div class="sidebar__title">Price
    <input class="sidebar__inputvalue" type="number" value="${state.Price}">
  </div>



  <div class="sidebar__title">Availability</div>

  <label class="sidebar__filter">
    <input type="checkbox">
    <span>In-stock products</span>
  </label>

  <div class="sidebar__title">Rating</div>

  <label class="sidebar__filter">
    <input type="checkbox" data-filter="inStock">
    <span>Rating above</span>
  </label>

  <input
    class="sidebar__input sidebar__input--rating"
    type="number"
    min="0"
    max="5"
    placeholder="5"
  >
</div>
    `
}

export function useSidebarEffects(onUpdateCallback){

  document.querySelector(".sidebar__inputvalue").addEventListener("chang" , e => {

    
      onUpdateCallback({Price : e.target.value})


  })

}