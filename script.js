gsap.registerPlugin(ScrollTrigger);

/* ──── DATA ──── */
const DESTINATIONS = {
  iceland:{tag:'🇮🇸 Islândia — Europa do Norte',title:'TERRA DE FOGO<br>&amp; GELO',heroBg:'https://images.unsplash.com/photo-1531168556467-80aace0d0144?w=1800&q=85',images:['https://images.unsplash.com/photo-1531168556467-80aace0d0144?w=800&q=80','https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80','https://images.unsplash.com/photo-1504233529578-6d46baba6d34?w=400&q=80'],infoTitle:'ISLÂNDIA: A TERRA QUE RESPIRA',desc:'A Islândia é o único lugar onde você pode mergulhar entre duas placas tectônicas pela manhã, caminhar sobre um glaciar ao meio-dia e assistir uma aurora boreal à noite.',desc2:'Com 130 vulcões ativos, mais de 10.000 cascatas e o maior glaciar da Europa, o país parece ter saído de um livro de ficção científica — mas é muito real.',meta:[{label:'Melhor época',value:'Set–Mar',sub:'Aurora Boreal'},{label:'Temperatura',value:'-2° a 12°C',sub:'Verão 8–14°C'},{label:'Idioma',value:'Islandês',sub:'Inglês universal'}],highlights:[{icon:'🌌',h:'Aurora Boreal',p:'O céu verde que dança. Visível de Set a Mar em noites claras.'},{icon:'❄️',h:'Glaciares',p:'Jökulsárlón — icebergs azuis à deriva num lago negro.'},{icon:'♨️',h:'Lagoas Geotermais',p:'Blue Lagoon e Landmannalaugar a 40°C.'},{icon:'🌋',h:'Vulcões Ativos',p:'Fagradalsfjall — testemunhe a Terra em criação.'}]},
  kyoto:{tag:'🇯🇵 Quioto — Japão',title:'SILÊNCIO<br>SAGRADO',heroBg:'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1800&q=85',images:['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80','https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&q=80','https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&q=80'],infoTitle:'QUIOTO: ONDE O TEMPO PAROU',desc:'Quioto foi capital do Japão por mais de mil anos e carrega esse peso com elegância raramente encontrada. Com mais de 1.600 templos budistas e 400 santuários xintoístas, cada beco esconde séculos.',desc2:'Da geisha que passa em silêncio pelo Gion ao bambu que murmura em Arashiyama, Quioto é uma experiência sensorial total. A melhor época é a primavera, quando cerejeiras cobrem os caminhos de pétalas rosas.',meta:[{label:'Melhor época',value:'Mar–Mai',sub:'Sakura'},{label:'Temperatura',value:'10° a 22°C',sub:'Inverno 2–10°C'},{label:'Idioma',value:'Japonês',sub:'Inglês limitado'}],highlights:[{icon:'⛩️',h:'Fushimi Inari',p:'Milhares de portões torii vermelhos em fila infinita.'},{icon:'🎋',h:'Arashiyama',p:'Floresta de bambu — silêncio perfeito.'},{icon:'🍵',h:'Cerimônia do Chá',p:'45 minutos que mudam sua percepção do tempo.'},{icon:'🌸',h:'Sakura',p:'Maruyama coberto de pétalas em março-abril.'}]},
  atacama:{tag:'🇨🇱 Atacama — Chile',title:'ALÉM DO<br>HORIZONTE',heroBg:'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1800&q=85',images:['https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80','https://images.unsplash.com/photo-1548625149-720aea77a6df?w=400&q=80','https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&q=80'],infoTitle:'ATACAMA: O SILÊNCIO MAIS PROFUNDO',desc:'O Atacama é o lugar mais árido do mundo fora da Antártica — em algumas regiões não chove há séculos. Essa aridez extrema cria uma beleza sobrenatural: salares infinitos e lagoas cor-de-rosa com flamingos.',desc2:'A altitude média de 2.400m torna os céus do Atacama os mais limpos do planeta — motivo pelo qual os maiores telescópios do mundo foram instalados aqui. À noite, a Via Láctea parece que você pode tocá-la.',meta:[{label:'Melhor época',value:'Mai–Set',sub:'Inverno mais limpo'},{label:'Altitude',value:'2.400m',sub:'Até 4.500m nas tours'},{label:'Temperatura',value:'0° a 25°C',sub:'Noites frias'}],highlights:[{icon:'🌌',h:'Astroturismo',p:'Os céus mais limpos do mundo. Observatórios abertos ao público.'},{icon:'🦩',h:'Flamingos no Salar',p:'Laguna Chaxa — flamingos cor de rosa no espelho de sal.'},{icon:'🌋',h:'Geysers del Tatio',p:'Maior campo do hemisfério sul ao amanhecer.'},{icon:'🏜️',h:'Valle de la Luna',p:'Paisagem marciana. Melhor ao pôr do sol.'}]},
  swiss:{tag:'🇨🇭 Suíça — Europa Central',title:'PARAÍSO<br>ALPINO',heroBg:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=85',images:['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80','https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=400&q=80','https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&q=80'],infoTitle:'SUÍÇA: O ÉDEN DOS ALPES',desc:'As vilas suíças são como postais que ganharam vida: chalés de madeira, geranios nas janelas e o Matterhorn ao fundo. Grindelwald, Zermatt, Lauterbrunnen são lugares que o tempo esqueceu de envelhecer.',desc2:'No verão, os Alpes se tornam paraíso de trilhas com flores silvestres. No inverno, as mesmas montanhas viram pistas de esqui de classe mundial — mas os lugarejos continuam igualmente mágicos.',meta:[{label:'Melhor época',value:'Jun–Set',sub:'Trilhas abertas'},{label:'Temperatura',value:'5° a 22°C',sub:'Inverno -5° a 5°C'},{label:'Moeda',value:'Franco CHF',sub:'Caro, mas vale'}],highlights:[{icon:'⛰️',h:'Matterhorn',p:'O pico mais fotografado dos Alpes. Zermatt é car-free.'},{icon:'🚞',h:'Bernina Express',p:'Uma das mais belas viagens de trem do mundo.'},{icon:'🏔️',h:'Jungfraujoch',p:'Ferrovia até 3.454m — o topo da Europa.'},{icon:'🌊',h:'Lagos Turquesa',p:'Lago Brienz — a cor da água não existe em outro lugar.'}]},
  patagonia:{tag:'🇦🇷🇨🇱 Patagônia — Sul da América',title:'O FIM DO<br>MUNDO',heroBg:'https://images.unsplash.com/photo-1580137189272-c9379f8864fd?w=1800&q=85',images:['https://images.unsplash.com/photo-1580137189272-c9379f8864fd?w=800&q=80','https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=400&q=80','https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80'],infoTitle:'PATAGÔNIA: PLANETA SELVAGEM',desc:'A Patagônia não é um destino turístico — é uma provação de beleza. Torres de granito rosado, glaciares que estalam como trovões, condores que planam sobre o vácuo e um vento que empurra horizontalmente.',desc2:'Torres del Paine, El Calafate com o Perito Moreno e Ushuaia formam o triângulo sagrado da Patagônia. O W Trek é a caminhada mais épica da América do Sul.',meta:[{label:'Melhor época',value:'Nov–Mar',sub:'Verão austral'},{label:'Temperatura',value:'5° a 18°C',sub:'Vento imprevisível'},{label:'Nível',value:'Avançado',sub:'Trekking exigente'}],highlights:[{icon:'🗼',h:'Torres del Paine',p:'As torres de granito cor-de-rosa — símbolo da América selvagem.'},{icon:'🧊',h:'Perito Moreno',p:'Um dos poucos glaciares em crescimento. O barulho é ensurdecedor.'},{icon:'🦅',h:'Condores',p:'3m de envergadura planam nas thermals patagônicas.'},{icon:'🌊',h:'Canal de Beagle',p:'Pinguins e lobos marinhos no canal mais austral do mundo.'}]}
};

let currentDestContext = '';

/* ──── NAVIGATION ──── */
function navigate(page) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  const destKeys=['dest-iceland','dest-kyoto','dest-atacama','dest-swiss','dest-patagonia'];
  if(destKeys.includes(page)){
    loadDestDetail(page.replace('dest-',''));
    document.getElementById('page-dest-detail').classList.add('active');
  } else {
    const el=document.getElementById('page-'+page);
    if(el) el.classList.add('active');
    if(page==='home') initHomeAnimations();
    currentDestContext='';
  }
  const nl=document.querySelector(`.nav-links a[data-page="${page}"]`);
  if(nl) nl.classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
  document.getElementById('navLinks').classList.remove('open');
}

