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
 ultrasonic:'https://upload.wikimedia.org/wikipedia/commons/d/dd/HC_SR04_Ultrasonic_Module.jpg',
 logicGate:'https://upload.wikimedia.org/wikipedia/commons/2/21/Logic_Gates.jpg',
 breadboardCircuit:'https://upload.wikimedia.org/wikipedia/commons/4/40/BreadBoard_Circuit_Example.jpg',
 digitalScope:'https://upload.wikimedia.org/wikipedia/commons/e/ed/Digital_Oscilloscope.jpg',
 squareWaveScope:'https://upload.wikimedia.org/wikipedia/commons/2/2d/Oscilloscope_sine_square.jpg',
 logicBreadboard:'https://upload.wikimedia.org/wikipedia/commons/0/09/Breadboard.jpg',
 pushButton:'https://upload.wikimedia.org/wikipedia/commons/f/f5/Arduino_push_button-1.jpg',
 pullResistor:'https://upload.wikimedia.org/wikipedia/commons/b/b6/Header_Connecter.JPG',
 ledCircuit:'https://upload.wikimedia.org/wikipedia/commons/e/e2/Circuit_with_components_visible_and_breadboard_with_led_and_resistance_and_wire.jpg',
 unoA:'https://upload.wikimedia.org/wikipedia/commons/c/ce/Arduino_Uno_R3.JPG',
 unoB:'https://upload.wikimedia.org/wikipedia/commons/1/12/Arduino_uno_r3.jpg',
 unoC:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Arduino_Uno_Rev3_with_Atmega328P.jpg/3840px-Arduino_Uno_Rev3_with_Atmega328P.jpg',
 unoD:'https://upload.wikimedia.org/wikipedia/commons/4/4e/Arduino_Uno_R3_development_board_01.jpg'
};
const artBySlide={
 1:'logicGate',
 2:'digitalScope',
 3:'logicGate',
 4:'digitalScope',
 5:'squareWaveScope',
 6:'pushButton',
 7:'pushButton',
 8:'pullResistor',
 9:'ledCircuit',
 10:'breadboardCircuit',
 11:'ledCircuit',
 12:'uno',
 13:'workbench.svg',
 14:'unoA',
 15:'software-flow.svg',
 16:'projects.svg',
 17:'projects.svg',
 18:'mega',
 19:'nano',
 20:'mega',
 21:'unoB',
 22:'unoC',
 23:'unoD',
 24:'uno-pinout-summary.svg',
 25:'uno-pinout-summary.svg',
 26:'uno-pinout-summary.svg',
 27:'uno-pinout-summary.svg',
 28:'uno-pinout-summary.svg',
 29:'memory.svg',
 30:'memory.svg',
 31:'unoA',
 32:'breadboard',
 33:'breadboard',
 34:'led',
 35:'power.svg',
 36:'safety.svg',
 37:'uno-led-schematic.svg',
 38:'software-flow.svg',
 39:'software-flow.svg',
 40:'software-flow.svg',
 41:'software-flow.svg',
 42:'software-flow.svg',
 43:'software-flow.svg',
 44:'software-flow.svg',
 45:'dht',
 46:'lcd',
 47:'modules.svg',
 48:'servo',
 49:'modules.svg',
 50:'modules.svg',
 51:'ultrasonic',
 52:'l298n-uno-wiring.svg',
 53:'projects.svg',
 54:'projects.svg',
 55:'safety.svg',
 56:'memory.svg',
 57:'projects.svg',
 58:'projects.svg',
 59:'workbench.svg'
};
function art(n){const k=artBySlide[n];return photo[k]||'assets/'+(k||'workbench.svg')}
function isPhoto(n){return !!photo[artBySlide[n]]}
function technicalRef(n){
 if(n>=22&&n<=28)return '<p class="tech-reference"><a href="https://docs.arduino.cc/static/c57a658e0f7afad334f6f73e82dfd83d/A000066-full-pinout.pdf" target="_blank" rel="noopener">نقشه پایه‌های رسمی Arduino Uno R3 (PDF، منبع Arduino)</a></p>';
 if(n===20)return '<p class="tech-reference"><a href="https://docs.arduino.cc/resources/pinouts/A000067-full-pinout.pdf" target="_blank" rel="noopener">نقشه پایه‌های رسمی Arduino Mega 2560 (PDF)</a></p>';
 if(n===37)return '<p class="tech-reference"><a href="https://docs.arduino.cc/hardware/uno-rev3/" target="_blank" rel="noopener">مستندات رسمی و شماتیک سخت‌افزاری Arduino Uno R3</a></p>';
 if(n===45)return '<p class="tech-reference"><a href="assets/dht11-uno-wiring.svg" target="_blank">نقشه اتصال ماژول DHT11 به Uno</a> · <a href="assets/hcsr04-uno-wiring.svg" target="_blank">نقشه اتصال HC-SR04 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:Arduino_uno_dht11.jpg" target="_blank" rel="noopener">منبع عکس واقعی DHT11 متصل به Uno</a></p>'; 
 if(n===46)return '<p class="tech-reference"><a href="assets/lcd16x2-uno-wiring.svg" target="_blank">نقشه اتصال LCD 16×2 در حالت موازی</a> · <a href="https://commons.wikimedia.org/wiki/File:16x2_LCD_module_board.jpg" target="_blank" rel="noopener">منبع عکس LCD 16×2</a></p>'; 
 if(n===51)return '<p class="tech-reference"><a href="assets/hcsr04-uno-wiring.svg" target="_blank">نقشه اتصال HC-SR04 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:HC_SR04_Ultrasonic_Module.jpg" target="_blank" rel="noopener">منبع عکس واقعی HC-SR04</a></p>'; 
 if(n===48)return '<p class="tech-reference"><a href="assets/sg90-uno-wiring.svg" target="_blank">نقشه اتصال سروو SG90 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:Micro_Servo_Motor_TowerPro_SG90_e_Acess%C3%B3rios.png" target="_blank" rel="noopener">منبع عکس واقعی سروو SG90</a></p>'; 
 if(n===52)return '<p class="tech-reference"><a href="assets/l298n-uno-wiring.svg" target="_blank">نقشه اتصال درایور L298N و دو موتور DC</a> · <a href="https://commons.wikimedia.org/wiki/File:Dosmotorsl298n.jpg" target="_blank" rel="noopener">نمونه شماتیک مرجع در Wikimedia Commons</a></p>';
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
fetch('content.json?v=20261218-4').then(r=>{if(!r.ok)throw new Error('خطا در دریافت محتوای آموزش');return r.json()}).then(data=>{
 allSlides=data.slides;groups=data.groups;render(groups);
 document.querySelector('.hero-meta').innerHTML='<span>'+groups.length+' فصل آموزشی</span><span>'+allSlides.length+' بخش محتوایی</span><span>مناسب هنرجویان</span>';
}).catch(err=>{grid.innerHTML='<p class="load-error">بارگذاری محتوا انجام نشد. صفحه را دوباره بارگذاری کنید.</p>';console.error(err)});
