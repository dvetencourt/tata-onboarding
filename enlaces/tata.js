const songs=[["Francisco de Miranda, el venezolano que soñó un continente", "6y9RuxGVWZKkwLcXcDYDJM", "23:25"], ["José Gregorio Hernández, el médico que quiso ser monje y terminó siendo santo", "7MGyPUiIXP6PJfrlWChwVv", "16:38"], ["Renny Ottolina ya había muerto y seguía al aire", "0A8lAhFX9pcVop8NwbzVp0", "05:57"], ["Maickel Melamed y la madrugada en que Boston lo esperó", "4IM1r0sCPVI3VCtLEjewQN", "05:54"], ["Arturo Uslar Pietri y el día que pidió sembrar el petróleo", "5BthtpckA8ulpfaHxvLrwU", "06:35"], ["Andrés Moreno llegó a California con 700 dólares y una idea", "2AF0CMFnljpR8vTRS2lyh3", "04:46"], ["Richard Branson, el muchacho que dejó el colegio y fundó Virgin", "6wdA4E34x9D0hKfyUHsDQJ", "06:18"], ["Sixto Rodríguez, el obrero de Detroit que era famoso sin saberlo", "2vBX6QEPfvjm4ZRmizT5bY", "05:12"], ["Richard Ashcroft y los 22 años que esperó por Bitter Sweet Symphony", "4dfe20uTDByYOBGpOzVKLw", "06:05"], ["¿Quién era el hombre detrás de Juan Valdez?", "57teNNT5iVSMNw7BESHLam", "06:41"]];
const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const ig='https://www.instagram.com/soy.tata.ai/',spotify='https://open.spotify.com/show/1urX7bSAGOEywSHVDFbUIn',yt='https://www.youtube.com/@SoyTataAi/videos'
const icons={
historias:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".55"/>',
youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3Z" fill="currentColor"/>',
podcast:'<circle cx="12" cy="12" r="10"/><path d="M5.8 9c4-1.3 9-1 12.4 1m-11.3 2.3c3.1-1.1 6.8-.8 10 1m-9 2.15c2.8-.7 5.4-.4 7.9.7"/>',
aprende:'<path d="M2 5q6-2 10 1 4-3 10-1v14q-6-2-10 1-4-3-10-1zM12 6v14"/>',
contacto:'<path d="M21 11.3A9 9 0 0 1 8 19.4L3 21l1.6-5.3A9 9 0 1 1 21 11.3Z"/><path d="M8 12h.1m3.9 0h.1m3.9 0h.1" stroke-width="2.5"/>',
play:'<path d="M7 4.5v15L19 12Z" fill="currentColor"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>',share:'<path d="M5 10H4v11h16V10h-1M12 15V3m-5 5 5-5 5 5"/>'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">'+icons[k]+'</svg>'}
const aprender='https://soytata.xyz/aprender'
const tabs={historias:'Historias',youtube:'YouTube',podcast:'Podcast',aprende:'Aprende cómo',contacto:'Contáctanos'}
const films=[['Renny Ottolina ya había muerto y seguía al aire','D9Zv8sOXxmc'],['Francisco de Miranda, el precursor que Bolívar traicionó','QPYj6yLfVWY'],['La canción más bonita del mundo que no era de su autor','3fhehHs8tF4'],['El venezolano que inventó la Harina P.A.N. y murió sin nada','34ghvk9Ox5A'],['¿Por qué Venezuela es pobre si tiene petróleo? 500 años de herencia','L8Qn03ZkwfU']]
const link=(url,txt,cls='external')=>'<a target="_blank" rel="noopener" class="'+cls+'" href="'+url+'">'+txt+' ↗</a>'
const heading=(txt,href,label)=>'<div class="heading"><h2>'+txt+'</h2>'+link(href,label)+'</div>'
const spurl=i=>'https://open.spotify.com/episode/'+songs[i][1]
const row=(t,i,d='')=>'<button class="track" data-ix="'+i+'">'+icon('play')+'<span>'+t+'</span><small>'+d+'</small></button>'
$('#tabs').innerHTML=Object.entries(tabs).map(([k,t])=>'<a href="'+(k==='aprende'?aprender:'#'+k)+'">'+icon(k)+t+'</a>').join('')
$('#watch').insertAdjacentHTML('afterbegin',icon('play'))
$('#watch').onclick=()=>player(-1,true)
$('#share').innerHTML=icon('share')
$('#share').onclick=async()=>{
 const local=['localhost','127.0.0.1',''].includes(location.hostname)
 const url=local?({historias:ig,youtube:yt,podcast:spotify,aprende:aprender,contacto:ig}[section()]):location.href
 try{if(navigator.share)return await navigator.share({title:'Soy Tata',url});await navigator.clipboard.writeText(url);$('#msg').textContent='Enlace copiado';setTimeout(()=>$('#msg').textContent='',2100)}catch(e){if(e.name!=='AbortError')prompt('Copia el enlace de Soy Tata',url)}
}
const chapterCount=n=>n===1?'1 capítulo':n+' capítulos'
function player(n,preview=false){
 const [k,t,sp,chapters,formats]=series[n]||['spotify','Soy Tata',null,[],['mp4','mp4','mp4']]
 const parts=preview?['Tráiler de Soy Tata','Renny Ottolina','Francisco de Miranda']:chapters
 const tracks=parts.map((a,i)=>row((preview||parts.length===1||a.startsWith('Capítulo ')?'':(i+1)+'. ')+a,i,preview?'':formats[i]==='mp3'?'Audio':'Video')).join('')
 dialog.innerHTML='<button class="close" aria-label="Cerrar">'+icon('close')+'</button><div class="inside"><div id="stage"></div><div class="details"><span class="over">'+(preview?'Tráileres':chapterCount(parts.length))+'</span><h2 id="titulo">'+t+'</h2>'+tracks+'<div id="listen"></div></div></div>'
 dialog.showModal()
 const stage=$('#stage'),buttons=[...dialog.querySelectorAll('.track')]
 function load(i){
  buttons.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',String(i===j))})
  const audio=formats[i]==='mp3'
  const media=document.createElement(audio?'audio':'video')
  stopPlayer()
  stage.className=audio?'sound':''
  if(audio)stage.innerHTML='<img alt="" src="media/'+(formats.includes('mp4')?k:'podcast')+'.jpg">'
  stage.append(media)
  media.controls=true
  media.playsInline=true
  media.src='media/'+(preview?'trailer-'+['tata','renny','miranda'][i]:k+(i+1))+'.'+formats[i]
  media.setAttribute('aria-label',t+' · '+parts[i])
  const url=preview?[spotify,spurl(2),spurl(0)][i]:Number.isInteger(sp)?spurl(sp):null
  $('#listen').innerHTML=(url?link(url,'Escuchar en Spotify'):'')+(preview&&i===0?link(yt,'Ver en YouTube'):'')
  media.onended=()=>{if(!preview&&i+1<parts.length)load(i+1)}
  media.onerror=()=>{if(media.isConnected)stage.insertAdjacentHTML('beforeend','<p>No se pudo cargar este capítulo. Vuelve a seleccionarlo para reintentar.</p>')}
  media.play().catch(()=>{})
 }
 buttons.forEach((b,i)=>b.onclick=()=>load(i))
 dialog.querySelector('.close').onclick=()=>dialog.close()
 load(0)
}
function stopPlayer(){
 const media=dialog.querySelector('video,audio')
 if(media){media.onended=media.onerror=null;media.pause();media.removeAttribute('src');media.load()}
 dialog.querySelector('#stage')?.replaceChildren()
}
dialog.onclose=()=>{if(!dialog.open){stopPlayer();dialog.replaceChildren()}}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'')
function allStories(){
 main.innerHTML='<div class="heading stories-head"><h2>Todas las historias</h2><a class="external" href="#historias">← Volver</a></div>'+
 '<div class="filters"><input type="search" aria-label="Buscar historias" placeholder="Buscar una historia…"><select aria-label="Orden de las historias"><option value="original">Orden original</option><option value="az">De la A a la Z</option></select></div><p class="total" role="status"></p><ol class="shelf"></ol>'
 const search=$('.filters input'),sort=$('.filters select'),shelf=$('.shelf')
 function render(){
  const term=normalize(search.value)
  const results=series.map((s,i)=>i).filter(i=>normalize([series[i][1],...series[i][3]].join(' ')).includes(term))
  if(sort.value==='az')results.sort((a,b)=>series[a][1].localeCompare(series[b][1],'es',{ignorePunctuation:true}))
  $('.total').textContent=results.length?(results.length===1?'1 historia':results.length+' historias')+' · '+chapterCount(results.reduce((n,i)=>n+series[i][3].length,0)):'No encontré esa historia. Prueba con otro nombre.'
  shelf.innerHTML=results.map((i,j)=>{
   const [k,title,,,formats]=series[i],video=formats.includes('mp4')
   const label=video?(formats.includes('mp3')?'Video y audio':'Video'):'Audio'
   const art=video?'<img src="media/'+k+'.jpg" loading="lazy" alt="">':'<span class="headphones" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 16v-4a9 9 0 0 1 18 0v4"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/></svg></span>'
   return '<li><button data-id="'+i+'" aria-haspopup="dialog"><span class="number" aria-hidden="true">'+String(j+1).padStart(2,'0')+'</span>'+art+'<span><strong>'+title+'</strong><small>'+chapterCount(formats.length)+' · '+label+'</small></span>'+icon('play')+'</button></li>'
  }).join('')
 }
 search.oninput=sort.onchange=render
 shelf.onclick=e=>{const b=e.target.closest('button');if(b)player(Number(b.dataset.id))}
 render()
}
function stories(){
 if(location.hash==='#todas'){document.title='Todas las historias · Soy Tata';allStories();return}
 const picks=['renny','jose','miranda'].map(id=>series.findIndex(s=>s[0]===id))
 main.innerHTML='<div class="heading stories-head"><h2>¿Qué te cuento hoy?</h2><a class="external" href="#todas">Ver todas <span aria-hidden="true">→</span></a></div><div class="grid">'+picks.map((idx,i)=>{
  const [k,t,,,formats]=series[idx]
  return '<button class="story" data-series="'+i+'"><img src="media/'+k+'.jpg" alt=""><span class="circle">'+icon('play')+'</span><span><small>'+chapterCount(formats.length)+'</small><strong>'+t+'</strong></span></button>'
 }).join('')+'</div><details class="ig"><summary>'+icon('historias')+'Más historias en Instagram</summary><div id="instagram"></div></details>'
 main.querySelectorAll('.story').forEach((b,i)=>b.onclick=()=>player(picks[i]))
 const d=$('.ig'),feed=$('#instagram')
 d.ontoggle=()=>{feed.innerHTML=d.open?'<iframe loading="lazy" src="'+ig+'embed/" title="Instagram de Soy Tata" width="540" height="560" allowfullscreen></iframe>':''}
 d.open=true
}
function catalog(p){
 const tracks=p?songs:films
 main.innerHTML=heading(p?'El podcast':'Documentales',p?spotify:yt,p?'Abrir Spotify':'Ver el canal')+(p?'<button class="external" id="trailer">'+icon('play')+'Ver los tres tráileres</button><br>':'')+'<div id="frame"></div><div class="heading" id="target"></div><div id="list">'+tracks.map(([t,id,d],i)=>row(t,i,d)).join('')+'</div>'
 if(p)$('#trailer').onclick=()=>player(-1,true)
 const buttons=[...main.querySelectorAll('.track')]
 function select(i,clicked){
  const [title,id]=tracks[i]
  buttons.forEach((b,j)=>b.classList.toggle('on',j===i))
  $('#frame').innerHTML='<iframe title="'+title+'" class="embed '+(p?'':'wide')+'" '+(p?'height="232"':'')+' src="'+(p?'https://open.spotify.com/embed/episode/':'https://www.youtube-nocookie.com/embed/')+id+(p?'?theme=0':'?rel=0'+(clicked?'&autoplay=1':''))+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'
  $('#target').innerHTML=link(p?spurl(i):'https://www.youtube.com/watch?v='+id,p?'Escuchar en Spotify':'Ver en YouTube')
  if(clicked)$('#frame').scrollIntoView({behavior:'smooth',block:'center'})
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i,true))
 select(p?2:0,false)
}
function info(){
 const txt='<span class="over">Contáctanos</span><h2>Ahora cuéntame la tuya.</h2><p>¿A quién te gustaría que le dedicáramos una historia? Escríbenos por Instagram. También puedes enviarnos tu propuesta de colaboración.</p>'+link('https://ig.me/m/soy.tata.ai','Enviar un mensaje','cta')+link(ig,'@soy.tata.ai')
 main.innerHTML='<section class="two"><img class="portrait2" src="media/tata.jpg" alt="Tata sonriendo"><div>'+txt+'</div></section>'
}
function section(){return Object.hasOwn(tabs,location.hash.slice(1))?location.hash.slice(1):'historias'}
function redraw(){
 if(dialog.open)dialog.close()
 const k=section()
 for(const node of document.querySelectorAll('#tabs a'))if(node.hash==='#'+k)node.setAttribute('aria-current','page');else node.removeAttribute('aria-current')
 document.title=tabs[k]+' · Soy Tata'
 if(k==='historias')stories();else if(k==='youtube'||k==='podcast')catalog(k==='podcast');else if(k==='aprende')location.replace(aprender);else info()
 window.scrollTo(0,0)
}
window.onhashchange=redraw;redraw()
