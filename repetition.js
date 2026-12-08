// Cue times follow the audible phrase onsets in the supplied recording.
const REPETITION_ORIGINAL_ROUTES=[
 {
  "id": "prague-to-tirana",
  "title": "01. Prague to Tirana",
  "bounds": [
   8.5,
   39,
   24,
   52.5
  ],
  "stops": [
   {
    "start": 0,
    "country": "Czechia",
    "capital": "Prague",
    "point": [
     14.4378,
     50.0755
    ]
   },
   {
    "start": 3.0,
    "country": "Austria",
    "capital": "Vienna",
    "point": [
     16.3738,
     48.2082
    ]
   },
   {
    "start": 6.38,
    "country": "Slovenia",
    "capital": "Ljubljana",
    "point": [
     14.5058,
     46.0569
    ]
   },
   {
    "start": 10.26,
    "country": "Croatia",
    "capital": "Zagreb",
    "point": [
     15.9819,
     45.815
    ]
   },
   {
    "start": 13.87,
    "country": "Bosnia and Herzegovina",
    "capital": "Sarajevo",
    "point": [
     18.4131,
     43.8563
    ]
   },
   {
    "start": 18.86,
    "country": "Montenegro",
    "capital": "Podgorica",
    "point": [
     19.2594,
     42.4304
    ]
   },
   {
    "start": 23.19,
    "country": "Albania",
    "capital": "Tirana",
    "point": [
     19.8187,
     41.3275
    ]
   }
  ],
  "note": "The recording says “Czech”; the map uses Czechia (the Czech Republic)."
 },
 {
  "id": "warsaw-to-athens",
  "title": "02. Warsaw to Athens",
  "bounds": [
   14,
   34,
   28,
   55
  ],
  "stops": [
   {
    "start": 0,
    "country": "Poland",
    "capital": "Warsaw",
    "point": [
     21.0122,
     52.2297
    ]
   },
   {
    "start": 3.4,
    "country": "Slovakia",
    "capital": "Bratislava",
    "point": [
     17.1077,
     48.1486
    ]
   },
   {
    "start": 7.65,
    "country": "Hungary",
    "capital": "Budapest",
    "point": [
     19.0402,
     47.4979
    ]
   },
   {
    "start": 11.43,
    "country": "Serbia",
    "capital": "Belgrade",
    "point": [
     20.4489,
     44.7866
    ]
   },
   {
    "start": 15.96,
    "country": "Kosovo",
    "capital": "Pristina",
    "point": [
     21.1655,
     42.6629
    ]
   },
   {
    "start": 19.7,
    "country": "North Macedonia",
    "capital": "Skopje",
    "point": [
     21.4314,
     41.9981
    ]
   },
   {
    "start": 23.52,
    "country": "Greece",
    "capital": "Athens",
    "point": [
     23.7275,
     37.9838
    ]
   }
  ],
  "note": "The audio mentions Yugoslavia before Serbia and uses Macedonia for North Macedonia. The map uses Serbia and North Macedonia."
 },
 {
  "id": "minsk-to-sofia",
  "title": "03. Minsk to Sofia",
  "bounds": [
   21,
   40,
   41,
   57
  ],
  "stops": [
   {
    "start": 0,
    "country": "Belarus",
    "capital": "Minsk",
    "point": [
     27.5615,
     53.9045
    ]
   },
   {
    "start": 3.36,
    "country": "Ukraine",
    "capital": "Kyiv",
    "point": [
     30.5234,
     50.4501
    ]
   },
   {
    "start": 6.59,
    "country": "Moldova",
    "capital": "Chișinău",
    "point": [
     28.8638,
     47.0105
    ]
   },
   {
    "start": 10.16,
    "country": "Romania",
    "capital": "Bucharest",
    "point": [
     26.1025,
     44.4268
    ]
   },
   {
    "start": 13.94,
    "country": "Bulgaria",
    "capital": "Sofia",
    "point": [
     23.3219,
     42.6977
    ]
   }
  ],
  "note": "Kishinev in the recording is Chișinău, the capital of Moldova. Kyiv is also commonly spelled Kiev in older materials."
 },
 {
  "id": "moscow-to-yerevan",
  "title": "04. Moscow to Yerevan",
  "bounds": [
   26,
   37.7,
   53,
   59
  ],
  "stops": [
   {
    "start": 0,
    "country": "Russia",
    "capital": "Moscow",
    "point": [
     37.6173,
     55.7558
    ]
   },
   {
    "start": 3.32,
    "country": "Georgia",
    "capital": "Tbilisi",
    "point": [
     44.8271,
     41.7151
    ]
   },
   {
    "start": 6.97,
    "country": "Azerbaijan",
    "capital": "Baku",
    "point": [
     49.8671,
     40.4093
    ]
   },
   {
    "start": 10.58,
    "country": "Armenia",
    "capital": "Yerevan",
    "point": [
     44.5152,
     40.1872
    ]
   }
  ],
  "note": "Regional view: western Russia and the Caucasus. Russia continues beyond the top and right edges of this map."
 }
];
const REPETITION_ROUTES=[...REPETITION_COLLECTION,...REPETITION_ORIGINAL_ROUTES.map(r=>({...r,level:'countries',hub:'europe',group:'Earlier Europe recordings'}))];
let repetitionRouteId='collection-01',repetitionGroup='All recordings';
let REPETITION_STOPS=REPETITION_ROUTES[0].stops;
let repetitionAudio=null,repetitionFrame=null,repetitionShown=-2;
function repetitionIndex(time){let i=-1;for(let n=0;n<REPETITION_STOPS.length;n++){if(time>=REPETITION_STOPS[n].start)i=n;else break}return i}
function stopRepetition(){if(repetitionAudio){repetitionAudio.pause();repetitionAudio=null}if(repetitionFrame!==null){cancelAnimationFrame(repetitionFrame);repetitionFrame=null}}
function openRepetition(hub){const first=REPETITION_ROUTES.find(r=>!hub||r.hub===(hub==='antarctica'?'world':hub));repetitionRouteId=first.id;repetitionGroup=hub?first.group:'All recordings';mode='repetition';render();window.scrollTo?.(0,0)}
function syncRepetition(){
 if(!repetitionAudio)return;
 const i=repetitionIndex(repetitionAudio.currentTime);
 if(i===repetitionShown)return;repetitionShown=i;
 document.querySelectorAll('[data-repeat-country]').forEach(el=>el.classList.toggle('repetition-active',i>=0&&el.dataset.repeatCountry===REPETITION_STOPS[i].country));
 document.querySelectorAll('[data-repeat-stop]').forEach((el,n)=>{el.classList.toggle('active',n===i);if(n===i)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
 $('#repetition-current').textContent=i<0?'Ready to begin':REPETITION_STOPS[i].label||REPETITION_STOPS[i].country;
 $('#repetition-capital').textContent=i<0?'Press Play and point along.':REPETITION_STOPS[i].capital;
 $('#repetition-count').textContent=i<0?'Listen, look, and repeat.':`Stop ${i+1} of ${REPETITION_STOPS.length}`;
}
function animateRepetition(){syncRepetition();if(repetitionAudio&&!repetitionAudio.paused)repetitionFrame=requestAnimationFrame(animateRepetition);else repetitionFrame=null}
function repetitionPolygons(route,name){return REPETITION_ATLAS[route.level]?.[name]||WORLD.find(p=>p.name===name)?.polygons||[]}
function repetitionWrap(text,max=31){const lines=[];for(const word of text.split(' ')){if(!lines.length||lines[lines.length-1].length+word.length+1>max)lines.push(word);else lines[lines.length-1]+=' '+word}return lines}
function repetitionLabel(p,x,y,w,h){
 const country=repetitionWrap(p.label||p.country),capital=p.capital?repetitionWrap(p.capital,35):[];
 const width=Math.min(w-16,Math.max(150,...country.map(s=>s.length*9.5+24),...capital.map(s=>s.length*8.5+24))),height=18+country.length*23+capital.length*21;
 const left=Math.max(8,Math.min(w-width-8,x+14));
 const top=Math.max(8,Math.min(h-height-8,y>height+18?y-height-12:y+14));
 return `<g class="repetition-map-label" data-repeat-country="${esc(p.country)}"><path d="M${x},${y} L${Math.max(left,Math.min(left+width,x))},${top<y?top+height:top}"/><rect x="${left}" y="${top}" width="${width}" height="${height}" rx="8"/>${country.map((line,i)=>`<text class="repetition-country-label" x="${left+12}" y="${top+25+i*23}">${esc(line)}</text>`).join('')}${capital.map((line,i)=>`<text class="repetition-city-label" x="${left+12}" y="${top+25+country.length*23+i*21}">${esc(line)}</text>`).join('')}</g>`;
}
function repetitionWorldMap(route,w,h){
 const b=[-180,-90,180,90],path=pts=>pts.map(([lon,lat],i)=>{const [x,y]=project(lon,lat,b,w,h);return (i?'L':'M')+x+','+y}).join('')+'Z';
 const oceans=[['Atlantic Ocean',[[-100,90],[25,90],[25,65],[15,35],[35,30],[45,12],[20,-35],[20,-60],[-68,-60],[-68,-55],[-80,-5],[-78,8],[-84,10],[-100,25]]],['Indian Ocean',[[20,-60],[20,-35],[45,12],[35,30],[100,30],[100,5],[120,-8],[145,-12],[147,-42],[147,-60]]],['Arctic Ocean',[[-180,66.5],[180,66.5],[180,90],[-180,90]]],['Southern Ocean',[[-180,-90],[180,-90],[180,-60],[-180,-60]]]];
 const edge=[[-25,90],[60,90],[60,70],[59,60],[59,54],[51,51],[51,47],[48,43],[42,42],[40,41],[29,41],[26,40],[26,35],[-25,35]],split=new Set(['Russia','Kazakhstan','Turkey','Georgia','Azerbaijan']);
 let html=`<defs><clipPath id="repeat-europe"><path d="${path(edge)}"/></clipPath></defs><rect class="repetition-ocean" data-repeat-country="Pacific Ocean" width="${w}" height="${h}" fill="${worldOceanColors['Pacific Ocean']}"/>`;
 html+=oceans.map(([name,points])=>`<path class="repetition-ocean" data-repeat-country="${name}" d="${path(points)}" fill="${worldOceanColors[name]}"/>`).join('');
 html+=WORLD.map(p=>{
  const continent=split.has(p.name)?'Asia':p.continent,key=p.name==='Australia'?'Australia':continent==='Oceania'?'Oceania':continent,d=worldLandPath(p.polygons,b,w,h);
  return `<path class="repetition-continent" data-repeat-country="${key}" d="${d}" fill="${worldLandColors[continent]||'#d6ba97'}"/>${split.has(p.name)?`<path class="repetition-continent" data-repeat-country="Europe" d="${d}" fill="${worldLandColors.Europe}" clip-path="url(#repeat-europe)"/>`:''}`;
 }).join('');
 html+=route.stops.map(p=>{const [x,y]=project(...p.point,b,w,h);return `<g class="repetition-capital" data-repeat-country="${esc(p.country)}"><circle cx="${x}" cy="${y}" r="5"/></g>`+repetitionLabel(p,x,y,w,h)}).join('');
 return html;
}
function repetitionRegionalMap(route,w,h){
 const frames=route.frames||[{bounds:route.bounds,x:0,y:0,w,h,places:route.stops.map(p=>p.country)}];
 const context=route.level==='countries'?WORLD:Object.entries(REPETITION_ATLAS[route.level]).map(([name,polygons])=>({name,polygons}));
 return frames.map((frame,index)=>{
  const {bounds:b,x:ox,y:oy,w:fw,h:fh}=frame,stops=route.stops.filter(p=>frame.places.includes(p.country));
  let shapes=WORLD.map(p=>`<path class="repetition-land" d="${pathOf(p.polygons,b,fw,fh)}"/>`).join('');
  if(route.level!=='countries')shapes+=context.map(p=>`<path class="repetition-land" d="${pathOf(p.polygons,b,fw,fh)}"/>`).join('');
  shapes+=stops.map(p=>`<path class="repetition-land repetition-route" data-repeat-country="${esc(p.country)}" d="${pathOf(repetitionPolygons(route,p.country),b,fw,fh)}"/>`).join('');
  shapes+=stops.map(p=>(p.capitals?.length?p.capitals:[{point:p.point}]).map(cap=>{const [x,y]=project(...cap.point,b,fw,fh);return `<g class="repetition-capital" data-repeat-country="${esc(p.country)}"><circle cx="${x}" cy="${y}" r="5"/></g>`}).join('')).join('');
  shapes+=stops.map(p=>{const [x,y]=project(...p.point,b,fw,fh);return repetitionLabel(p,x,y,fw,fh)}).join('');
  return `${frame.name?`<rect class="repetition-inset" x="${ox}" y="${oy}" width="${fw}" height="${fh}" rx="8"/><text class="repetition-inset-title" x="${ox+10}" y="${oy-10}">${esc(frame.name)}</text>`:''}<svg x="${ox}" y="${oy}" width="${fw}" height="${fh}" viewBox="0 0 ${fw} ${fh}" overflow="hidden">${shapes}</svg>`;
 }).join('');
}
function renderRepetition(){
 stopRepetition();repetitionShown=-2;
 const route=REPETITION_ROUTES.find(r=>r.id===repetitionRouteId)||REPETITION_ROUTES[0];repetitionRouteId=route.id;REPETITION_STOPS=route.stops;
 const isWorld=['continents','oceans'].includes(route.level),w=isWorld?1000:900,h=isWorld?500:600;
 const groups=[...new Set(REPETITION_ROUTES.map(r=>r.group))],visible=REPETITION_ROUTES.filter(r=>repetitionGroup==='All recordings'||r.group===repetitionGroup);
 const map=isWorld?repetitionWorldMap(route,w,h):repetitionRegionalMap(route,w,h);
 const kind=route.level==='states'?'state':route.level==='canada'?'province or territory':isWorld?'place':'country';
 const help=isWorld?'Point to the highlighted place on this map or your paper map. Repeat its name during the pause.':`Point to the highlighted ${kind} on this map or your paper map. Say its name and capital aloud during the pause.`;
 $('main').innerHTML=`<section class="repetition-heading"><p class="eyebrow">LISTEN • LOOK • REPEAT</p><h1>Study through Repetition</h1><div class="repetition-selectors"><label class="repetition-route-choice">Study region<select id="repetition-group"><option>All recordings</option>${groups.map(g=>`<option ${g===repetitionGroup?'selected':''}>${esc(g)}</option>`).join('')}</select></label><label class="repetition-route-choice">Choose a recording<select id="repetition-route">${visible.map(r=>`<option value="${r.id}" ${r.id===route.id?'selected':''}>${esc(r.title)}</option>`).join('')}</select></label></div><p class="repetition-library-note">55 collection recordings · 4 earlier Europe recordings</p></section><div class="repetition-player"><audio id="repetition-audio" controls preload="metadata" src="audio/${route.id}.mp3">Your browser does not support audio playback.</audio><button id="repetition-restart">Restart recording</button><label><input type="checkbox" id="repetition-loop"> Repeat recording</label><p id="repetition-error" role="alert" hidden>The recording could not load. Refresh the page and try again.</p></div><div class="repetition-workspace"><section class="map-panel"><div class="map-top"><strong>Follow the gold ${kind}</strong><span>N ↑</span></div><svg class="repetition-map" viewBox="0 0 ${w} ${h}" role="img" aria-label="Map following ${esc(route.title)}">${map}</svg></section><aside class="study-panel"><p id="repetition-count" class="eyebrow"></p><div aria-live="polite" aria-atomic="true"><h2 id="repetition-current"></h2><p id="repetition-capital" class="repetition-capital-name"></p></div><p>${help}</p><h3>Recording order</h3><div class="repetition-stops">${route.stops.map((p,i)=>`<button data-repeat-stop="${i}">${i+1}. ${p.capital?esc(p.capital)+', ':''}${esc(p.label||p.country)}</button>`).join('')}</div></aside></div><p class="map-note">${esc(route.note||'')} ${!isWorld?'Dots mark capital locations and make small places easier to see. ':''}Your original recording is unchanged.</p>`;
 $('#repetition-group').onchange=e=>{repetitionGroup=e.target.value;const next=REPETITION_ROUTES.find(r=>repetitionGroup==='All recordings'||r.group===repetitionGroup);repetitionRouteId=next.id;renderRepetition()};
 $('#repetition-route').onchange=e=>{repetitionRouteId=e.target.value;renderRepetition()};
 repetitionAudio=$('#repetition-audio');
 repetitionAudio.ontimeupdate=syncRepetition;repetitionAudio.onseeking=syncRepetition;repetitionAudio.onseeked=syncRepetition;
 repetitionAudio.onplay=()=>{if(repetitionFrame===null)animateRepetition()};
 repetitionAudio.onpause=()=>{if(repetitionFrame!==null)cancelAnimationFrame(repetitionFrame);repetitionFrame=null;syncRepetition()};
 repetitionAudio.onended=syncRepetition;repetitionAudio.onerror=()=>{$('#repetition-error').hidden=false};
 $('#repetition-loop').onchange=e=>{repetitionAudio.loop=e.target.checked};
 $('#repetition-restart').onclick=()=>{repetitionAudio.currentTime=0;syncRepetition();repetitionAudio.play().catch(()=>{$('#repetition-count').textContent='Press Play to begin.'})};
 document.querySelectorAll('[data-repeat-stop]').forEach(el=>el.onclick=()=>{repetitionAudio.currentTime=route.stops[Number(el.dataset.repeatStop)].start;syncRepetition()});
 syncRepetition();
}
