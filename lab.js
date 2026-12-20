"use strict";
const $ = id => document.getElementById(id);
const projects = {
101:{name:"مرحله ۱ · روشن‌کردن LED",code:"void setup(){ pinMode(8, OUTPUT); }\nvoid loop(){ digitalWrite(8, HIGH); }",leds:[8],buttons:[]},
102:{name:"مرحله ۲ · LED چشمک‌زن",code:"void setup(){ pinMode(8, OUTPUT); }\nvoid loop(){ digitalWrite(8,HIGH); delay(1000); digitalWrite(8,LOW); delay(1000); }",leds:[8],buttons:[]},
103:{name:"مرحله ۳ · دو LED متناوب",code:"void setup(){ pinMode(8,OUTPUT); pinMode(9,OUTPUT); }\nvoid loop(){ digitalWrite(8,HIGH); digitalWrite(9,LOW); delay(1000); digitalWrite(8,LOW); digitalWrite(9,HIGH); delay(1000); }",leds:[8,9],buttons:[]},
104:{name:"مرحله ۴ · چراغ راهنمایی",code:"void setup(){ pinMode(8,OUTPUT); pinMode(9,OUTPUT); pinMode(10,OUTPUT); }\nvoid loop(){ digitalWrite(8,LOW); digitalWrite(9,LOW); digitalWrite(10,HIGH); delay(5000); digitalWrite(10,LOW); digitalWrite(9,HIGH); delay(2000); digitalWrite(9,LOW); digitalWrite(8,HIGH); delay(5000); }",leds:[8,9,10],buttons:[]},
105:{name:"مرحله ۵ · کنترل LED با کلید",code:"void setup(){ pinMode(8,OUTPUT); pinMode(2,INPUT_PULLUP); }\nvoid loop(){ if(digitalRead(2)==LOW){ digitalWrite(8,HIGH); } else { digitalWrite(8,LOW); } }",leds:[8],buttons:[2]},
106:{name:"پروژه آزمایشی · چهار LED با دو کلید",code:"// کنترل چهار LED با دو کلید فشاری\nconst int leds[] = {8, 9, 10, 11};\nconst int buttonSelect = 2;\nconst int buttonToggle = 3;\nint selectedLED = 0;\nbool ledState[4] = {false, false, false, false};\nbool lastSelectState = HIGH;\nbool lastToggleState = HIGH;\n\nvoid setup() {\n  for (int i = 0; i < 4; i++) {\n    pinMode(leds[i], OUTPUT);\n    digitalWrite(leds[i], LOW);\n  }\n  pinMode(buttonSelect, INPUT_PULLUP);\n  pinMode(buttonToggle, INPUT_PULLUP);\n}\n\nvoid loop() {\n  bool selectState = digitalRead(buttonSelect);\n  bool toggleState = digitalRead(buttonToggle);\n  if (lastSelectState == HIGH && selectState == LOW) {\n    selectedLED++;\n    if (selectedLED >= 4) selectedLED = 0;\n    delay(30);\n  }\n  if (lastToggleState == HIGH && toggleState == LOW) {\n    ledState[selectedLED] = !ledState[selectedLED];\n    digitalWrite(leds[selectedLED], ledState[selectedLED] ? HIGH : LOW);\n    delay(30);\n  }\n  lastSelectState = selectState;\n  lastToggleState = toggleState;\n}",leds:[8,9,10,11],buttons:[2,3]},
107:{name:"پروژه ۷ · کنترل نور LED با پتانسیومتر",code:"// کنترل شدت نور LED با پتانسیومتر\nconst int potPin = A0;\nconst int ledPin = 5;\nint sensorValue = 0;\nint brightness = 0;\n\nvoid setup() {\n  pinMode(potPin, INPUT);\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n  sensorValue = analogRead(potPin);\n  brightness = (sensorValue * 255) / 1023;\n  analogWrite(ledPin, brightness);\n  delay(20);\n}",leds:[5],buttons:[]}
};
const DIGITAL_PINS=[2,3,4,5,6,7,8,9,10,11,12,13];
let currentProject=101,runTimer=null,active=false,compiled=null,loopGenerator=null;
let ledDevices=[8,9,10,11].map((pin,i)=>({id:i+1,pin,connected:true}));
let buttons=[],pinModes=new Map(),pinValues=new Map(),pwmOutputs=new Map(),analogValues=[512,0,0,0,0,0],pwmValue=128;
function log(s){$("serial").textContent+="\n"+s;$("serial").scrollTop=$("serial").scrollHeight;}
function stop(){if(runTimer)clearTimeout(runTimer);runTimer=null;active=false;$("runState").textContent="متوقف";}
function renderPinOptions(el,selected){el.innerHTML="";DIGITAL_PINS.forEach(p=>{const o=document.createElement("option");o.value=p;o.textContent="D"+p;o.selected=p===selected;el.append(o);});}
function updateLedCard(d,card){
 const dot=card.querySelector(".led-dot"),state=card.querySelector(".led-state");if(!dot||!state)return;
 const pwm=pwmOutputs.has(d.pin)?pwmOutputs.get(d.pin):((pinValues.get(d.pin)||0)?255:0),lit=d.connected&&pwm>0;
 dot.classList.toggle("on",lit);dot.style.opacity=String(lit?Math.max(0.08,pwm/255):1);dot.style.filter=lit?"brightness("+Math.max(0.25,pwm/255)+")":"none";dot.style.boxShadow=lit?"0 0 "+Math.round(18*pwm/255)+"px rgba(255,220,80,"+(pwm/255)+")":"none";
 state.textContent=!d.connected?"قطع اتصال":(pwm>0?"روشن · شدت "+pwm+"/255":"خاموش");
}
function renderLeds(){
 const wrap=$("leds");wrap.innerHTML="";
 ledDevices.forEach(d=>{
  const card=document.createElement("div");card.className="led-card";card.dataset.ledId=String(d.id);
  const title=document.createElement("small");title.textContent="LED "+d.id;
  const dot=document.createElement("span");dot.className="led-dot";
  const state=document.createElement("div");state.className="led-state";
  const pinText=document.createElement("small");pinText.className="connection-label";pinText.textContent="اتصال به پایه D"+d.pin;
  const select=document.createElement("select");select.setAttribute("aria-label","پایه اتصال LED "+d.id);renderPinOptions(select,d.pin);
  select.onchange=()=>{d.pin=Number(select.value);renderAll();stop();$("runStatus").textContent="پایه LED تغییر کرد؛ برای اجرای دوباره برنامه، اجرا را بزنید.";};
  const toggle=document.createElement("button");toggle.textContent=d.connected?"قطع اتصال":"اتصال LED";toggle.onclick=()=>{d.connected=!d.connected;renderAll();};
  card.append(title,dot,state,pinText,select,toggle);wrap.append(card);updateLedCard(d,card);
 });
}
function renderInputs(){
 const wrap=$("inputs");wrap.innerHTML="";
 buttons.forEach((b,i)=>{
  const card=document.createElement("div");card.className="input-item input-device";
  const info=document.createElement("div");info.className="input-info";
  const name=document.createElement("strong");name.textContent="کلید "+(i+1);
  const pinText=document.createElement("small");pinText.textContent="پایه D"+b.pin+(b.connected?" · متصل":" · قطع اتصال");info.append(name,pinText);
  const select=document.createElement("select");select.setAttribute("aria-label","پایه اتصال کلید "+(i+1));renderPinOptions(select,b.pin);
  select.onchange=()=>{b.pin=Number(select.value);renderAll();stop();$("runStatus").textContent="پایه کلید تغییر کرد؛ برای اجرای دوباره برنامه، اجرا را بزنید.";};
  const press=document.createElement("button");press.textContent=b.pressed?"فشرده":"رها";press.className=b.pressed?"pressed":"";
  const setPressed=value=>{b.pressed=value;press.textContent=value?"فشرده":"رها";press.classList.toggle("pressed",value);};
  press.onpointerdown=()=>setPressed(true);press.onpointerup=press.onpointerleave=()=>setPressed(false);
  press.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();setPressed(true);}};press.onkeyup=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();setPressed(false);}};
  const toggle=document.createElement("button");toggle.textContent=b.connected?"قطع اتصال":"اتصال";toggle.onclick=()=>{b.connected=!b.connected;renderAll();};
  card.append(info,select,press,toggle);wrap.append(card);
 });
}
function renderPins(){
 const body=$("pinTable");body.innerHTML="";
 for(let p=2;p<=13;p++){
  const mode=pinModes.get(p)||"INPUT",value=pwmOutputs.has(p)?("PWM "+pwmOutputs.get(p)+"/255"):(pinValues.has(p)?(pinValues.get(p)?"HIGH":"LOW"):"—"),parts=[];
  ledDevices.filter(x=>x.connected&&x.pin===p).forEach(x=>parts.push("LED "+x.id));
  buttons.filter(x=>x.connected&&x.pin===p).forEach(x=>parts.push("کلید "+(buttons.indexOf(x)+1)));
  const tr=document.createElement("tr");tr.innerHTML="<td>D"+p+"</td><td>"+mode+"</td><td>"+value+"</td><td>"+(parts.length?parts.join("، "):"بدون اتصال")+"</td>";body.append(tr);
 }
}
function paintDisplays(){const first=ledDevices[0],level=first?(pwmOutputs.has(first.pin)?pwmOutputs.get(first.pin):((pinValues.get(first.pin)||0)?255:0)):0,on=!!(first&&first.connected&&level>0);$("lcd").textContent="ARDUINO LAB\nLED 1: "+(on?"ON":"OFF");$("oled").textContent="D"+(first?first.pin:"—")+" PWM "+level+"\nA0 "+analogValues[0];$("seven").textContent=String(analogValues[0]).padStart(4,"0");$("tft").querySelector("span").textContent="A0: "+analogValues[0]+" · PWM: "+level+"/255";$("matrix").textContent=on?"▣ ▣ ▣ ▣":"▦ ▦ ▦ ▦";}
function renderAll(){renderLeds();renderInputs();renderPins();paintDisplays();}
function renderOutputs(){const wrap=$("leds");ledDevices.forEach(d=>{const card=Array.from(wrap.children).find(x=>Number(x.dataset.ledId)===d.id);if(card)updateLedCard(d,card);});renderPins();paintDisplays();}
function resetOutputs(){pinModes=new Map();pinValues=new Map();pwmOutputs=new Map();DIGITAL_PINS.forEach(p=>pinValues.set(p,0));renderAll();}