function loadDestDetail(key){
  const d=DESTINATIONS[key];
  if(!d) return;
  currentDestContext=d.infoTitle;
  document.getElementById('ddHeroBg').style.backgroundImage=`url('${d.heroBg}')`;
  document.getElementById('ddTag').textContent=d.tag;
  document.getElementById('ddTitle').innerHTML=d.title;
  document.getElementById('ddGallery').innerHTML=`<div class="gallery-main"><img src="${d.images[0]}" alt="" loading="lazy"/></div><div class="gallery-sub"><img src="${d.images[1]||d.images[0]}" alt="" loading="lazy"/></div><div class="gallery-sub"><img src="${d.images[2]||d.images[0]}" alt="" loading="lazy"/></div>`;
  document.getElementById('ddInfoMeta').innerHTML=d.meta.map(m=>`<div class="dim"><div class="dim-label">${m.label}</div><div class="dim-value">${m.value}</div><div class="dim-sub">${m.sub}</div></div>`).join('');
  document.getElementById('ddInfoTitle').textContent=d.infoTitle;
  document.getElementById('ddInfoDesc').textContent=d.desc;
  document.getElementById('ddInfoDesc2').textContent=d.desc2;
  document.getElementById('ddHighlights').innerHTML=d.highlights.map(h=>`<div class="highlight-item"><div class="hi-icon">${h.icon}</div><div><h4>${h.h}</h4><p>${h.p}</p></div></div>`).join('');
}

