const grid=document.getElementById('chapterGrid');
const search=document.getElementById('searchInput');
const dlg=document.getElementById('lessonDialog');
let allSlides=[],groups=[],current=0;
function technicalRef(n){
 const resourceList=(items)=>'<div class="tech-reference"><strong>راهنماهای تکمیلی، نقشه اتصالات و دیتاشیت:</strong><ul>'+items.map(x=>'<li><a href="'+x[1]+'" target="_blank" rel="noopener noreferrer">'+x[0]+'</a></li>').join('')+'</ul></div>';
 if(n===19)return '<p class="tech-reference"><a href="https://www.ti.com/product/SN74HC08" target="_blank" rel="noopener">مشخصات و دیتاشیت 74HC08 از Texas Instruments</a> · <a href="https://www.ti.com/product/SN74LS08" target="_blank" rel="noopener">مشخصات 74LS08</a> · <a href="https://www.ti.com/product/CD4077B" target="_blank" rel="noopener">مشخصات CD4077B (XNOR)</a></p>';
 if(n===20)return '<p class="tech-reference"><a href="https://www.ti.com/lit/ds/symlink/sn74hc08.pdf" target="_blank" rel="noopener">دیتاشیت رسمی SN74HC08؛ محدوده تغذیه ۲ تا ۶ ولت</a> · <a href="https://www.ti.com/product/SN74LS08" target="_blank" rel="noopener">دیتاشیت/مشخصات SN74LS08؛ تغذیه ۴٫۷۵ تا ۵٫۲۵ ولت</a></p>';
 if(n===25)return '<p class="tech-reference"><a href="https://www.ti.com/lit/ds/symlink/sn5476.pdf" target="_blank" rel="noopener">دیتاشیت رسمی SN74LS76A؛ پایه‌ها، جدول عملکرد و لبه کلاک</a></p>';
 if(n===26)return '<p class="tech-reference"><a href="https://www.ti.com/lit/ds/symlink/sn74hc74.pdf" target="_blank" rel="noopener">دیتاشیت رسمی SN74HC74؛ جدول پایه‌ها، عملکرد و مشخصات الکتریکی</a></p>';
 if(n>=38&&n<=44)return '<p class="tech-reference"><a href="https://docs.arduino.cc/static/c57a658e0f7afad334f6f73e82dfd83d/A000066-full-pinout.pdf" target="_blank" rel="noopener">نقشه پایه‌های رسمی Arduino Uno R3 (PDF، منبع Arduino)</a></p>';
 if(n===36)return '<p class="tech-reference"><a href="https://docs.arduino.cc/resources/pinouts/A000067-full-pinout.pdf" target="_blank" rel="noopener">نقشه پایه‌های رسمی Arduino Mega 2560 (PDF)</a></p>';
 if(n===53)return '<p class="tech-reference"><a href="https://docs.arduino.cc/hardware/uno-rev3/" target="_blank" rel="noopener">مستندات رسمی و شماتیک سخت‌افزاری Arduino Uno R3</a></p>';
 if(n===61||n===67)return resourceList([
  ['LDR / فتوسل — راهنمای عکس، مدار تقسیم ولتاژ و اتصال؛ SparkFun','https://learn.sparkfun.com/tutorials/photocell-hookup-guide/all'],
  ['DHT11 و DHT22 — عکس، پایه‌بندی و اتصال به Arduino؛ Adafruit','https://learn.adafruit.com/dht/connecting-to-a-dhtxx-sensor'],
  ['DHT11/DHT22 — آموزش سیم‌کشی و کد Arduino؛ Last Minute Engineers','https://lastminuteengineers.com/dht11-dht22-arduino-tutorial/'],
  ['HC-SR04 — شماتیک اتصال، جدول سیم‌کشی و کد؛ Random Nerd Tutorials','https://randomnerdtutorials.com/complete-guide-for-ultrasonic-sensor-hc-sr04/'],
  ['HC-SR04 — دیتاشیت و مشخصات فنی؛ SparkFun','https://www.sparkfun.com/ultrasonic-distance-sensor-hc-sr04.html'],
  ['PIR — نقشه اتصال و مثال Arduino؛ Adafruit','https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor'],
  ['MQ-2 — دیتاشیت حسگر و مدار پایه؛ Winsen (PDF)','https://www.winsen-sensor.com/d/files/newpdf/mq-2-%28ver1_6%29---manual.pdf'],
  ['MPU6050 — اتصال I2C، نصب کتابخانه و مثال Arduino؛ Adafruit','https://learn.adafruit.com/mpu6050-6-dof-accelerometer-and-gyro/arduino'],
  ['TCRT5000 / KY-033 — پایه‌ها و راهنمای دنبال‌کردن خط؛ Michael Schoeffler','https://mschoeffler.com/2017/11/27/arduino-tutorial-ir-distance-line-tracing-line-tracking-sensor-mh-sensor-series-ky-033-tcrt5000/'],
  ['ماژول تشخیص صدا KY-038 — پایه‌ها و اتصال به Arduino؛ ArduWiki','https://arduwiki.com/wiki/Microphone_Sound_Sensor%28KY-038%29'],
  ['ماژول تشخیص باران YL-83 — نقشه اتصال و جدول پایه‌ها؛ Botland','https://botland.store/content/133-Arduino-with-rain-drop-sensor']
 ]);
 if(n===62)return resourceList([
  ['LCD 16×2 — شماتیک، پایه‌ها و کتابخانه LiquidCrystal؛ مستندات رسمی Arduino','https://docs.arduino.cc/learn/electronics/lcd-displays'],
  ['LCD با مبدل I2C — نقشه اتصال و راه‌اندازی؛ Adafruit','https://learn.adafruit.com/i2c-spi-lcd-backpack/arduino-i2c-use'],
  ['OLED SSD1306 — سیم‌کشی I2C و مثال Arduino؛ Adafruit','https://learn.adafruit.com/monochrome-oled-breakouts/wiring-128x32-i2c-display'],
  ['OLED 0.96 اینچ SSD1306 — راهنمای اتصال و پروژه؛ Random Nerd Tutorials','https://randomnerdtutorials.com/guide-for-oled-display-with-arduino/'],
  ['ماتریس LED با MAX7219 — نقشه اتصال و کد نمونه؛ MakerGuides','https://www.makerguides.com/max7219-led-dot-matrix-display-arduino-tutorial/'],
  ['نمایشگر چهاررقمی TM1637 — پایه‌ها و اتصال به Uno؛ Michael Schoeffler','https://mschoeffler.com/2021/04/28/tutorial-arduino-catalex-4-digit-display-v1-0-tm1637/'],
  ['نمایشگر TFT با ST7735 — سیم‌کشی SPI و راه‌اندازی؛ Adafruit','https://learn.adafruit.com/1-8-tft-display/breakout-wiring-and-test']
 ]);
 if(n===63)return resourceList([
  ['HC-05 — نقشه اتصال TX/RX، تقسیم ولتاژ و راه‌اندازی؛ CAROBOT','https://learn.carobot.ca/guide/bluetooth-module'],
  ['ESP-01 / ESP8266 — نقشه پایه‌ها و نسخه‌های سخت‌افزاری؛ مستندات جامعه ESP8266','https://github.com/esp8266/esp8266-wiki/wiki/Hardware_versions'],
  ['ESP-01 — پایه‌بندی، تغذیه ۳٫۳ ولت و اتصال سریال؛ SunFounder (PDF)','https://docs.sunfounder.com/_/downloads/sf-components/en/latest/pdf/'],
  ['NRF24L01 — پایه‌ها، SPI و نقشه اتصال Uno/Mega (PDF)','https://arduino.ah-oui.org/user_docs/dos11/NRF24L01-tutorial.pdf'],
  ['RC522 / MFRC522 — جدول پایه‌های SPI برای Uno و Mega؛ کتابخانه MFRC522','https://github.com/MajenkoLibraries/MFRC522'],
  ['RC522 — توضیح پایه‌ها و هشدار سطح منطقی ۳٫۳ ولت؛ راهنمای اتصال','https://github.com/playfultechnology/arduino-rfid-MFRC522'],
  ['GPS NEO-6M — نقشه پایه‌ها و اتصال UART به Arduino؛ Last Minute Engineers','https://lastminuteengineers.com/neo6m-gps-arduino-tutorial/']
 ]);
 if(n===64)return resourceList([
  ['L298N — نقشه پایه‌ها، سیم‌کشی دو موتور و کنترل PWM؛ ویدئوی DroneBot Workshop','https://www.youtube.com/watch?v=dyjo_ggEtVU'],
  ['L298 — دیتاشیت رسمی درایور پل H؛ STMicroelectronics (PDF)','https://www.st.com/resource/en/datasheet/l298.pdf'],
  ['SG90 — نقشه اتصال سروو به Arduino؛ شماتیک آموزشی همین سایت','assets/sg90-uno-wiring.svg'],
  ['PCA9685 — پایه‌ها، تغذیه جداگانه سرووها و اتصال I2C؛ Adafruit','https://learn.adafruit.com/16-channel-pwm-servo-driver/pinouts'],
  ['PCA9685 — راهنمای کامل اتصال به Arduino؛ Adafruit','https://learn.adafruit.com/16-channel-pwm-servo-driver/hooking-it-up'],
  ['28BYJ-48 همراه ULN2003 — شماتیک، پایه‌ها و اتصال به Arduino؛ MakerGuides','https://www.makerguides.com/28byj-48-stepper-motor-arduino-tutorial/'],
  ['ULN2003A — دیتاشیت رسمی درایور؛ Texas Instruments (PDF)','https://www.ti.com/lit/ds/symlink/uln2003a.pdf'],
  ['ماژول رله تک‌کانال — پایه‌های VCC/GND/IN و COM/NO/NC و اتصال به Arduino؛ Last Minute Engineers','https://lastminuteengineers.com/one-channel-relay-module-arduino-tutorial/']
 ]);
 if(n===65)return resourceList([
  ['Micro SD — مستندات کتابخانه SD برای Arduino','https://docs.arduino.cc/libraries/sd/'],
  ['DS3231 — راهنمای اتصال I2C، پایه‌های SDA/SCL و نمونه کد؛ Random Nerd Tutorials','https://randomnerdtutorials.com/guide-for-real-time-clock-rtc-module-with-arduino-ds1307-and-ds3231/'],
  ['DS3231 — مشخصات و دیتاشیت تراشه؛ Analog Devices','https://www.analog.com/en/products/ds3231.html'],
  ['EEPROM خارجی سری AT24C32/AT24C64 — دیتاشیت رسمی و پایه‌های I2C؛ Microchip (PDF)','https://ww1.microchip.com/downloads/en/devicedoc/doc0336.pdf'],
  ['EEPROM داخلی Arduino — راهنمای کتابخانه و مثال‌ها','https://docs.arduino.cc/learn/built-in-libraries/eeprom/']
 ]);
 if(n===66)return resourceList([
  ['Arduino Uno R3 — مستندات رسمی، مشخصات و نقشه پایه‌ها','https://docs.arduino.cc/hardware/uno-rev3/'],
  ['بردبورد و مدارهای آموزشی — راهنمای شروع Arduino','https://docs.arduino.cc/'],
  ['مستندات رسمی کتابخانه‌های Arduino برای قطعات و ماژول‌ها','https://docs.arduino.cc/libraries/']
 ]);
 if(n===68)return resourceList([
  ['L298N — نقشه پایه‌ها، سیم‌کشی دو موتور و کنترل PWM؛ DroneBot Workshop','https://www.youtube.com/watch?v=dyjo_ggEtVU'],
  ['L298 — دیتاشیت رسمی درایور پل H؛ STMicroelectronics (PDF)','https://www.st.com/resource/en/datasheet/l298.pdf'],
  ['28BYJ-48 همراه ULN2003 — شماتیک، پایه‌ها و اتصال به Arduino؛ MakerGuides','https://www.makerguides.com/28byj-48-stepper-motor-arduino-tutorial/'],
  ['ULN2003A — دیتاشیت رسمی درایور؛ Texas Instruments (PDF)','https://www.ti.com/lit/ds/symlink/uln2003a.pdf'],
  ['PCA9685 — راهنمای سیم‌کشی سرووها و I2C؛ Adafruit','https://learn.adafruit.com/16-channel-pwm-servo-driver/hooking-it-up'],
  ['HC-05 — راهنمای اتصالات سریال و تقسیم ولتاژ؛ CAROBOT','https://learn.carobot.ca/guide/bluetooth-module'],
  ['ESP-01 — نقشه پایه‌ها و الزامات تغذیه ۳٫۳ ولت','https://github.com/esp8266/esp8266-wiki/wiki/Hardware_versions'],
  ['RC522 — جدول اتصالات SPI و نکات ولتاژ؛ MFRC522','https://github.com/playfultechnology/arduino-rfid-MFRC522'],
  ['NRF24L01 — پایه‌ها و نقشه اتصال SPI (PDF)','https://arduino.ah-oui.org/user_docs/dos11/NRF24L01-tutorial.pdf'],
  ['GPS NEO-6M — اتصال سریال و راهنمای پایه‌ها','https://lastminuteengineers.com/neo6m-gps-arduino-tutorial/']
 ]);
 if(n===69)return resourceList([
  ['LDR — راهنمای اتصال فتوسل و مدار تقسیم ولتاژ؛ SparkFun','https://learn.sparkfun.com/tutorials/photocell-hookup-guide/all'],
  ['DHT11 و LCD — راهنمای سنجش دما و نمایش داده','https://learn.adafruit.com/dht/using-a-dhtxx-sensor-with-arduino'],
  ['HC-SR04 — پروژه فاصله‌سنج با نقشه اتصال و کد','https://projecthub.arduino.cc/Isaac100/7cabe1ec-70a7-4bf8-a239-325b49b53cd4'],
  ['SG90 — نقشه اتصال سروو','assets/sg90-uno-wiring.svg'],
  ['RC522 — راهنمای اتصال RFID از طریق SPI','https://github.com/playfultechnology/arduino-rfid-MFRC522'],
  ['GPS NEO-6M — اتصال سریال و خواندن مختصات','https://lastminuteengineers.com/neo6m-gps-arduino-tutorial/'],
  ['DS3231 — اتصال ساعت RTC از طریق I2C','https://randomnerdtutorials.com/guide-for-real-time-clock-rtc-module-with-arduino-ds1307-and-ds3231/'],
  ['L298N — کنترل دو موتور و سیم‌کشی درایور','https://www.youtube.com/watch?v=dyjo_ggEtVU'],
  ['MAX7219 — ساخت نمایشگر ماتریسی و اتصال SPI','https://www.makerguides.com/max7219-led-dot-matrix-display-arduino-tutorial/']
 ]);
 if(n>=76&&n<=79)return resourceList([
  ['نرم‌افزار Arduinotion — صفحه رسمی Google Play','https://play.google.com/store/apps/details?id=com.silikondagi.arduinotion'],
  ['شروع پروژه Arduino Uno در Wokwi','https://wokwi.com/projects/new/arduino-uno'],
  ['راهنمای قطعه شستی فشاری Wokwi و نام پایه‌ها','https://docs.wokwi.com/parts/wokwi-pushbutton'],
  ['مستندات رسمی Arduino — پایه‌های دیجیتال و INPUT_PULLUP','https://docs.arduino.cc/learn/microcontrollers/digital-pins/'],
  ['مستندات رسمی Wokwi — شبیه‌ساز و قطعات','https://docs.wokwi.com/'],
  ['فایل‌های کامل پروژه ۰۱ در مخزن آموزشی','https://github.com/jalil14ms-star/arduino-course/tree/main/projects/01-led-pushbutton'],
  ['کد کامل sketch.ino پروژه ۰۱','https://github.com/jalil14ms-star/arduino-course/blob/main/projects/01-led-pushbutton/sketch.ino'],
  ['نقشه diagram.json پروژه ۰۱ برای Wokwi','https://github.com/jalil14ms-star/arduino-course/blob/main/projects/01-led-pushbutton/diagram.json'],
  ['شماتیک فنی مدار LED و شستی','assets/led-button-wiring.svg']
 ]);
 return '';
}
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
 breadboardResistors:'https://upload.wikimedia.org/wikipedia/commons/d/df/Breadboard_and_resistors.jpg',
 digitalScope:'https://upload.wikimedia.org/wikipedia/commons/e/ed/Digital_Oscilloscope.jpg',
 squareWaveScope:'https://upload.wikimedia.org/wikipedia/commons/2/2d/Oscilloscope_sine_square.jpg',
 logicBreadboard:'https://upload.wikimedia.org/wikipedia/commons/0/09/Breadboard.jpg',
 pushButton:'https://upload.wikimedia.org/wikipedia/commons/f/f5/Arduino_push_button-1.jpg',
 pullResistor:'https://upload.wikimedia.org/wikipedia/commons/b/b6/Header_Connecter.JPG',
 unoA:'https://upload.wikimedia.org/wikipedia/commons/c/ce/Arduino_Uno_R3.JPG',
 unoB:'https://upload.wikimedia.org/wikipedia/commons/1/12/Arduino_uno_r3.jpg',
 unoC:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Arduino_Uno_Rev3_with_Atmega328P.jpg/3840px-Arduino_Uno_Rev3_with_Atmega328P.jpg',
 unoD:'https://upload.wikimedia.org/wikipedia/commons/4/4e/Arduino_Uno_R3_development_board_01.jpg',
 electronicsWorkbench:'https://upload.wikimedia.org/wikipedia/commons/7/7a/Electronics_workbench.jpg',
 solderingWorkbench:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Soldering_workbench.jpg/1280px-Soldering_workbench.jpg',
 dcSupply:'https://upload.wikimedia.org/wikipedia/commons/f/fa/Tektronix_CPS250_DC_Supply.jpg',
 arduinoRobotBottom:'https://upload.wikimedia.org/wikipedia/commons/4/48/Arduino_Robot_Bottom1.jpg',
 arduinoRobotTop:'https://upload.wikimedia.org/wikipedia/commons/5/51/Arduino_Robot_Top.jpg',
 arduinoRobotSide:'https://upload.wikimedia.org/wikipedia/commons/d/d4/Arduino_Robot_%286100493916%29.jpg',
 arduinoBreadboard:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Arduino_and_Bread_Board.jpg/1280px-Arduino_and_Bread_Board.jpg',
 integratedCircuit:'https://upload.wikimedia.org/wikipedia/commons/9/97/Integrated_Circuit.jpg',
 microcontrollerClose:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Microcontroller_CloseUp.jpg/960px-Microcontroller_CloseUp.jpg',
 ideV2:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Arduino_ide_v2_blink_screenshot.png/1280px-Arduino_ide_v2_blink_screenshot.png',
 ideBlank:'https://upload.wikimedia.org/wikipedia/commons/0/0c/IDEblank.jpg',
 ideLegacy:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Arduino_IDE_-_v0011_Alpha.png/250px-Arduino_IDE_-_v0011_Alpha.png',
 hc05Setup:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Arduino_UNO_%2B_HC-SR04_%2B_HC_05_%2B_breadboard_-_side_view_00.jpg/1280px-Arduino_UNO_%2B_HC-SR04_%2B_HC_05_%2B_breadboard_-_side_view_00.jpg',
 rtcModule:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/DS3231_based_RTC_module.jpg/1280px-DS3231_based_RTC_module.jpg',
 sensorShield:'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/HW-857.jpg/1280px-HW-857.jpg'
};
const artBySlide={
 1:'logicGate',2:'digitalScope',3:'logicGate',4:'digitalScope',5:'squareWaveScope',
 6:'pushButton',7:'pushButton',8:'pullup-pulldown-circuits.svg',9:'breadboardCircuit',
 10:'breadboardResistors',11:'breadboardCircuit',12:'gate-not.svg',13:'gate-and.svg',
 14:'gate-or.svg',15:'gate-nand.svg',16:'gate-nor.svg',17:'gate-xor.svg',18:'gate-xnor.svg',
 19:'74hc08-pinout.svg',20:'ttl-cmos-comparison.svg',21:'gate-and.svg',22:'gate-and.svg',
 23:'flipflop-sr.svg',24:'flipflop-d.svg',25:'flipflop-jk.svg',26:'74hc74-pinout.svg',
 27:'flipflop-t.svg',28:'uno',29:'electronicsWorkbench',30:'unoA',31:'arduinoBreadboard',
 32:'arduinoRobotBottom',33:'arduinoRobotTop',34:'mega',35:'nano',36:'mega',37:'unoB',
 38:'unoC',39:'unoD',40:'uno-digital-pins.svg',41:'uno-pwm-pins.svg',42:'uno-analog-pins.svg',
 43:'uno-comms-pins.svg',44:'uno-power-pins.svg',45:'integratedCircuit',46:'microcontrollerClose',
 47:'unoA',48:'breadboard',49:'breadboard',50:'led',51:'dcSupply',52:'solderingWorkbench',
 53:'uno-led-schematic.svg',54:'ideV2',55:'ideBlank',56:'simulator-workflow.svg',
 57:'compiler-flow.svg',58:'debugger-flow.svg',59:'bootloader-flow.svg',60:'ideLegacy',
 61:'dht',62:'lcd',63:'hc05Setup',64:'servo',65:'rtcModule',66:'sensorShield',
 67:'ultrasonic',68:'l298n-uno-wiring.svg',69:'arduinoRobotSide',70:'arduinoBreadboard',
 71:'solderingWorkbench',72:'integratedCircuit',73:'ideV2',74:'arduinoRobotTop',75:'electronicsWorkbench',76:'led-button-wiring.svg',77:'arduino-workflow.svg',78:'led-button-wiring.svg',79:'project-testing-flow.svg'
};
function art(n){const k=artBySlide[n];return photo[k]||'assets/'+(k||'workbench.svg');}
function isPhoto(n){return !!photo[artBySlide[n]];}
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
  if(lines[i].startsWith('```')){
   i++;const code=[];while(i<lines.length&&!lines[i].startsWith('```')){code.push(lines[i]);i++;}
   if(i<lines.length)i++;
   out+='<pre class="lesson-code"><code>'+esc(code.join('\n'))+'</code></pre>';continue;
  }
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
 const imageItems=Array.isArray(s.images)&&s.images.length?s.images:[{src:art(s.number),caption:isPhoto(s.number)?'عکس مرجع؛ مشخصات عکاس و مجوز در صفحه اعتبار تصاویر آمده است':'شماتیک یا تصویر آموزشی مرتبط با این بخش'}];
 const gallery='<div class="lesson-gallery">'+imageItems.map(item=>'<figure class="lesson-figure"><img src="'+esc(item.src)+'" alt="'+esc(item.caption||s.title)+'" loading="lazy"><figcaption>'+esc(item.caption||s.title)+'</figcaption></figure>').join('')+'</div>';
 body.innerHTML=gallery+technicalRef(s.number)+renderBody(s.body);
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
fetch('content.json?v=20261219-01',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status+' هنگام دریافت content.json');const type=r.headers.get('content-type')||'';if(!type.includes('json'))throw new Error('پاسخ سرور JSON نیست: '+type);return r.json()}).then(data=>{
 allSlides=data.slides;groups=data.groups;render(groups);
 document.querySelector('.hero-meta').innerHTML='<span>'+groups.length+' فصل آموزشی</span><span>'+allSlides.length+' بخش محتوایی</span><span>مناسب هنرجویان</span>';
}).catch(err=>{grid.innerHTML='<p class="load-error">بارگذاری محتوا انجام نشد. صفحه را دوباره بارگذاری کنید.</p>';console.error(err)});
