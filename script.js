let time = 0;
let timer = null;

const display = document.getElementById("display");
const lapsList = document.getElementById("laps");
const sound = document.getElementById("clickSound");

function updateDisplay(){
let hrs = Math.floor(time/3600);
let mins = Math.floor((time%3600)/60);
let secs = time%60;

display.innerText =
String(hrs).padStart(2,'0') + ":" +
String(mins).padStart(2,'0') + ":" +
String(secs).padStart(2,'0');
}

function start(){
sound.play();
if(timer) return;
timer = setInterval(()=>{
time++;
updateDisplay();
},1000);
}

function pause(){
sound.play();
clearInterval(timer);
timer=null;
}

function reset(){
sound.play();
pause();
time=0;
updateDisplay();
lapsList.innerHTML="";
localStorage.removeItem("laps");
}

function lap(){
sound.play();

let li=document.createElement("li");
li.textContent=display.innerText;
lapsList.appendChild(li);

saveLaps();
}

function saveLaps(){
let laps=[];
document.querySelectorAll("#laps li").forEach(l=>{
laps.push(l.textContent);
});
localStorage.setItem("laps",JSON.stringify(laps));
}

function loadLaps(){
let saved=JSON.parse(localStorage.getItem("laps"))||[];
saved.forEach(l=>{
let li=document.createElement("li");
li.textContent=l;
lapsList.appendChild(li);
});
}

loadLaps();

/* Keyboard Shortcuts */
document.addEventListener("keydown",(e)=>{
if(e.key==="s") start();
if(e.key==="p") pause();
if(e.key==="r") reset();
});

/* Dark Light Mode */
function toggleMode(){
document.body.classList.toggle("dark");
}

/* Theme Selector */
function changeTheme(theme){
document.body.className="";
if(theme!=="default")
document.body.classList.add(theme);
}

/* Download Lap Report */
function downloadLaps(){
let text="";
document.querySelectorAll("#laps li")
.forEach(l=> text+=l.textContent+"\n");

let blob=new Blob([text],{type:"text/plain"});
let a=document.createElement("a");
a.href=URL.createObjectURL(blob);
a.download="lap_report.txt";
a.click();
}