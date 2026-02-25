function toggleTheme(){
document.body.classList.toggle("dark");
}

function login(){
showSection("menuPage");
}

function showSection(id){
document.querySelectorAll("section").forEach(sec=>sec.classList.add("hidden"));
document.getElementById(id).classList.remove("hidden");
}

function goMenu(){
showSection("menuPage");
}

/* QUIZ QUESTIONS */
const quiz=[
{q:"2+2=?",a:["3","4","5"],c:1},
{q:"Sun rises in?",a:["West","East","North"],c:1},
{q:"Color of sky?",a:["Blue","Red","Green"],c:0},
{q:"5*2=?",a:["10","5","2"],c:0},
{q:"Capital of India?",a:["Delhi","Mumbai","Goa"],c:0},
{q:"HTML stands for?",a:["Hyper Text Markup Language","Hot Mail","How to Make"],c:0},
{q:"Water formula?",a:["H2O","CO2","O2"],c:0},
{q:"Fastest animal?",a:["Cheetah","Lion","Dog"],c:0},
{q:"Earth is?",a:["Planet","Star","Moon"],c:0},
{q:"1 byte=?",a:["8 bits","16 bits","4 bits"],c:0},

{q:"You feel sad what helps?",a:["Talk to friend","Ignore","Sleep only"],c:0},
{q:"Deep breathing helps?",a:["Stress","Anger more","Nothing"],c:0},
{q:"Meditation improves?",a:["Focus","Stress","Nothing"],c:0},
{q:"Exercise improves?",a:["Mood","Anger","Sleep only"],c:0},
{q:"Talking reduces?",a:["Stress","Energy","Health"],c:0},

{q:"Largest planet?",a:["Jupiter","Earth","Mars"],c:0},
{q:"National animal India?",a:["Tiger","Lion","Dog"],c:0},
{q:"Fastest bird?",a:["Falcon","Crow","Eagle"],c:0},
{q:"Ocean largest?",a:["Pacific","Indian","Atlantic"],c:0},
{q:"Gas we breathe?",a:["Oxygen","Nitrogen","CO2"],c:0}
];

let index=0,score=0;

function loadQuestion(){
const q=quiz[index];
document.getElementById("question").innerText=q.q;
const ans=document.getElementById("answers");
ans.innerHTML="";
q.a.forEach((opt,i)=>{
const btn=document.createElement("button");
btn.innerText=opt;
btn.className="main-btn";
btn.onclick=()=>checkAnswer(i);
ans.appendChild(btn);
});
document.getElementById("progress").innerText=`${index+1}/20`;
}

function checkAnswer(i){
if(i===quiz[index].c){
score++;
document.body.classList.add("correct");
setTimeout(()=>document.body.classList.remove("correct"),500);
}
}

function nextQuestion(){
index++;
if(index>=quiz.length){
document.getElementById("resultText").innerText=`Score ${score}/20`;
showSection("resultPage");
}else loadQuestion();
}

showSection("loginPage");
loadQuestion();

/* MOTIVATION */
const motivation=[
{t:"Believe in yourself!",img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"},
{t:"You are stronger than you think.",img:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"},
{t:"Keep going!",img:"https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d"}
];

function newMotivation(){
const m=motivation[Math.floor(Math.random()*motivation.length)];
document.getElementById("motivationText").innerText=m.t;
document.getElementById("motivationImg").src=m.img;
}

newMotivation();

/* CHAT */
function sendMessage(){
const input=document.getElementById("userInput").value;
const box=document.getElementById("chatBox");

let reply="I am here for you 😊";

if(input.includes("sad")) reply="It's okay to feel sad 💙";
if(input.includes("stress")) reply="Take deep breaths 🧘";

box.innerHTML+=`<p>You: ${input}</p><p>AI: ${reply}</p>`;
}