/* ──── LOADER ──── */
window.addEventListener('load',()=>{
  setTimeout(()=>{
    gsap.to('#loader',{opacity:0,duration:.8,ease:'power2.inOut',onComplete:()=>{
      document.getElementById('loader').style.display='none';
      initHomeAnimations();
    }});
  },2200);
});

/* ──── PARTICLES ──── */
(function(){const c=document.getElementById('particles');for(let i=0;i<22;i++){const p=document.createElement('div');p.className='particle';const s=Math.random()*3+1;p.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${6+Math.random()*10}s;animation-delay:${Math.random()*8}s;`;c.appendChild(p);}})();

/* ──── NAV ──── */
window.addEventListener('scroll',()=>document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>60));
function toggleMenu(){document.getElementById('navLinks').classList.toggle('open')}

/* ──── HOME ANIM ──── */
let homeInit=false;
function initHomeAnimations(){
  if(homeInit) return; homeInit=true;
  gsap.to('#heroMask',{opacity:1,duration:1.8,ease:'power3.out',delay:.1});
  gsap.to('#heroContent',{opacity:1,duration:1.1,ease:'power3.out',delay:.2});
  gsap.from('#heroContent > *',{opacity:0,y:35,duration:1,stagger:.14,ease:'power3.out',delay:.3});
  gsap.from('.dest-header .sec-title',{opacity:0,y:55,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'.dest-header',start:'top 80%'}});
  gsap.fromTo('.card',{opacity:0,y:70,scale:.95},{opacity:1,y:0,scale:1,duration:1.1,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.bento',start:'top 74%'}});
  ScrollTrigger.create({trigger:'#stats',start:'top 70%',once:true,onEnter:()=>{
    document.querySelectorAll('.stat-item').forEach(e=>e.classList.add('iv'));
    document.querySelectorAll('.stat-num[data-target]').forEach(el=>{
      const t=+el.dataset.target,s=el.dataset.suffix||'';
      gsap.to({v:0},{v:t,duration:2.2,ease:'power2.out',onUpdate:function(){el.textContent=Math.floor(this.targets()[0].v)+s;}});
    });
  }});
  gsap.fromTo('.route-card',{opacity:0,y:40},{opacity:1,y:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.routes-grid',start:'top 72%'}});
}

/* ──── FILTER ──── */
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    this.classList.add('active');
    const f=this.dataset.filter;
    document.querySelectorAll('.dest-list-card').forEach(card=>{
      const cat=card.dataset.cat||'';
      card.style.display=(f==='all'||cat.includes(f))?'':'none';
    });
  });
});