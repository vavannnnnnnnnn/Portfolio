// Картинки підхоплюються самі: images/logos/01.jpg, images/logos/02.jpg ... без пропусків у нумерації
(async()=>{
// картинки з білим фоном отримують тонку сіру рамку
const WHITE=['images/design/01.jpg', 'images/design/05.jpg', 'images/design/07.jpg', 'images/design/09.jpg', 'images/logos/06.jpg', 'images/logos/07.jpg', 'images/logos/08.jpg', 'images/packs/04.jpg', 'images/packs/05.jpg', 'images/packs/06.jpg', 'images/packs/07.jpg', 'images/packs/08.jpg', 'images/packs/11.jpg', 'images/packs/13.jpg', 'images/packs/14.jpg', 'images/packs/15.jpg', 'images/packs/16.jpg', 'images/packs/17.jpg', 'images/packs/19.jpg', 'images/packs/20.jpg', 'images/packs/21.jpg', 'images/packs/22.jpg', 'images/packs/23.jpg', 'images/ux-ui/01.jpg', 'images/ux-ui/02.jpg', 'images/ux-ui/03.jpg'];
const g=document.querySelector(".gal"),box=document.getElementById("box"),big=box.querySelector("img"),list=[];let cur=0;
const load=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const show=i=>{cur=(i+list.length)%list.length;big.src=list[cur]};
const add=(img)=>{const b=document.createElement("button"),n=list.push(img.src)-1;img.alt=g.dataset.key+" "+(n+1);b.append(img);if(WHITE.some(w=>decodeURI(img.src).endsWith(w)))b.classList.add('white');b.onclick=()=>{show(n);box.showModal()};g.append(b);place(b,img,n);window.reveal(b)};
// композиція: [зліва %, ширина %, накладання на картинку вище]
const WIDE=[[4,42,0],[57,38,0],[45,23,.14],[65,29,.13],[2,28,.12],[22,41,.14],[59,37,.10],[8,33,-.03],[36,27,.13],[60,34,.12]];
const NARROW=[[4,66,0],[36,60,.08],[7,54,.07],[42,54,.10],[12,76,.05]];
const placed=[];
function place(b,img,n){
 const W=g.clientWidth,small=W<700,P=small?NARROW:WIDE,[x,w0,ov]=P[n%P.length],ar=img.naturalWidth/img.naturalHeight;
 const w=Math.min(w0*Math.max(.68,Math.min(1.12,Math.sqrt(ar/1.4))),100-x-1),left=x/100*W,width=w/100*W,h=width/ar;
 let top=0;
 for(const q of placed)if(left<q.left+q.width&&q.left<left+width)top=Math.max(top,q.top+q.h-ov*Math.min(h,q.h));
 if(placed.length)top=Math.max(top,placed[placed.length-1].top+(small?20:0));
 placed.push({b,img,left,width,h,top});
 Object.assign(b.style,{left:x+"%",width:w+"%",top:top+"px"});
 g.style.height=Math.max(...placed.map(q=>q.top+q.h))+"px";
}
let lastW=g.clientWidth;
addEventListener("resize",()=>{if(g.clientWidth===lastW)return;lastW=g.clientWidth;const old=placed.splice(0);old.forEach((q,n)=>place(q.b,q.img,n))});
box.querySelector(".prev").onclick=()=>show(cur-1);box.querySelector(".next").onclick=()=>show(cur+1);box.querySelector(".close").onclick=()=>box.close();
box.onclick=e=>{if(e.target===box||e.target===big)box.close()};
box.onkeydown=e=>{if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)};
let x=null;box.ontouchstart=e=>x=e.touches[0].clientX;box.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(cur+(d<0?1:-1))};
for(let n=1;n<=200;n++){let img=null;for(const num of new Set([String(n).padStart(2,"0"),String(n)])){for(const x of ["jpg","jpeg","png","webp","gif","JPG","JPEG","PNG"]){img=await load("images/"+g.dataset.key+"/"+num+"."+x);if(img)break}if(img)break}if(!img)break;add(img)}
// тимчасові сірі блоки, доки немає ваших картинок
if(!list.length){const s=[[3,2],[3,2],[4,5],[2,3],[4,3],[16,9],[3,4],[1,1],[3,2],[4,5]];for(const [i,[w,h]] of s.entries()){const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w*400}" height="${h*400}"><rect width="100%" height="100%" fill="#${["ddd","e8e8e8","d2d2d2"][i%3]}"/><text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="90" fill="#777">${i+1}</text></svg>`;add(await load("data:image/svg+xml,"+encodeURIComponent(svg)))}}
})();
