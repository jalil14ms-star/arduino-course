"use strict";
const $=id=>document.getElementById(id);
const projects={
101:{name:"مرحله ۱ · روشن‌کردن LED",code:`void setup() {
  pinMode(8, OUTPUT); // پایه ۸ خروجی
}
void loop() {
  digitalWrite(8, HIGH); // LED روشن
}`,leds:[8],buttons:[],type:"steady"},
102:{name:"مرحله ۲ · LED چشمک‌زن",code:`void setup() {
  pinMode(8, OUTPUT);
}
void loop() {
  digitalWrite(8, HIGH);
  delay(1000);
  digitalWrite(8, LOW);
  delay(1000);
}`,leds:[8],buttons:[],type:"blink"},
103:{name:"مرحله ۳ · دو LED متناوب",code:`void setup() {
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
}
void loop() {
  digitalWrite(8, HIGH);
  digitalWrite(9, LOW);
  delay(1000);
  digitalWrite(8, LOW);
  digitalWrite(9, HIGH);
  delay(1000);
}`,leds:[8,9],buttons:[],type:"alternate"},
104:{name:"مرحله ۴ · چراغ راهنمایی",code:`void setup() {
  pinMode(8, OUTPUT);  // قرمز
  pinMode(9, OUTPUT);  // زرد
  pinMode(10, OUTPUT); // سبز
}
void loop() {
  digitalWrite(8, LOW);
  digitalWrite(9, LOW);
  digitalWrite(10, HIGH);
  delay(5000);
  digitalWrite(10, LOW);
  digitalWrite(9, HIGH);
  delay(2000);
  digitalWrite(9, LOW);
  digitalWrite(8, HIGH);
  delay(5000);
}`,leds:[8,9,10],buttons:[],type:"traffic"},
105:{name:"مرحله ۵ · کنترل LED با کلید",code:`void setup() {
  pinMode(8, OUTPUT);
  pinMode(2, INPUT_PULLUP);
}
void loop() {
  if (digitalRead(2) == LOW) {
    digitalWrite(8, HIGH);
  } else {
    digitalWrite(8, LOW);
  }
}`,leds:[8],buttons:[2],type:"button"}
};
let current=101,runTimer=null,phase=0,active=false,ledState={},connectedLeds=new Set([8]),buttons=[{pin:2,pressed:false,connected:true}],analogValues=[512,0,0,0,0,0],pwmValue=128,projectConfig=projects[101];
const ledNames={8:"LED 1 · D8",9:"LED 2 · D9",10:"LED قرمز · D10"};
function log(s){$("serial").textContent+= "\n"+s;$("serial").scrollTop=$("serial").scrollHeight}
function stop(){if(runTimer)clearInterval(runTimer);runTimer=null;active=false;$("runState").textContent="متوقف"}
function renderInputs(){$("inputs").innerHTML="";buttons.forEach((b,i)=>{const el=document.createElement("div");el.className="input-item";const label=document.createElement("span");label.textContent="کلید "+(i+1)+" · D"+b.pin+" · "+(b.connected?"متصل":"قطع");const btn=document.createElement("button");btn.textContent=b.pressed?"فشرده":"رها";btn.onclick=()=>{b.pressed=!b.pressed;renderInputs();if(active)simulateOnce()};const toggle=document.createElement("button");toggle.textContent=b.connected?"قطع اتصال":"اتصال";toggle.onclick=()=>{b.connected=!b.connected;renderInputs();};el.append(label,btn,toggle);$("inputs").append(el)})}
function renderAnalogs(){$("analogs").innerHTML="";analogValues.forEach((v,i)=>{const el=document.createElement("div");el.className="analog-item";el.innerHTML='<div class="analog-top"><label for="a'+i+'">A'+i+'</label><strong id="av'+i+'">'+v+'</strong></div><input id="a'+i+'" type="range" min="0" max="1023" value="'+v+'"><small>0 تا 1023 · مقدار ADC نمایشی</small>';el.querySelector("input").oninput=e=>{analogValues[i]=+e.target.value;$("av"+i).textContent=e.target.value;log("A"+i+" = "+e.target.value)};$("analogs").append(el)})}
function renderPwm(){$("pwms").innerHTML='<div class="pwm-item"><div class="analog-top"><label for="pwm">D5 · PWM</label><strong id="pwmValue">'+pwmValue+' / 255</strong></div><input id="pwm" type="range" min="0" max="255" value="'+pwmValue+'"><small>Duty cycle: '+Math.round(pwmValue/255*100)+'%</small></div>';$("pwm").oninput=e=>{pwmValue=+e.target.value;$("pwmValue").textContent=pwmValue+" / 255";$("pwms").querySelector("small").textContent="Duty cycle: "+Math.round(pwmValue/255*100)+"%"}}
function renderLeds(){const wrap=$("leds");wrap.innerHTML="";[8,9,10,11].forEach(pin=>{const el=document.createElement("div");el.className="led-card";const connected=connectedLeds.has(pin);el.innerHTML='<small>D'+pin+'</small><span class="led-dot '+(ledState[pin]&&connected?'on':'')+'"></span><div>'+(ledState[pin]&&connected?'روشن':'خاموش')+'</div>';const toggle=document.createElement("button");toggle.textContent=connected?"قطع اتصال":"اتصال LED";toggle.onclick=()=>{connected?connectedLeds.delete(pin):connectedLeds.add(pin);renderLeds();renderPins()};el.append(toggle);wrap.append(el)})}
function renderPins(){const tbody=$("pinTable");tbody.innerHTML="";for(let p=2;p<=13;p++){const tr=document.createElement("tr");const isOut=Object.hasOwn(ledState,p);tr.innerHTML='<td>D'+p+'</td><td>'+(isOut?"OUTPUT":"INPUT")+'</td><td>'+(isOut?(ledState[p]?"HIGH":"LOW"):"—")+'</td><td class="'+(connectedLeds.has(p)?"connected":"disconnected")+'">'+(connectedLeds.has(p)?"متصل":"بدون اتصال")+'</td>';tbody.append(tr)}}
function paint(){renderLeds();renderPins();$("lcd").textContent="ARDUINO LAB\n"+(ledState[8]?"LED 1: ON":"LED 1: OFF");$("oled").textContent="D8 "+(ledState[8]?"HIGH":"LOW")+"\nA0 "+analogValues[0];$("seven").textContent=String(analogValues[0]).padStart(4,"0");$("tft").querySelector("span").textContent="A0: "+analogValues[0]+" · D8: "+(ledState[8]?"ON":"OFF");$("matrix").textContent=ledState[8]?"▣ ▣ ▣ ▣":"▦ ▦ ▦ ▦"}
function resetOutputs(){ledState={8:false,9:false,10:false,11:false};phase=0;paint()}
function simulateOnce(){const code=$("code").value;if(!code.trim()){ $("runStatus").textContent="کدی برای اجرا وجود ندارد.";return}const type=projectConfig.type;
if(type==="steady"){ledState[8]=true}
else if(type==="blink"){ledState[8]=phase%2===0;phase++}
else if(type==="alternate"){ledState[8]=phase%2===0;ledState[9]=!ledState[8];phase++}
else if(type==="traffic"){const seq=[{8:false,9:false,10:true},{8:false,9:true,10:false},{8:true,9:false,10:false}];Object.assign(ledState,seq[phase%3]);phase++}
else if(type==="button"){const b=buttons.find(x=>x.pin===2);ledState[8]=!!(b&&b.connected&&b.pressed)}
else{
const writes=[...code.matchAll(/digitalWrite\s*\(\s*(\d+)\s*,\s*(HIGH|LOW)\s*\)/g)];if(!writes.length){$("runStatus").textContent="این نسخه فقط زیرمجموعه‌ای از دستورات Arduino را شبیه‌سازی می‌کند. از الگوهای پروژه‌های آماده یا digitalWrite و delay استفاده کنید.";stop();return}writes.forEach(m=>{ledState[+m[1]]=m[2]==="HIGH"})}
paint();$("runStatus").textContent="شبیه‌سازی منطقی اجرا شد؛ تغییر کد برای این پروژه در حد دستورات پشتیبانی‌شده اعمال می‌شود."}
function run(){stop();if(!$("code").value.trim())return;$("runState").textContent="در حال اجرا";active=true;simulateOnce();runTimer=setInterval(()=>{if(active)simulateOnce()},projectConfig.type==="traffic"?2000:1000)}
function loadProject(n){if(!projects[n])return;current=n;projectConfig=projects[n];$("code").value=projectConfig.code;connectedLeds=new Set(projectConfig.leds);buttons=projectConfig.buttons.map(pin=>({pin,pressed:false,connected:true}));stop();resetOutputs();renderInputs();renderLeds();renderPins();$("runStatus").textContent=projectConfig.name+" بارگذاری شد. برای شروع اجرا را بزنید.";log("Loaded: "+projectConfig.name);history.replaceState(null,"","?project="+n)}
Object.entries(projects).forEach(([n,p])=>$("projectSelect").add(new Option(p.name,n)));
$("loadProject").onclick=()=>loadProject(+$("projectSelect").value);
$("run").onclick=run;$("pause").onclick=()=>{stop();$("runStatus").textContent="شبیه‌سازی متوقف شد."};$("reset").onclick=()=>{stop();resetOutputs();$("runStatus").textContent="وضعیت خروجی‌ها بازنشانی شد."};$("restore").onclick=()=>loadProject(current);
$("addButton").onclick=()=>{const used=new Set(buttons.map(x=>x.pin));let pin=2;while(used.has(pin)&&pin<14)pin++;if(pin<14){buttons.push({pin,pressed:false,connected:true});renderInputs();renderPins()}};
$("clearSerial").onclick=()=>$("serial").textContent="";$("sendSerial").onclick=()=>{const v=$("serialInput").value;if(v){log("> "+v);$("serialInput").value=""}};
$("pinGrid").innerHTML=["D13","D12","D11","D10","D9","D8","D7","D6","D5","D4","D3","D2","A0","A1","A2","A3","A4","A5"].map(x=>'<span class="pin">'+x+'</span>').join("");
renderAnalogs();renderPwm();renderInputs();resetOutputs();
const params=new URLSearchParams(location.search);const n=+(params.get("project")||101);loadProject(projects[n]?n:101);
