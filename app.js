const grid=document.getElementById('chapterGrid');
const search=document.getElementById('searchInput');
const dlg=document.getElementById('lessonDialog');
let allSlides=[],groups=[],current=0;
const photo={
 uno:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Arduino-uno-perspective.jpg/1024px-Arduino-uno-perspective.jpg',
 mega:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Arduino_Mega_2560.jpg/1280px-Arduino_Mega_2560.jpg',
 nano:'https://upload.wikimedia.org/wikipedia/commons/1/11/Arduino_Nano_on_table.jpg',
 breadboard:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Breadboard.jpg/960px-Breadboard.jpg'
};
const artBySlide={
 1:'uno',2:'workbench.svg',3:'uno',4:'software-flow.svg',5:'projects.svg',6:'projects.svg',
 7:'boards.svg',8:'uno',9:'mega',10:'boards.svg',
 11:'uno',12:'uno',13:'uno',14:'uno',15:'uno',16:'uno',17:'uno',18:'memory.svg',19:'memory.svg',20:'uno',
 21:'breadboard',22:'breadboard',23:'breadboard',24:'power.svg',25:'safety.svg',26:'breadboard',
 27:'software-flow.svg',28:'software-flow.svg',29:'software-flow.svg',30:'software-flow.svg',31:'software-flow.svg',32:'software-flow.svg',33:'software-flow.svg',
 34:'sensors.svg',35:'modules.svg',36:'modules.svg',37:'modules.svg',38:'modules.svg',39:'modules.svg',40:'sensors.svg',41:'modules.svg',42:'projects.svg',43:'projects.svg',44:'safety.svg',45:'memory.svg',46:'projects.svg',47:'projects.svg',48:'workbench.svg'
};
function art(n){const k=artBySlide[n];return photo[k]||'assets/'+(k||'workbench.svg')}
function isPhoto(n){return !!photo[artBySlide[n]]}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(list){
 grid.innerHTML='';
 document.getElementById('emptyState').hidden=!!list.length;
 list.forEach(g=>{
  const first=allSlides.find(s=>s.number===g.start);
  const card=document.createElement('article');
  card.className='chapter-card';card.tabIndex=0;
  card.innerHTML=`<img class="chapter-art" src="${art(g.start)}" alt="شماتیک آموزشی ${esc(g.title)}" loading="lazy"><div class="chapter-content"><small>اسلایدهای ${g.start} تا ${g.end}</small><h3>${esc(g.title)}</h3><p>${esc((first?.body||'').replace(/\n/g,' ').slice(0,155))}</p><span class="card-link">مطالعه این فصل ←</span></div>`;
  card.addEventListener('click',()=>openLesson(g.start));
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLesson(g.start)}});
  grid.appendChild(card);
 });
}
function renderBody(raw){
 const lines=raw.split('\n').map(x=>x.trim()).filter(Boolean);
 let out='',i=0;
 while(i<lines.length){
  if(lines[i].includes(' | ')){
   const rows=[];
   while(i<lines.length&&lines[i].includes(' | ')){rows.push(lines[i].split(' | ').map(x=>x.trim()));i++;}
   const width=Math.max(...rows.map(r=>r.length));
   out+='<div class="table-wrap"><table class="lesson-table"><tbody>'+rows.map((r,k)=>'<tr>'+Array.from({length:width},(_,n)=>'<'+(k===0?'th':'td')+'>'+esc(r[n]||'')+'</'+(k===0?'th':'td')+'>').join('')+'</tr>').join('')+'</tbody></table></div>';
   continue;
  }
  if(lines[i].startsWith('•')||lines[i].startsWith('-')){
   const items=[];while(i<lines.length&&(lines[i].startsWith('•')||lines[i].startsWith('-'))){items.push(lines[i].replace(/^[•-]\s*/,''));i++;}
   out+='<ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';continue;
  }
  out+='<p>'+esc(lines[i])+'</p>';i++;
 }
 return out;
}
function openLesson(n){current=allSlides.findIndex(s=>s.number===n);showSlide();dlg.showModal();}
function showSlide(){
 const s=allSlides[current];if(!s)return;
 document.getElementById('dialogKicker').textContent=`بخش ${s.number} از ${allSlides.length}`;
 document.getElementById('dialogTitle').textContent=s.title;
 const body=document.getElementById('dialogBody');
 body.innerHTML=`<figure class="lesson-figure"><img src="${art(s.number)}" alt="عکس واقعی یا تصویر فنی مرتبط با ${esc(s.title)}"><figcaption>${isPhoto(s.number)?'عکس واقعی قطعه/برد؛ منبع و مجوز در صفحه «اعتبار تصاویر» درج شده است':'نمای آموزشی وکتوری؛ برای شماتیک اتصال باید به نقشه فنی همان قطعه مراجعه شود'}</figcaption></figure>`+renderBody(s.body);
 document.getElementById('prevLesson').disabled=current===0;
 document.getElementById('nextLesson').disabled=current===allSlides.length-1;
}
document.getElementById('dialogClose').onclick=()=>dlg.close();
document.getElementById('prevLesson').onclick=()=>{if(current>0){current--;showSlide()}};
document.getElementById('nextLesson').onclick=()=>{if(current<allSlides.length-1){current++;showSlide()}};
search.addEventListener('input',()=>{
 const q=search.value.trim().toLowerCase();
 render(groups.filter(g=>{
  const ss=allSlides.filter(s=>s.number>=g.start&&s.number<=g.end);
  return(g.title+' '+ss.map(s=>s.title+' '+s.body).join(' ')).toLowerCase().includes(q);
 }));
});
document.getElementById('menuToggle').onclick=()=>document.getElementById('mainNav').classList.toggle('open');
fetch('content.json').then(r=>{if(!r.ok)throw new Error('خطا در دریافت محتوای آموزش');return r.json()}).then(data=>{
 allSlides=data.slides;groups=data.groups;render(groups);
 document.querySelector('.hero-meta').innerHTML='<span>'+groups.length+' فصل آموزشی</span><span>'+allSlides.length+' بخش محتوایی</span><span>مناسب هنرجویان</span>';
}).catch(err=>{grid.innerHTML='<p class="load-error">بارگذاری محتوا انجام نشد. صفحه را دوباره بارگذاری کنید.</p>';console.error(err)});
