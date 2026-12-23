
// ===== EDIT YOUR BUSINESS DETAILS HERE =====
const CONFIG = {
  businessName: "BuildRight Engineering",
  phone: "+234 800 000 0000",
  whatsapp: "2348000000000",
  email: "hello@example.com",
  address: "12 Example Street, Your City",
  hours: "Mon–Sat: 9am–7pm · Sun: 12pm–5pm",
};
// ===========================================
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$("[data-config]").forEach(el=>{const k=el.dataset.config;if(CONFIG[k])el.textContent=CONFIG[k];});
$$("[data-wa]").forEach(a=>a.href="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent("Hello "+CONFIG.businessName+", I found your website and I'd like to enquire."));
$$("[data-tel]").forEach(a=>a.href="tel:"+CONFIG.phone.replace(/[^+\d]/g,""));
$$("[data-mail]").forEach(a=>a.href="mailto:"+CONFIG.email);
const menuBtn=$(".menu-btn"),links=$(".links");
if(menuBtn)menuBtn.addEventListener("click",()=>links.classList.toggle("open"));
links&&links.addEventListener("click",()=>links.classList.remove("open"));
// header + progress
const header=$("header"),prog=$("#progress");
addEventListener("scroll",()=>{const y=scrollY;header.classList.toggle("scrolled",y>24);
 const h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(h>0?y/h*100:0)+"%";},{passive:true});
function toast(msg){const t=$(".toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200);}
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.14});
$$(".reveal,.reveal-l,.reveal-r").forEach(el=>io.observe(el));
// animated counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const el=e.target,target=parseFloat(el.dataset.count),suffix=el.dataset.suffix||"",dec=el.dataset.dec?1:0,t0=performance.now();
 (function tick(t){const p=Math.min((t-t0)/1500,1),ease=1-Math.pow(1-p,3);
  el.textContent=(target*ease).toFixed(dec)+suffix;if(p<1)requestAnimationFrame(tick);})(t0);}),{threshold:.5});
$$("[data-count]").forEach(el=>cio.observe(el));
// 3D tilt
if(matchMedia("(hover:hover)").matches){$$("[data-tilt]").forEach(el=>{
 el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect(),
  x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  el.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`;});
 el.addEventListener("mouseleave",()=>el.style.transform="");});}
// hero parallax
const heroImg=$("[data-parallax]");
if(heroImg&&matchMedia("(hover:hover)").matches){$(".hero").addEventListener("mousemove",e=>{
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 heroImg.style.translate=`${x*-16}px ${y*-12}px`;});}
// search + filter
const search=$("#search"),cards=$$(".service-card");let activeCat="All";
function applyFilter(){const q=(search?search.value:"").toLowerCase();let shown=0;
 cards.forEach(c=>{const ok=(activeCat==="All"||c.dataset.cat===activeCat)&&c.textContent.toLowerCase().includes(q);
  c.classList.toggle("hidden",!ok);if(ok){shown++;c.classList.add("in");}});
 const empty=$("#empty");if(empty)empty.classList.toggle("hidden",shown>0);}
if(search)search.addEventListener("input",applyFilter);
$$(".chip").forEach(ch=>ch.addEventListener("click",()=>{$$(".chip").forEach(c=>c.classList.remove("active"));
 ch.classList.add("active");activeCat=ch.dataset.cat;applyFilter();}));
// enquiry list
const enquiry=new Set(),countEl=$("#enquiry-count"),msgEl=$("#message");
$$("[data-add]").forEach(btn=>btn.addEventListener("click",()=>{const name=btn.dataset.add;
 if(enquiry.has(name)){enquiry.delete(name);btn.innerHTML="Add to enquiry";}
 else{enquiry.add(name);btn.innerHTML="✓ Added";}
 if(countEl)countEl.textContent=enquiry.size;
 if(msgEl)msgEl.value=enquiry.size?("I'm interested in: "+[...enquiry].join(", ")+"."):"";
 toast(enquiry.size?enquiry.size+" item(s) in your enquiry":"Enquiry cleared");}));
// reviews slider
const slides=$(".slides"),dots=$$(".dots button");let cur=0,timer;
function go(i){if(!slides)return;cur=(i+dots.length)%dots.length;
 slides.style.transform=`translateX(-${cur*100}%)`;
 dots.forEach((d,j)=>d.classList.toggle("active",j===cur));}
function auto(){timer=setInterval(()=>go(cur+1),5200);}
if(slides&&dots.length){dots.forEach((d,i)=>d.addEventListener("click",()=>{clearInterval(timer);go(i);auto();}));auto();
 let sx=0;slides.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});
 slides.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx;
  if(Math.abs(dx)>44){clearInterval(timer);go(cur+(dx<0?1:-1));auto();}},{passive:true});}
// form -> WhatsApp
const form=$("#enquiry-form");
if(form)form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);
 const lines=["Hello "+CONFIG.businessName+",","Name: "+d.get("name"),"Phone: "+d.get("phone"),
  "Interested in: "+d.get("service"),"Preferred date: "+(d.get("date")||"Flexible"),"",d.get("message")||""];
 open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(lines.join("\n")),"_blank");
 toast("Opening WhatsApp with your enquiry…");});
$("#year").textContent=new Date().getFullYear();
