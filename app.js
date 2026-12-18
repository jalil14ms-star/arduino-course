const grid=document.getElementById('chapterGrid');
const search=document.getElementById('searchInput');
const dlg=document.getElementById('lessonDialog');
let allSlides=[],groups=[],current=0;
const photo={
 uno:'https://upload.wikimedia.org/wikipedia/commons/d/de/Arduino_Uno_board.jpg',
 unoDiagram:'https://upload.wikimedia.org/wikipedia/commons/b/b8/ArduinoUNO.png',
 mega:'https://upload.wikimedia.org/wikipedia/commons/6/64/Arduino_MEGA2560.png',
 nano:'https://upload.wikimedia.org/wikipedia/commons/6/6c/Arduino_Nano_V3.0.JPG',
 breadboard:'https://upload.wikimedia.org/wikipedia/commons/0/09/Breadboard.jpg',
 led:'https://upload.wikimedia.org/wikipedia/commons/9/90/Electronic-Component-Red-LED.jpg',
 dht:'https://upload.wikimedia.org/wikipedia/commons/5/58/Arduino_uno_dht11.jpg',
 lcd:'https://upload.wikimedia.org/wikipedia/commons/c/ca/16x2_LCD_module_board.jpg',
 servo:'https://upload.wikimedia.org/wikipedia/commons/e/e3/Micro_Servo_Motor_TowerPro_SG90_e_Acess%C3%B3rios.png',
 ultrasonic:'https://upload.wikimedia.org/wikipedia/commons/d/dd/HC_SR04_Ultrasonic_Module.jpg'
};
const artBySlide={
 1:'uno',2:'workbench.svg',3:'uno',4:'software-flow.svg',5:'projects.svg',6:'projects.svg',
 7:'uno',8:'uno',9:'mega',10:'nano',
 11:'uno',12:'uno',13:'uno-pinout-summary.svg',14:'uno-pinout-summary.svg',15:'uno-pinout-summary.svg',16:'uno-pinout-summary.svg',17:'uno-pinout-summary.svg',18:'memory.svg',19:'memory.svg',20:'uno',
 21:'breadboard',22:'breadboard',23:'led',24:'power.svg',25:'safety.svg',26:'uno-led-schematic.svg',
 27:'software-flow.svg',28:'software-flow.svg',29:'software-flow.svg',30:'software-flow.svg',31:'software-flow.svg',32:'software-flow.svg',33:'software-flow.svg',
 34:'dht',35:'lcd',36:'modules.svg',37:'servo',38:'modules.svg',39:'modules.svg',40:'ultrasonic',41:'l298n-uno-wiring.svg',42:'projects.svg',43:'projects.svg',44:'safety.svg',45:'memory.svg',46:'projects.svg',47:'projects.svg',48:'workbench.svg',
 49:'logic-basics.svg',50:'logic-basics.svg',51:'logic-basics.svg',52:'logic-basics.svg',53:'logic-basics.svg',54:'logic-basics.svg',55:'logic-basics.svg',56:'logic-basics.svg',57:'logic-basics.svg',58:'logic-basics.svg',59:'logic-basics.svg'
};
function art(n){const k=artBySlide[n];return photo[k]||'assets/'+(k||'workbench.svg')}
function isPhoto(n){return !!photo[artBySlide[n]]}
function technicalRef(n){
 if(n>=11&&n<=17)return '<p class="tech-reference"><a href="https://docs.arduino.cc/static/c57a658e0f7afad334f6f73e82dfd83d/A000066-full-pinout.pdf" target="_blank" rel="noopener">نقشه پایه‌های رسمی Arduino Uno R3 (PDF، منبع Arduino)</a></p>';
 if(n===9)return '<p class="tech-reference"><a href="https://docs.arduino.cc/resources/pinouts/A000067-full-pinout.pdf" target="_blank" rel="noopener">نقشه پایه‌های رسمی Arduino Mega 2560 (PDF)</a></p>';
 if(n===26)return '<p class="tech-reference"><a href="https://docs.arduino.cc/hardware/uno-rev3/" target="_blank" rel="noopener">مستندات رسمی و شماتیک سخت‌افزاری Arduino Uno R3</a></p>';
 if(n===34)return '<p class="tech-reference"><a href="assets/dht11-uno-wiring.svg" target="_blank">نقشه اتصال ماژول DHT11 به Uno</a> · <a href="assets/hcsr04-uno-wiring.svg" target="_blank">نقشه اتصال HC-SR04 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:Arduino_uno_dht11.jpg" target="_blank" rel="noopener">منبع عکس واقعی DHT11 متصل به Uno</a></p>'; 
 if(n===35)return '<p class="tech-reference"><a href="assets/lcd16x2-uno-wiring.svg" target="_blank">نقشه اتصال LCD 16×2 در حالت موازی</a> · <a href="https://commons.wikimedia.org/wiki/File:16x2_LCD_module_board.jpg" target="_blank" rel="noopener">منبع عکس LCD 16×2</a></p>'; 
 if(n===40)return '<p class="tech-reference"><a href="assets/hcsr04-uno-wiring.svg" target="_blank">نقشه اتصال HC-SR04 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:HC_SR04_Ultrasonic_Module.jpg" target="_blank" rel="noopener">منبع عکس واقعی HC-SR04</a></p>'; 
 if(n===37)return '<p class="tech-reference"><a href="assets/sg90-uno-wiring.svg" target="_blank">نقشه اتصال سروو SG90 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:Micro_Servo_Motor_TowerPro_SG90_e_Acess%C3%B3rios.png" target="_blank" rel="noopener">منبع عکس واقعی سروو SG90</a></p>'; 
 if(n===41)return '<p class="tech-reference"><a href="assets/l298n-uno-wiring.svg" target="_blank">نقشه اتصال درایور L298N و دو موتور DC</a> · <a href="https://commons.wikimedia.org/wiki/File:Dosmotorsl298n.jpg" target="_blank" rel="noopener">نمونه شماتیک مرجع در Wikimedia Commons</a></p>';
 return '';
}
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
 body.innerHTML='<figure class="lesson-figure"><img src="'+art(s.number)+'" alt="'+(isPhoto(s.number)?'عکس واقعی مرتبط با ':'تصویر آموزشی مرتبط با ')+esc(s.title)+'"><figcaption>'+(artBySlide[s.number]==='uno-led-schematic.svg'?'شماتیک ترسیمی اتصال سری D13، مقاومت 220 اهم، LED و GND':artBySlide[s.number]==='uno-pinout-summary.svg'?'نقشه آموزشی خلاصه پایه‌های Uno R3؛ برای جزئیات به نقشه رسمی پیوندشده مراجعه کنید':isPhoto(s.number)?'عکس واقعی؛ مشخصات عکاس و مجوز در صفحه اعتبار تصاویر آمده است':'تصویر آموزشی برداری؛ جایگزین عکس قطعه یا نقشه رسمی سازنده نیست')+'</figcaption></figure>'+technicalRef(s.number)+renderBody(s.body);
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