function tokenize(src){
 const out=[],re=/\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|\d+(?:\.\d+)?|[A-Za-z_]\w*|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|./gy;let m;
 while((m=re.exec(src))!==null){const t=m[0];if(/^\s+$/.test(t)||t.startsWith("//")||t.startsWith("/*"))continue;out.push(t);}out.push("<eof>");return out;
}
class Parser{
 constructor(src){this.t=tokenize(src);this.i=0;}
 peek(){return this.t[this.i];}take(){return this.t[this.i++];}
 match(x){if(this.peek()===x){this.i++;return true;}return false;}
 expect(x){if(!this.match(x))throw Error("انتظار "+x+" در نزدیکی "+this.peek());}
 identifier(x){return /^[A-Za-z_]\w*$/.test(x);}
 isType(){return ["void","int","long","short","byte","bool","boolean","char"].includes(this.peek());}
 parse(){
  const p={globals:[],functions:{}};
  while(this.peek()!=="<eof>"){
   const start=this.i;while(["const","static","volatile","unsigned"].includes(this.peek()))this.take();
   if(this.isType()){
    this.take();const name=this.take();
    if(this.match("(")){while(this.peek()!==")"&&this.peek()!=="<eof>")this.take();this.expect(")");p.functions[name]=this.block();}
    else{this.i=start;p.globals.push(this.variable(true));}
   }else this.take();
   if(this.i===start)throw Error("نحو برنامه قابل تشخیص نیست.");
  }
  if(!p.functions.setup||!p.functions.loop)throw Error("تابع‌های setup() و loop() باید در برنامه وجود داشته باشند.");
  return p;
 }
 block(){this.expect("{");const body=[];while(this.peek()!=="}"&&this.peek()!=="<eof>")body.push(this.statement());this.expect("}");return {k:"block",body};}
 variable(semi){
  while(["const","static","volatile","unsigned","long","short"].includes(this.peek()))this.take();
  const type=this.take(),name=this.take();if(!this.identifier(name))throw Error("نام متغیر نامعتبر است.");
  let array=false;if(this.match("[")){array=true;if(!this.match("]")){this.expr();this.expect("]");}}
  let init=null;if(this.match("=")){if(array&&this.match("{")){init=[];if(!this.match("}")){do{init.push(this.expr());}while(this.match(","));this.expect("}");}}else init=this.expr();}
  if(semi)this.expect(";");return {k:"var",type,name,array,init};
 }
 statement(){
  if(this.peek()==="{")return this.block();if(this.match(";"))return {k:"empty"};
  if(this.match("if")){this.expect("(");const test=this.expr();this.expect(")");const yes=this.statement(),no=this.match("else")?this.statement():null;return {k:"if",test,yes,no};}
  if(this.match("for")){this.expect("(");let init=null;if(!this.match(";")){init=this.isType()?this.variable(false):this.expr();this.expect(";");}let test=null;if(!this.match(";")){test=this.expr();this.expect(";");}let update=null;if(!this.match(")")){update=this.expr();this.expect(")");}return {k:"for",init,test,update,body:this.statement()};}
  if(this.isType()||["const","static","unsigned","long","short"].includes(this.peek()))return this.variable(true);
  const e=this.expr();this.expect(";");return {k:"expr",e};
 }
 expr(min=0){
  let left=this.prefix();
  while(true){
   if(this.match("[")){const index=this.expr();this.expect("]");left={k:"index",base:left,index};continue;}
   if(this.peek()==="++"||this.peek()==="--"){left={k:"post",op:this.take(),v:left};continue;}
   if(this.match("(")){const args=[];if(!this.match(")")){do{args.push(this.expr());}while(this.match(","));this.expect(")");}left={k:"call",callee:left,args};continue;}
   if(this.peek()==="?"&&min<=2){this.take();const yes=this.expr();this.expect(":");left={k:"ternary",test:left,yes,no:this.expr(2)};continue;}
   const op=this.peek(),prec=Parser.prec[op];if(prec===undefined||prec<min)break;this.take();left={k:"bin",op,left,right:this.expr(prec+([ "=","+=","-=","*=","/="].includes(op)?0:1))};
  }return left;
 }
 prefix(){const t=this.take();if(["!","-","+","++","--"].includes(t))return {k:"unary",op:t,v:this.expr(9)};if(t==="("){const e=this.expr();this.expect(")");return e;}if(/^\d/.test(t))return {k:"lit",v:Number(t)};if(t==="true"||t==="false")return {k:"lit",v:t==="true"};if(this.identifier(t))return {k:"id",name:t};throw Error("عبارت نامعتبر در نزدیکی "+t);}
}
Parser.prec={"=":1,"+=":1,"-=":1,"*=":1,"/=":1,"||":3,"&&":4,"==":5,"!=":5,"<":6,">":6,"<=":6,">=":6,"+":7,"-":7,"*":8,"/":8,"%":8};

