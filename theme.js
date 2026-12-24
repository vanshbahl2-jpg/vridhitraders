// Product photos: images/<product-name>.jpg, for example images/wash-basin.jpg
(function(){
  const list=document.getElementById("list");
  function addPhotos(){
    list.querySelectorAll(".item").forEach(card=>{
      if(card.querySelector(".pphoto"))return;
      const name=card.querySelector("h3").textContent;
      const box=document.createElement("div");
      box.className="pphoto";
      box.textContent=name.charAt(0);
      const img=new Image();
      img.alt=name;
      img.onload=()=>box.replaceChildren(img);
      img.src="images/"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".jpg";
      card.prepend(box);
    });
  }
  new MutationObserver(addPhotos).observe(list,{childList:true});
  addPhotos();
  const call=document.createElement("a");
  call.id="callbar";call.className="btn";call.href="tel:+91"+SHOP.phones[0];call.textContent="Call shop";
  document.body.appendChild(call);
})();

// Vridhi Traders logo and welcome message
(function(){
  const logo='<svg viewBox="0 0 100 100" width="100%" height="100%" role="img" aria-label="Vridhi Traders logo"><circle cx="50" cy="50" r="47" fill="#141210" stroke="#e7c566" stroke-width="4"/><text x="50" y="63" text-anchor="middle" font-family="Georgia,serif" font-size="38" font-weight="700" fill="#e7c566">VT</text><path d="M50 10q9 12 0 17q-9-5 0-17z" fill="#e7c566"/></svg>';
  const mine=new Image();
  mine.onload=()=>document.querySelectorAll(".vt-small,.vt-big").forEach(el=>el.innerHTML='<img src="images/vtlogo.png" alt="Vridhi Traders logo" style="width:100%;height:100%;border-radius:50%">');
  setTimeout(()=>mine.src="images/vtlogo.png");
  const make=cls=>{const s=document.createElement("span");s.className=cls;s.innerHTML=logo;return s};
  document.querySelector("nav").prepend(make("vt-small"));
  document.querySelector("header").prepend(make("vt-big"));
  try{if(sessionStorage.getItem("vtWelcome"))return}catch(e){}
  const w=document.createElement("div");
  w.id="welcome";
  w.innerHTML='<div role="dialog" aria-label="Welcome">'+'<span class="vt-big">'+logo+'</span><h2>Welcome to Vridhi Traders</h2><p>Sanitaryware, hardware and pipe fittings in Modinagar.</p><button class="btn">Enter showroom</button></div>';
  document.body.appendChild(w);
  w.querySelector("button").onclick=()=>{w.remove();try{sessionStorage.setItem("vtWelcome","1")}catch(e){}};
})();
// Fade and rise as the visitor scrolls down
(function(){
  if(!window.IntersectionObserver||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const seen=new IntersectionObserver(list=>list.filter(e=>e.isIntersecting).forEach((e,i)=>{
    seen.unobserve(e.target);
    e.target.style.transitionDelay=Math.min(i,5)*90+"ms";
    e.target.classList.add("in");
    setTimeout(()=>{e.target.classList.remove("reveal","in");e.target.style.transitionDelay=""},1300);
  }),{rootMargin:"0px 0px -40px 0px"});
  document.querySelectorAll("section h2, section .item, section .brand, section .photo, .cats .btn").forEach(el=>{
    el.classList.add("reveal");seen.observe(el);
  });
})();