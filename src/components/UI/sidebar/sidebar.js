import { InjectStyle } from "../../../utils/InjectStyle.js"

export function sidebar(){
    InjectStyle("/src/components/UI/sidebar/sidebar.css" , "sidebar_style")
    
    return`
<div class="sidebar">
  <div class="sidebar__title">Department</div>

  <ul class="sidebar__items">
    <li class="sidebar__item">Electronics &amp; Photo</li>
    <li class="sidebar__item sidebar__item--selected">
      Home Cinema, TV &amp; Video
    </li>
    <li class="sidebar__item">AV Receivers &amp; Amplifiers</li>
    <li class="sidebar__item">Projectors</li>
    <li class="sidebar__item">Blu-ray Players &amp; Recorders</li>
    <li class="sidebar__item">DVD Players &amp; Recorders</li>
    <li class="sidebar__item">TVs</li>
    <li class="sidebar__item">Home Cinema Systems</li>
    <li class="sidebar__item">Speakers</li>
    <li class="sidebar__item">Accessories</li>
  </ul>

  <div class="sidebar__title">Brands</div>

  <ul class="sidebar__items">
    <li class="sidebar__item">Apple</li>
    <li class="sidebar__item">Samsung</li>
    <li class="sidebar__item">Xiaomi</li>
    <li class="sidebar__item">Sony</li>
  </ul>
</div>
    `
}