function makeRuntime(program){
 const env=new Map();
 function ref(n){if(n.k==="id")return {get:()=>env.get(n.name),set:v=>env.set(n.name,v)};if(n.k==="index"){const a=ev(n.base),i=Number(ev(n.index));return {get:()=>a[i],set:v=>a[i]=v};}throw Error("سمت چپ انتساب باید متغیر باشد.");}
 function ev(n){
  if(!n)return 0;if(n.k==="lit")return n.v;
  if(n.k==="id"){const c={HIGH:1,LOW:0,OUTPUT:"OUTPUT",INPUT:"INPUT",INPUT_PULLUP:"INPUT_PULLUP",A0:14,A1:15,A2:16,A3:17,A4:18,A5:19};if(Object.prototype.hasOwnProperty.call(c,n.name))return c[n.name];if(!env.has(n.name))throw Error("متغیر "+n.name+" تعریف نشده است.");return env.get(n.name);}
  if(n.k==="index")return ev(n.base)[Number(ev(n.index))];
  if(n.k==="unary"){if(n.op==="!")return !ev(n.v);if(n.op==="-")return -ev(n.v);if(n.op==="+")return +ev(n.v);const r=ref(n.v),v=Number(r.get())+(n.op==="++"?1:-1);r.set(v);return v;}
  if(n.k==="post"){const r=ref(n.v),v=Number(r.get());r.set(v+(n.op==="++"?1:-1));return v;}
  if(n.k==="ternary")return ev(n.test)?ev(n.yes):ev(n.no);
  if(n.k==="bin"){
   if(n.op==="&&")return !!ev(n.left)&&!!ev(n.right);if(n.op==="||")return !!ev(n.left)||!!ev(n.right);
   if(["=","+=","-=","*=","/="].includes(n.op)){const r=ref(n.left),b=ev(n.right);let v=b;if(n.op==="+=")v=r.get()+b;if(n.op==="-=")v=r.get()-b;if(n.op==="*=")v=r.get()*b;if(n.op==="/=")v=r.get()/b;r.set(v);return v;}
   const a=ev(n.left),b=ev(n.right);switch(n.op){case "==":return a==b;case "!=":return a!=b;case "<":return a<b;case ">":return a>b;case "<=":return a<=b;case ">=":return a>=b;case "+":return a+b;case "-":return a-b;case "*":return a*b;case "/":return Math.trunc(a/b);case "%":return a%b;}
  }
  if(n.k==="call"){
   const name=n.callee.name,args=n.args.map(ev),pin=Number(args[0]);
   if(name==="pinMode"){pinModes.set(pin,String(args[1]));return 0;}
   if(name==="digitalRead"){const b=buttons.find(x=>x.connected&&x.pin===pin);return b?(b.pressed?0:1):1;}
   if(name==="digitalWrite"){pinValues.set(pin,args[1]?1:0);renderOutputs();return 0;}
   if(name==="analogRead"){const channel=pin>=14&&pin<=19?pin-14:pin;return analogValues[channel]||0;}
   if(name==="analogWrite"){const value=Math.max(0,Math.min(255,Number(args[1])));pwmOutputs.set(pin,value);pwmValue=value;if($("pwm"))$("pwm").value=String(value);if($("pwmValue"))$("pwmValue").textContent=value+" / 255";if($("pwmDuty"))$("pwmDuty").textContent="Duty cycle: "+Math.round(value/255*100)+"%";renderOutputs();return 0;}
   if(name==="Serial.begin")return 0;
   if(name==="Serial.print"||name==="Serial.println"){log(args.map(String).join(" "));return 0;}
   throw Error("تابع "+name+" پشتیبانی نمی‌شود.");
  }return 0;
 }
 function* exec(s){
  if(!s||s.k==="empty")return;
  if(s.k==="block"){for(const x of s.body)yield* exec(x);return;}
  if(s.k==="var"){let v=s.init;if(Array.isArray(v))v=v.map(ev);else if(v&&typeof v==="object")v=ev(v);else if(s.array)v=[];else if(v===null)v=(s.type==="bool"||s.type==="boolean")?false:0;env.set(s.name,v);return;}
  if(s.k==="expr"){if(s.e.k==="call"&&s.e.callee.name==="delay"){yield Math.max(0,Math.min(60000,Number(s.e.args.length?ev(s.e.args[0]):0)));return;}ev(s.e);return;}
  if(s.k==="if"){yield* exec(ev(s.test)?s.yes:s.no);return;}
  if(s.k==="for"){if(s.init){if(s.init.k==="var")yield* exec(s.init);else ev(s.init);}let guard=0;while(!s.test||ev(s.test)){if(++guard>1000)throw Error("حلقه for بیش از ۱۰۰۰ بار تکرار شد.");yield* exec(s.body);if(s.update)ev(s.update);}}
 }
 function* call(name){yield* exec(program.functions[name]);}
 function setup(){for(const g of program.globals)for(const d of exec(g))if(d)throw Error("در تعریف متغیرها delay مجاز نیست.");const g=call("setup");let r=g.next();while(!r.done){if(r.value)throw Error("در setup از delay استفاده نکنید.");r=g.next();}}
 return {setup,loop:()=>call("loop")};
}
function advance(){
 if(!active||!loopGenerator)return;
 try{
  let r=loopGenerator.next();while(!r.done&&!(typeof r.value==="number"&&r.value>0))r=loopGenerator.next();
  if(!active)return;
  if(r.done){loopGenerator=compiled.loop();runTimer=setTimeout(advance,10);}else runTimer=setTimeout(advance,r.value);
 }catch(e){stop();$("runStatus").textContent="خطای شبیه‌سازی: "+e.message;log("ERROR: "+e.message);}
}
function run(){
 stop();try{compiled=makeRuntime(new Parser($("code").value).parse());resetOutputs();compiled.setup();loopGenerator=compiled.loop();active=true;$("runState").textContent="در حال اجرا";$("runStatus").textContent="کد تحلیل شد و در حال اجراست. اتصال پایه‌های قطعات را بررسی کنید.";advance();}
 catch(e){stop();$("runStatus").textContent="خطای کد یا دستور پشتیبانی‌نشده: "+e.message;log("ERROR: "+e.message);}
}
function loadProject(n){
 if(!projects[n])return;stop();currentProject=n;$("projectSelect").value=String(n);$("code").value=projects[n].code;
 ledDevices.forEach((d,i)=>{d.pin=projects[n].leds[i]||[8,9,10,11][i];d.connected=i<projects[n].leds.length;});
 buttons=projects[n].buttons.map(pin=>({pin,pressed:false,connected:true}));
 resetOutputs();renderAll();$("runStatus").textContent=projects[n].name+" بارگذاری شد؛ پایه‌های قطعات را می‌توانید تغییر دهید.";log("پروژه بارگذاری شد: "+projects[n].name);history.replaceState(null,"","?project="+n);
}
Object.entries(projects).forEach(([n,p])=>$("projectSelect").add(new Option(p.name,n)));
$("loadProject").onclick=()=>loadProject(Number($("projectSelect").value));
$("run").onclick=run;$("pause").onclick=()=>{stop();$("runStatus").textContent="شبیه‌سازی متوقف شد.";};
$("reset").onclick=()=>{stop();resetOutputs();$("runStatus").textContent="خروجی‌ها بازنشانی شدند.";};
$("restore").onclick=()=>loadProject(currentProject);
$("addButton").onclick=()=>{const used=new Set(buttons.map(x=>x.pin)),pin=DIGITAL_PINS.find(p=>!used.has(p));if(pin===undefined){$("runStatus").textContent="پایه آزاد دیگری برای کلید وجود ندارد.";return;}buttons.push({pin,pressed:false,connected:true});renderAll();};
$("addLed").onclick=()=>{if(ledDevices.length>=8){$("runStatus").textContent="حداکثر ۸ LED مجازی قابل افزودن است.";return;}const used=new Set(ledDevices.map(x=>x.pin)),pin=DIGITAL_PINS.find(p=>!used.has(p))||8;ledDevices.push({id:ledDevices.length+1,pin,connected:true});renderAll();};
$("clearSerial").onclick=()=>$("serial").textContent="";
$("sendSerial").onclick=()=>{const v=$("serialInput").value;if(v){log("> "+v);$("serialInput").value="";}};
$("pinGrid").innerHTML=["D13","D12","D11","D10","D9","D8","D7","D6","D5","D4","D3","D2","A0","A1","A2","A3","A4","A5"].map(x=>'<span class="pin">'+x+'</span>').join("");
function renderAnalog(){ $("analogs").innerHTML="";analogValues.forEach((v,i)=>{const e=document.createElement("div");e.className="analog-item";e.innerHTML='<div class="analog-top"><label for="a'+i+'">A'+i+'</label><strong id="av'+i+'">'+v+'</strong></div><input id="a'+i+'" type="range" min="0" max="1023" value="'+v+'"><small>مقدار ورودی نمایشی ADC</small>';e.querySelector("input").oninput=x=>{analogValues[i]=Number(x.target.value);$("av"+i).textContent=x.target.value;};$("analogs").append(e);});}
function renderPwm(){$("pwms").innerHTML='<div class="pwm-item"><div class="analog-top"><label for="pwm">D5 · PWM</label><strong id="pwmValue">'+pwmValue+' / 255</strong></div><input id="pwm" type="range" min="0" max="255" value="'+pwmValue+'"><small id="pwmDuty">Duty cycle: '+Math.round(pwmValue/255*100)+'%</small></div>';$("pwm").oninput=e=>{pwmValue=Number(e.target.value);pwmOutputs.set(5,pwmValue);$("pwmValue").textContent=pwmValue+" / 255";$("pwmDuty").textContent="Duty cycle: "+Math.round(pwmValue/255*100)+"%";renderOutputs();};}
renderAnalog();renderPwm();const n=Number(new URLSearchParams(location.search).get("project")||101);loadProject(projects[n]?n:101);
