const root=document.documentElement;
const T={en:"Yaroslav: automation, bots and websites",ru:"Ярослав: автоматизация, боты и сайты",uk:"Ярослав: автоматизація, боти й сайти"};
function setLang(l,save){
  root.dataset.l=l;root.lang=l;document.title=T[l];
  document.querySelectorAll("[data-set]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.set===l));
  document.querySelectorAll("img[data-en]").forEach(i=>i.alt=i.dataset[l]);
  document.querySelectorAll("button[data-v]").forEach(b=>b.setAttribute("aria-label",b.dataset[l]));
  if(window.repaint)repaint();
  if(save)history.replaceState(0,"","?lang="+l+location.hash);
}
document.querySelectorAll("[data-set]").forEach(b=>b.onclick=()=>setLang(b.dataset.set,true));
const q=new URLSearchParams(location.search).get("lang");setLang(T[q]?q:root.lang);
document.querySelectorAll(".play").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".player video").forEach(v=>v.pause());
  const v=document.createElement("video"),k=b.dataset.v;
  v.src="video/"+k+".mp4";v.poster="img/v-"+k+".webp";v.controls=true;v.playsInline=true;
  v.setAttribute("aria-label",b.getAttribute("aria-label"));
  v.onplay=()=>document.querySelectorAll(".player video").forEach(o=>o!==v&&o.pause());
  b.parentNode.replaceChildren(v);v.focus();v.play().catch(()=>{});
});
