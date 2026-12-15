// APPROVED PLUMBERS: only names in this list show on the site.
// whatsapp: change to true after you confirm the number is on WhatsApp.
const PLUMBERS = [
  {name:"Kamal",    phone:"9639765096", whatsapp:false, area:"Within 5 to 10 km"},
  {name:"Virender", phone:"6396602805", whatsapp:false, area:"Within 5 to 10 km"},
  {name:"Dhruv",    phone:"9897902048", whatsapp:false, area:"Within 5 to 10 km"},
  {name:"Sagar",    phone:"9557097315", whatsapp:false, area:"Within 5 to 10 km"},
  {name:"Vinod",    phone:"7351563518", whatsapp:false, area:"Within 5 to 10 km"},
  // Paste newly approved plumbers above this line.
];
const APPROVAL_NUMBER = "918126960755";

(function(){
  const css=document.createElement("style");
  css.textContent=`#plumbers{padding:60px 5%;background:linear-gradient(160deg,#1d1a12,#0f0f10);border-top:3px solid #e7c566;border-bottom:3px solid #e7c566}
  #plumbers>h2{font-size:clamp(2.2rem,6vw,3.4rem)}
  #plumbers>p{font-size:1.15rem;max-width:42em}
  #plist{grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}
  .plumber{padding:26px;border:2px solid #e7c566}.plumber h3{font-size:1.8rem}
  .plumber .btn{font-size:1.15rem;padding:13px 22px}
  @media(max-width:600px){#plist{grid-template-columns:1fr!important}.plumber .btn{display:block;text-align:center;margin:0 0 10px}}
  .plumber{background:var(--card,#fff);border:1px solid var(--line,#ccd);border-radius:14px;padding:16px}
  .plumber h3{margin-bottom:4px}.plumber p{margin-bottom:10px}
  #pform{max-width:460px;margin-top:14px}#pform input,#pform select{display:block;width:100%;padding:10px;margin:8px 0;font:inherit;border:2px solid var(--blue);border-radius:8px;background:var(--bg);color:var(--ink)}
  #pform label.tick{display:flex;gap:8px;margin:10px 0}#pform label.tick input{width:auto;margin:6px 0}`;
  document.head.appendChild(css);

  const sec=document.createElement("section");
  sec.id="plumbers";
  sec.innerHTML=`<h2>Plumbers near you</h2>
  <p>Plumbers serve within 5 to 10 km. Charges depend on distance and work, so agree the amount with the plumber before booking.</p><br>
  <div class="grid" id="plist"></div><br>
  <button class="btn" id="paddbtn" type="button">Add your number</button>
  <form id="pform" hidden>
    <input name="pname" placeholder="Your name" required maxlength="40">
    <input name="phone" type="tel" placeholder="10-digit mobile number" required pattern="[6-9][0-9]{9}" maxlength="10">
    <select name="wa" aria-label="On WhatsApp?"><option value="yes">This number is on WhatsApp</option><option value="no">This number is not on WhatsApp</option></select>
    <input name="place" placeholder="Your village or area" required maxlength="60">
    <select name="range" aria-label="Service distance"><option>5</option><option>10</option></select>
    <input name="exp" placeholder="Years of experience" type="number" min="0" max="60" required>
    <label class="tick"><input type="checkbox" required> I agree to my name and number being shown publicly on this website.</label>
    <button class="btn">Send for approval on WhatsApp</button>
  </form>`;
  document.getElementById("designs").before(sec);
  const tile=document.createElement("a");tile.className="btn";tile.href="#plumbers";tile.style.setProperty("--c","#087f83");tile.textContent="Find a plumber";
  const cats=document.getElementById("cats");if(cats)cats.appendChild(tile);

  function render(list){
  document.getElementById("plist").textContent="";
  list.forEach(p=>{
    const d=document.createElement("div");
    d.className="plumber";
    const h=document.createElement("h3"); h.textContent=p.name;
    const a=document.createElement("p"); a.textContent=p.area;
    const c=document.createElement("a"); c.className="btn"; c.href="tel:+91"+p.phone; c.textContent="📞 "+p.phone;
    d.append(h,a,c);
    if(p.whatsapp){
      const w=document.createElement("a"); w.className="btn"; w.target="_blank"; w.rel="noopener";
      w.href="https://wa.me/91"+p.phone+"?text="+encodeURIComponent("Hello "+p.name+", I need a plumber. I found your number on the Vridhi Traders website.");
      w.textContent="💬 WhatsApp"; d.append(w);
    }
    document.getElementById("plist").appendChild(d);
  })}
  fetch("plumbers.json?v="+Date.now()).then(r=>r.ok?r.json():Promise.reject()).then(l=>render(Array.isArray(l)?l:PLUMBERS)).catch(()=>render(PLUMBERS));

  const link=document.createElement("a"); link.href="#plumbers"; link.textContent="Plumbers";
  document.querySelector("nav").querySelector("a[href='#shop']").after(link);
  const form=document.getElementById("pform");
  document.getElementById("paddbtn").onclick=()=>{form.hidden=!form.hidden};
  form.onsubmit=e=>{
    e.preventDefault();
    const f=form.elements, v=n=>f[n].value.trim();
    const line=`{name:${JSON.stringify(v("pname"))}, phone:${JSON.stringify(v("phone"))}, whatsapp:${v("wa")==="yes"}, area:${JSON.stringify(v("place")+", up to "+v("range")+" km")}},`;
    const msg=["New plumber request","Name: "+v("pname"),"Phone: "+v("phone"),"WhatsApp: "+v("wa"),"Area: "+v("place"),"Range: "+v("range")+" km","Experience: "+v("exp")+" years","","Line to add after approval:",line].join("\n");
    location.href="https://wa.me/"+APPROVAL_NUMBER+"?text="+encodeURIComponent(msg);
  };
})();
