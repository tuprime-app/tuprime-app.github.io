/* TP-WEB-01 FINAL (A, claro por defecto + oscuro) · contenido (español; las otras lenguas reutilizan la ficha aprobada).
   Textos: ficha v3 (LANZAMIENTO-02 §1.2–1.4) y LANZAMIENTO-13 (precios, FREE/PRO, lo que no sale).
   Sin recursos externos: fuentes del sistema, SVG en línea, sin cookies ni analítica. */
const SV=(p,sz=24,c='currentColor',w=1.9)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICO={plan:'<path d="M10 3.5l1.6 4.4 4.4 1.6-4.4 1.6L10 15.5l-1.6-4.4L4 9.5l4.4-1.6z"/><path d="M17.5 13.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/><path d="M18 3v3M16.5 4.5h3"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',habit:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',task:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',focus:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',book:'<path d="M2 5c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1v14c-3-1.5-6-1.5-10 1-4-2.5-7-2.5-10-1z"/><path d="M12 6v14"/>',gym:'<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',note:'<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',chart:'<path d="M4 19h16M6 15l4-4 3 3 5-6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',sync:'<path d="M20 12a8 8 0 0 1-14 5M4 12a8 8 0 0 1 14-5"/><path d="M18 3v4h-4M6 21v-4h4"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',down:'<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>',check:'<path d="M5 12l5 5 9-10"/>',iphone:'<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M11 18h2"/>',ipad:'<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M11 18h2"/>',mac:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M2 20h20M9 16l-1 4M15 16l1 4"/>',watch:'<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4"/>',plus:'<path d="M12 5v14M5 12h14"/>',chev:'<path d="M6 9l6 6 6-6"/>',widget:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'};
const ic=(n,sz,c,w)=>SV(ICO[n],sz,c,w);

/* Idiomas y rutas (no se traducen) */
// Lista de espera (CEO, 28-12): los botones principales llevan a /beta en el idioma de la página.
const BETA=W.lang==='es'?'/beta/':'/'+W.lang+'/beta/';
const LANGS=[['es','Español','/'],['en','English','/en/'],['de','Deutsch','/de/'],['fr','Français','/fr/'],['pt-BR','Português (Brasil)','/pt-BR/']];
const PFX=W.lang==='es'?'/':`/${W.lang}/`;
const NAVID=['funciones','dispositivos','precios','privacidad','preguntas'];
const LEGAL=['privacidad','condiciones','soporte'];

/* Capturas: se buscan en ../capturas-60/<nombre>-<tema>.png. Si no están, hueco marcado. */
const SHOTS=`/img/capturas/${W.lang}/`;  /* cada idioma tiene su carpeta completa (lo que falta, en español) */
/* Una captura por tema: la clara se ve en tema claro y la oscura en oscuro (iPhone). iPad, Mac y Watch: solo oscura.
   _t='fijo-claro' (sección Dispositivos, CEO 27-12): siempre la clara, también con la web en oscuro; el reloj, siempre oscuro
   (watchOS no tiene tema claro). Si la clara aún no existe, se usa la oscura y, si tampoco, el hueco marcado. */
function shot(name,_t,cls='scr',ratio,alt){if(_t==='fijo-claro')return shotFijo(name,cls,ratio,alt);const both=name.startsWith('iphone');const lab=alt||'TUprime';const r=ratio||(both?'1320/2868':'auto');
 const im=(th,c)=>`<img class="${c}" src="${SHOTS}${name}-${th}.png" alt="${lab}" loading="lazy" onerror="this.closest('figure').classList.add('miss');this.remove()">`;
 return `<figure class="${cls}" style="aspect-ratio:${r}">${both?im('claro','t-cl')+im('oscuro','t-os'):im('oscuro','')}<div class="ph-miss"><b>${W.ui.pendiente}</b><span>${name}</span></div></figure>`}
function shotFijo(name,cls,ratio,alt){const th=name.startsWith('watch')?'oscuro':'claro';const lab=alt||'TUprime';
 const alt2=th==='claro'?`this.onerror=function(){this.closest('figure').classList.add('miss');this.remove()};this.src='${SHOTS}${name}-oscuro.png'`:`this.closest('figure').classList.add('miss');this.remove()`;
 return `<figure class="${cls}" style="aspect-ratio:${ratio||'auto'}"><img src="${SHOTS}${name}-${th}.png" alt="${lab}" loading="lazy" onerror="${alt2}"><div class="ph-miss"><b>${W.ui.pendiente}</b><span>${name}</span></div></figure>`}
const RATIO={iphone:'1320/2868',ipad:'2752/2064',mac:'2880/1800',watch:'416/496'};

/* Marca: icono + «TUprime» como en la bienvenida (TU en negrita cursiva, prime cursiva) */
const brand=(sz=34)=>`<a class="brand" href="#top" aria-label="${W.ui.inicio}"><img src="/img/icono-256.png" width="${sz}" height="${sz}" alt=""><span class="wm"><b>TU</b>prime</span></a>`;
const head=(extra='')=>`<header class="hdr"><div class="in">${brand()}<nav class="mainnav" aria-label="${W.ui.secciones}">${W.nav.map((t,i)=>`<a href="#${NAVID[i]}">${t}</a>`).join('')}</nav><div class="hr"><button class="thm" type="button" onclick="tpTema()" aria-label="${W.ui.aOscuro}" title="${W.ui.tema}"><span class="moon">${SV('<path d=\"M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11z\"/>',18)}</span><span class="sun">${SV('<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>',18)}</span></button><details class="lang"><summary aria-label="${W.ui.idioma}">${W.lang.split('-')[0].toUpperCase()} ${ic('chev',14)}</summary><div>${LANGS.map(([c,n,u])=>`<a href="${u}" hreflang="${c}" lang="${c}" ${c==W.lang?'aria-current="true"':''}>${n}</a>`).join('')}</div></details><a class="soon" href="${BETA}">${W.cta}</a>${extra}</div></div></header>`;
const foot=()=>`<footer class="ftr"><div class="in"><div>${brand(28)}<p class="mot">${W.motto}</p></div><nav aria-label="${W.ui.legal}">${W.legal.map((t,i)=>`<a href="${PFX}${LEGAL[i]}/">${t}</a>`).join('')}<a href="mailto:${W.mail}">${W.mail}</a></nav><nav aria-label="${W.ui.idioma}" class="fl">${LANGS.map(([c,n,u])=>`<a href="${u}" hreflang="${c}" lang="${c}" ${c==W.lang?'aria-current="true"':''}>${n}</a>`).join('')}</nav><p class="cp">${W.ui.pie}</p></div></footer>`;
const faq=()=>W.faq.map(([q,a],i)=>`<details class="qa" ${i==0?'open':''}><summary>${q}${ic('plus',18)}</summary><p>${a}</p></details>`).join('');
const priceCards=()=>`<div class="plans"><div class="plan free"><h3>FREE</h3><p class="pp">${W.plans.free}</p><ul>${W.free.map(x=>`<li>${ic('check',16)}${x}</li>`).join('')}</ul></div><div class="plan pro"><h3>PRO</h3><p class="pp">${W.plans.pro}</p><ul>${W.pro.map(x=>`<li>${ic('check',16)}${x}</li>`).join('')}</ul></div></div><div class="prices">${W.prices.map(([n,p,u,s],i)=>`<div class="price ${i==1?'best':''}"><span class="pn">PRO · ${n}</span><span class="pv">${p}<small>${u}</small></span>${s?`<span class="ps">${s}</span>`:''}</div>`).join('')}</div><ul class="notes">${W.priceNotes.map(n=>`<li>${n}</li>`).join('')}</ul>`;
/* Arco de la bienvenida (loader turquesa) */
let _arcN=0;
const arc=(sz=220)=>{const id='ag'+(++_arcN);return `<svg class="arc" width="${sz}" height="${sz}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#13D8D1"/><stop offset="1" stop-color="#078BCE"/></linearGradient></defs><circle class="arct" cx="50" cy="50" r="44" fill="none" stroke-width="3"/><g class="arcg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#${id}) #13D8D1" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="190 400" transform="rotate(-110 50 50)"/></g><circle class="arcd" cx="50" cy="94" r="2.6"/></svg>`};

/* Tema: claro por defecto. Solo se guarda si la persona lo cambia (localStorage «tp-tema»; nada de cookies). */
function tpTema(){const h=document.documentElement;const n=h.dataset.theme==='oscuro'?'claro':'oscuro';h.dataset.theme=n;try{localStorage.setItem('tp-tema',n)}catch(e){}tpTemaLabel()}
function tpTemaLabel(){const b=document.querySelector('.thm');if(b){const o=document.documentElement.dataset.theme==='oscuro';b.setAttribute('aria-label',o?W.ui.aClaro:W.ui.aOscuro);b.setAttribute('aria-pressed',String(o))}}
/* ── Carrusel de «Dispositivos» (CEO vía Auditoría y DISEÑO, 28-12) ───────────────────────────────────────────────
   Un aparato a la vez, ENTERO (contain, nunca cover), a su proporción real; misma altura en los 4 pasos.
   Pestañas (≥821 px) o puntos (móvil), flechas ‹ › con etiqueta, teclado ← →, deslizamiento con scroll-snap y aria-live.
   Sin avance automático y sin librerías. Sin JS de carrusel (clase car-on), las cuatro se ven una debajo de otra.
   Pantallas según el tema (-claro / -oscuro); el reloj, siempre la oscura, sobre su baldosa oscura. */
const CAR_DIM={iphone:[1320,2868],ipad:[2752,2064],mac:[2880,1800],watch:[416,496]};
function carShot(i,s,a,k){const [w,h]=CAR_DIM[i];const lz=' loading="lazy"';const lab=a||'TUprime';
 const img=(t,cls)=>`<img class="${cls}" src="${SHOTS}${s}-${t}.png" width="${w/2}" height="${h/2}" alt="${lab}"${lz} decoding="async">`;
 return `<figure class="car-scr car-${i}">${i==='watch'?img('oscuro',''):img('claro','t-cl')+img('oscuro','t-os')}</figure>`}
function carMarkup(){const D=W.devices;const n=D.length;
 const arr=(d,lab,k)=>`<button class="car-arr car-${d}" type="button" aria-label="${lab}" aria-controls="carvp" onclick="carIr(carCur${k})">${SV(d==='prev'?'<path d="M15 18l-6-6 6-6"/>':'<path d="M9 6l6 6-6 6"/>',22)}</button>`;
 return `<div class="car" id="car" role="region" aria-roledescription="${W.ui.carrusel}" aria-label="${W.sec.dispositivos[1]}">
 <div class="car-tabs" role="tablist" aria-label="${W.sec.dispositivos[0]}">${D.map(([i,t],k)=>`<button class="car-tab" role="tab" type="button" id="car-t${k}" aria-controls="car-s${k}" aria-selected="${k?'false':'true'}" tabindex="${k?-1:0}" onclick="carIr(${k})">${ic(i,18)}<span>${t}</span></button>`).join('')}</div>
 <div class="car-row">${arr('prev',W.ui.carAnt,'-1')}
  <div class="car-vp" id="carvp" tabindex="0" aria-label="${W.sec.dispositivos[1]}">${D.map(([i,t,d,s,a],k)=>`<div class="car-s" id="car-s${k}" role="tabpanel" aria-roledescription="${W.ui.diapositiva}" aria-label="${t} (${k+1} ${W.ui.carDe} ${n})" aria-labelledby="car-t${k}"><div class="car-txt"><h3>${ic(i,22)}${t}</h3><p>${d}</p></div><div class="car-stage">${carShot(i,s,a,k)}</div></div>`).join('')}</div>
  ${arr('next',W.ui.carSig,'+1')}</div>
 <div class="car-dots">${arr('prev',W.ui.carAnt,'-1')}<div class="car-dl">${D.map(([i,t],k)=>`<button class="car-dot" type="button" aria-label="${t}" aria-current="${k?'false':'true'}" onclick="carIr(${k})"></button>`).join('')}</div>${arr('next',W.ui.carSig,'+1')}</div>
 <p class="sr" id="carlive" aria-live="polite"></p></div>`}
let carCur=0;
function carMarca(k,anuncia){const D=W.devices;carCur=k;
 document.querySelectorAll('.car-tab').forEach((b,j)=>{b.setAttribute('aria-selected',j===k);b.tabIndex=j===k?0:-1});
 document.querySelectorAll('.car-dot').forEach((b,j)=>b.setAttribute('aria-current',j===k));
 document.querySelectorAll('.car-prev').forEach(b=>b.disabled=k===0);
 document.querySelectorAll('.car-next').forEach(b=>b.disabled=k===D.length-1);
 document.querySelectorAll('.car-s').forEach((s,j)=>s.setAttribute('aria-hidden',j!==k));
 if(anuncia)document.getElementById('carlive').textContent=`${D[k][1]} · ${k+1} ${W.ui.carDe} ${D.length}`}
function carIr(k){const vp=document.getElementById('carvp');if(!vp)return;k=Math.max(0,Math.min(W.devices.length-1,k));
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;vp.scrollTo({left:k*vp.clientWidth,behavior:rm?'auto':'smooth'});carMarca(k,true)}
function carInit(){const c=document.getElementById('car'),vp=document.getElementById('carvp');if(!c||!vp)return;c.classList.add('car-on');
 let t;vp.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{const k=Math.round(vp.scrollLeft/vp.clientWidth);if(k!==carCur)carMarca(k,true)},90)},{passive:true});
 const tecla=e=>{if(e.key==='ArrowRight'){e.preventDefault();carIr(carCur+1);if(e.currentTarget.classList.contains('car-tabs'))document.getElementById('car-t'+carCur).focus()}
  else if(e.key==='ArrowLeft'){e.preventDefault();carIr(carCur-1);if(e.currentTarget.classList.contains('car-tabs'))document.getElementById('car-t'+carCur).focus()}};
 vp.addEventListener('keydown',tecla);c.querySelector('.car-tabs').addEventListener('keydown',tecla);
 addEventListener('resize',()=>{vp.scrollLeft=carCur*vp.clientWidth});carMarca(0,false);
 // Carga diferida, pero de las 4 a la vez cuando la sección se acerca: al pasar de aparato no hay pantallas en blanco.
 const todas=()=>c.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){todas();io.disconnect()}},{rootMargin:'600px 0px'});io.observe(c)}else todas()}
