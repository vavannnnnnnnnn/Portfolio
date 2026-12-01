const up=document.createElement("button");up.className="up";up.textContent="↑";up.setAttribute("aria-label","Back to top");document.body.append(up);
up.onclick=()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
addEventListener("scroll",()=>up.classList.toggle("show",scrollY>300),{passive:true});

// плавна поява під час прокручування
(()=>{const calm=matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window);
const io=calm?null:new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});
window.reveal=el=>{if(calm)return;el.classList.add("fade");io.observe(el)};
document.querySelectorAll(".v,.photo,.bio,.about>a").forEach(window.reveal);})();
