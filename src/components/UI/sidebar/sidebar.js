import { InjectStyle } from "../../../utils/InjectStyle.js"

export function sidebar(){
    InjectStyle("/src/components/UI/sidebar/sidebar.css" , "sidebar_style")
    
    return`
<div class="sidebar">
  <div class="sidebar__title">Category</div>

  <ul class="sidebar__items">
    <li class="sidebar__item">Electronics</li>
  </ul>

  <div class="sidebar__title">Price</div>

  <div class="sidebar__price">
    <label class="sidebar__label">
      Min
      <input class="sidebar__input" type="number" placeholder="0">
    </label>

    <label class="sidebar__label">
      Max
      <input class="sidebar__input" type="number" placeholder="1000">
    </label>
  </div>

  <div class="sidebar__title">Availability</div>

  <label class="sidebar__filter">
    <input type="checkbox">
    <span>In-stock products</span>
  </label>

  <div class="sidebar__title">Rating</div>

  <label class="sidebar__filter">
    <input type="checkbox">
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