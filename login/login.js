const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"01ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];

for(let i=0;i<columns;i++){
drops[i]=1;
}

function draw(){

ctx.fillStyle="rgba(0,0,0,0.05)";
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="#39ff14";
ctx.font=fontSize+"px monospace";

for(let i=0;i<drops.length;i++){

const text=
letters[Math.floor(Math.random()*letters.length)];

ctx.fillText(
text,
i*fontSize,
drops[i]*fontSize
);

if(
drops[i]*fontSize > canvas.height &&
Math.random()>0.975
){
drops[i]=0;
}

drops[i]++;
}

}

setInterval(draw,33);

function login(){

const user =
document.getElementById("username").value;

const pass =
document.getElementById("password").value;

const msg =
document.getElementById("message");

if(
user==="reza" &&
pass==="ceh2026"
){

msg.innerHTML=
"ACCESS GRANTED...";

setTimeout(()=>{
window.location.href=
"../ceh.html";
},1500);

}else{

msg.style.color="red";

msg.innerHTML=
"ACCESS DENIED";

document.querySelector(".login-box")
.animate(
[
{transform:"translateX(-10px)"},
{transform:"translateX(10px)"},
{transform:"translateX(-10px)"},
{transform:"translateX(0px)"}
],
{
duration:400
}
);

}

}