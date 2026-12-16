export function InjectStyle(href,id) {
if(document.getElementById(id)) return

let link = document.createElement('link');
link.id = id;
link.rel = 'stylesheet';
link.href = href;
document.head.appendChild(link);
console.log("style injected");



}