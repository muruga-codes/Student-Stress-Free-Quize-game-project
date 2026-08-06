/* ============ THEME ============ */
function toggleTheme(){
  document.body.classList.toggle("dark");
}

/* ============ AUTH ============ */
const users = [
  { email: "guest@quizmaster.fun", password: "Guest#123", name: "Guest" }
];

function switchTab(tab){
  const loginBtn = document.getElementById("loginTabBtn");
  const signupBtn = document.getElementById("signupTabBtn");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if(tab === "login"){
    loginBtn.classList.add("active");
    signupBtn.classList.remove("active");
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
  }else{
    signupBtn.classList.add("active");
    loginBtn.classList.remove("active");
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  }
}

function randomDigits(n){
  let s = "";
  for(let i=0;i<n;i++) s += Math.floor(Math.random()*10);
  return s;
}

function signup(){
  const nameInput = document.getElementById("signupName");
  const rawName = nameInput.value.trim();
  const safeName = (rawName || "player").toLowerCase().replace(/[^a-z0-9]/g,"");
  const digits = randomDigits(4);
  const email = `${safeName}${digits}@quizmaster.fun`;
  const symbols = ["!","#","$","%","*"];
  const symbol = symbols[Math.floor(Math.random()*symbols.length)];
  const password = `Play${digits}${symbol}`;

  users.push({ email, password, name: rawName || "Player" });

  document.getElementById("credsName").innerText = rawName || "Player";
  document.getElementById("credsEmail").innerText = email;
  document.getElementById("credsPassword").innerText = password;
  document.getElementById("credsBox").classList.remove("hidden");

  document.getElementById("loginEmail").value = email;
  document.getElementById("loginPassword").value = password;

  mascotSay("Yay! Your account is ready!", "excited");
}

function login(){
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const errorEl = document.getElementById("loginError");
  const card = document.querySelector(".login-card");

  const match = users.find(u => u.email === email && u.password === password);

  if(!match){
    errorEl.innerText = "Hmm, that email or password doesn't match. Try Sign Up if you're new!";
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    mascotSay("Oops, let's try that again", "sad");
    return;
  }

  errorEl.innerText = "";
  document.getElementById("welcomeText").innerText = `Welcome, ${match.name}! 🎮`;
  showSection("menuPage");
  mascotSay(`Great to see you, ${match.name}!`, "excited");
}

/* ============ NAVIGATION ============ */
function showSection(id){
  document.querySelectorAll("section").forEach(sec=>sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  if(id === "achievementsPage") renderAchievements();
}

function goMenu(){
  showSection("menuPage");
}

/* ============ MASCOT (original anime-style chibi, SVG-driven expressions) ============ */
let mascotTimer = null;

function setMascotEyes(state){
  const eyes = document.getElementById("mascotEyes");
  if(state === "excited"){
    eyes.innerHTML = `
      <path d="M60,110 Q70,96 80,110" stroke="#3a2a1a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M120,110 Q130,96 140,110" stroke="#3a2a1a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }else if(state === "sad"){
    eyes.innerHTML = `
      <ellipse cx="70" cy="110" rx="9" ry="11" fill="#3a2a1a"/>
      <ellipse cx="130" cy="110" rx="9" ry="11" fill="#3a2a1a"/>
      <path d="M58,94 Q70,88 83,96" stroke="#3a2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M117,96 Q130,88 142,94" stroke="#3a2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }else{
    eyes.innerHTML = `
      <ellipse cx="70" cy="108" rx="10" ry="12" fill="#3a2a1a"/>
      <ellipse cx="130" cy="108" rx="10" ry="12" fill="#3a2a1a"/>
      <circle cx="73" cy="103" r="3" fill="white"/>
      <circle cx="133" cy="103" r="3" fill="white"/>`;
  }
}

function setMascotExpression(state){
  const svg = document.getElementById("mascotSvg");
  const mouth = document.getElementById("mascotMouth");
  const sparkles = document.getElementById("mascotSparkles");

  svg.classList.remove("excited","sad");
  sparkles.classList.remove("show");

  setMascotEyes(state);

  if(state === "excited"){
    svg.classList.add("excited");
    mouth.setAttribute("d","M76,142 Q100,170 124,142");
    sparkles.classList.add("show");
  }else if(state === "sad"){
    svg.classList.add("sad");
    mouth.setAttribute("d","M84,156 Q100,144 116,156");
  }else{
    mouth.setAttribute("d","M84,146 Q100,156 116,146");
  }
}

function mascotSay(message, mood){
  const bubble = document.getElementById("speechBubble");
  setMascotExpression(mood || "neutral");
  bubble.innerText = message;
  bubble.classList.add("show");

  clearTimeout(mascotTimer);
  mascotTimer = setTimeout(()=>{
    bubble.classList.remove("show");
    setMascotExpression("neutral");
  }, 2600);
}

const praiseLines = [
  "You are correct! 🎯",
  "Correct! You're on fire 🔥",
  "Yes! Nailed it 🎯",
  "Boom! Great answer 💪",
  "That's the one! ✨"
];
const encourageLines = [
  "So close! Keep going 💜",
  "No worries, next one's yours 🌱",
  "Good try! Onward 🚀",
  "That's okay, learning counts too 📘"
];

/* ============ CATEGORIES & QUIZ (10 tricky questions each) ============ */
const categories = [
  {
    id: "general",
    name: "General Knowledge",
    icon: "🧠",
    cssClass: "cat-general",
    questions: [
      {q:"Which is heavier: 1kg of feathers or 1kg of steel?", a:["Feathers","Steel","They weigh the same"], c:2},
      {q:"How many months have 28 days?", a:["1","6","All 12"], c:2},
      {q:"2 + 2 × 2 = ?", a:["8","6","4"], c:1},
      {q:"What is the capital of Australia?", a:["Sydney","Canberra","Melbourne"], c:1},
      {q:"What can you catch but never throw?", a:["A ball","A cold","A fish"], c:1},
      {q:"You have 3 apples and take away 2. How many do YOU have?", a:["1","2","3"], c:1},
      {q:"HTML stands for?", a:["Hyper Text Markup Language","Hot Mail","How To Make"], c:0},
      {q:"What has a head and a tail but no body?", a:["A snake","A coin","A comet"], c:1},
      {q:"1 byte = ?", a:["8 bits","16 bits","4 bits"], c:0},
      {q:"Which country lies in both Europe and Asia?", a:["France","Japan","Turkey"], c:2}
    ]
  },
  {
    id: "science",
    name: "Science & Nature",
    icon: "🔬",
    cssClass: "cat-science",
    questions: [
      {q:"Sound travels fastest through a...", a:["Gas (like air)","Liquid","Solid"], c:2},
      {q:"Do all fish breathe using gills?", a:["Yes, always","No, some breathe air","Only in the ocean"], c:1},
      {q:"Which planet is known as the Red Planet?", a:["Mars","Venus","Jupiter"], c:0},
      {q:"At high altitude, water boils at a...", a:["Higher temperature","Lower temperature","The same temperature"], c:1},
      {q:"A shadow forms because light is...", a:["Bent","Blocked","Multiplied"], c:1},
      {q:"Plants absorb which gas for photosynthesis?", a:["Oxygen","Carbon dioxide","Nitrogen"], c:1},
      {q:"Diamond and pencil graphite are both made of...", a:["Carbon","Silicon","Iron"], c:0},
      {q:"Which of these is NOT a mammal?", a:["Whale","Dolphin","Shark"], c:2},
      {q:"The sun rises in the east and sets in the...", a:["North","West","South"], c:1},
      {q:"Who typically has more bones?", a:["An adult","A baby","Both have the same"], c:1}
    ]
  },
  {
    id: "wellness",
    name: "Wellness & Calm",
    icon: "💆",
    cssClass: "cat-wellness",
    questions: [
      {q:"Best immediate response to sudden stress?", a:["Hold your breath","Take slow deep breaths","Skip a meal"], c:1},
      {q:"What's the healthiest way to handle strong feelings?", a:["Bottle them up","Talk about them","Pretend they don't exist"], c:1},
      {q:"Which of these is NOT a healthy coping method?", a:["Deep breathing","Bottling up emotions","Talking to a friend"], c:1},
      {q:"How much sleep do most students need per night?", a:["4–5 hours","7–9 hours","12+ hours"], c:1},
      {q:"Does a short walk outside help reduce stress?", a:["Yes, it genuinely helps","No, it never helps","Only at midnight"], c:0},
      {q:"A calming technique many people use is called...", a:["4-7-8 breathing","Holding your breath as long as possible","Breathing very fast"], c:0},
      {q:"Best way to handle exam anxiety?", a:["Cram all night","Prepare a little each day","Avoid studying entirely"], c:1},
      {q:"Multitasking while studying usually leads to...", a:["Better focus","More mistakes and slower learning","No real difference"], c:1},
      {q:"Which snack supports sustained focus better?", a:["Nuts and fruit","Sugary candy","Energy drink alone"], c:0},
      {q:"Journaling your thoughts mainly helps you...", a:["Waste time","Process emotions","Increase stress"], c:1}
    ]
  },
  {
    id: "fun",
    name: "Fun Trivia",
    icon: "🎉",
    cssClass: "cat-fun",
    questions: [
      {q:"What has keys but can't open a single lock?", a:["A map","A piano","A door"], c:1},
      {q:"What gets wetter the more it dries?", a:["A towel","A sponge","The rain"], c:0},
      {q:"I speak without a mouth and hear without ears. What am I?", a:["A ghost","An echo","A phone"], c:1},
      {q:"The more you take, the more you leave behind. What am I?", a:["Time","Footsteps","Memories"], c:1},
      {q:"What has to be broken before you can use it?", a:["A promise","An egg","A rule"], c:1},
      {q:"\"His father is my father's son, but I have no brothers.\" Who is he to me?", a:["My father","My son","My cousin"], c:1},
      {q:"Which weighs more: 2kg of cotton or 1kg of iron?", a:["The cotton","The iron","They're equal"], c:0},
      {q:"How many letters are in the word \"alphabet\"?", a:["26","8","24"], c:1},
      {q:"What can travel around the world while staying in a corner?", a:["A stamp","A shadow","A coin"], c:0},
      {q:"Forward I am heavy, backward I am not. What word am I?", a:["Ton","Pot","Net"], c:0}
    ]
  }
];

let currentCategory = null;
let index = 0, score = 0;

// Session-only progress tracking for the Achievements page
const achievements = {};

function renderCategoryGrid(){
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = "";
  categories.forEach(cat=>{
    const btn = document.createElement("button");
    btn.className = `cat-card ${cat.cssClass}`;
    btn.innerHTML = `<span class="emoji">${cat.icon}</span>${cat.name}<small>${cat.questions.length} questions</small>`;
    btn.onclick = () => selectCategory(cat.id);
    grid.appendChild(btn);
  });
}

function selectCategory(id){
  currentCategory = categories.find(c => c.id === id);
  index = 0;
  score = 0;
  showSection("quizPage");
  document.getElementById("quizBadge").innerText = `${currentCategory.icon} ${currentCategory.name}`;
  document.getElementById("quizBadge").style.background =
    getComputedStyle(document.body).getPropertyValue("--primary");
  loadQuestion();
}

function loadQuestion(){
  const q = currentCategory.questions[index];
  document.getElementById("question").innerText = q.q;

  const ans = document.getElementById("answers");
  ans.innerHTML = "";
  q.a.forEach((opt,i)=>{
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.className = "main-btn";
    btn.onclick = () => checkAnswer(i, btn);
    ans.appendChild(btn);
  });

  const total = currentCategory.questions.length;
  document.getElementById("progress").innerText = `Question ${index+1} of ${total}`;
  document.getElementById("progressFill").style.width = `${(index/total)*100}%`;
  document.getElementById("nextBtn").disabled = true;
}

function checkAnswer(i, btnEl){
  const q = currentCategory.questions[index];
  const allButtons = document.querySelectorAll("#answers .main-btn");
  allButtons.forEach(b => b.disabled = true);

  if(i === q.c){
    score++;
    btnEl.classList.add("correct-answer");
    document.body.classList.add("correct");
    setTimeout(()=>document.body.classList.remove("correct"),500);
    mascotSay(praiseLines[Math.floor(Math.random()*praiseLines.length)], "excited");
  }else{
    btnEl.classList.add("wrong-answer");
    allButtons[q.c].classList.add("correct-answer");
    mascotSay(encourageLines[Math.floor(Math.random()*encourageLines.length)], "sad");
  }

  document.getElementById("nextBtn").disabled = false;
}

function nextQuestion(){
  index++;
  const total = currentCategory.questions.length;
  if(index >= total){
    document.getElementById("progressFill").style.width = "100%";
    const pct = Math.round((score/total)*100);

    // record best score for this category
    const prevBest = achievements[currentCategory.id]?.percent || 0;
    if(pct >= prevBest){
      achievements[currentCategory.id] = { percent: pct, badge: badgeForPercent(pct) };
    }

    document.getElementById("resultText").innerText = `${currentCategory.name}: ${score}/${total} (${pct}%)`;
    document.getElementById("resultSub").innerText =
      pct >= 80 ? "Amazing work! You're a quiz champion." :
      pct >= 50 ? "Solid effort — try another category!" :
      "Nice try! Every round is good practice.";
    document.getElementById("resultEmoji").innerText = pct >= 80 ? "🏆" : pct >= 50 ? "🎉" : "🌱";
    showSection("resultPage");
    mascotSay(pct >= 80 ? "You crushed it! 🏆" : "Great effort out there!", pct >= 50 ? "excited" : "neutral");
  }else{
    loadQuestion();
  }
}

function badgeForPercent(pct){
  if(pct >= 90) return { emoji: "🥇", label: "Gold" };
  if(pct >= 70) return { emoji: "🥈", label: "Silver" };
  if(pct >= 50) return { emoji: "🥉", label: "Bronze" };
  return null;
}

/* ============ ACHIEVEMENTS PAGE ============ */
function renderAchievements(){
  const grid = document.getElementById("achieveGrid");
  grid.innerHTML = "";
  categories.forEach(cat=>{
    const record = achievements[cat.id];
    const card = document.createElement("div");
    if(record && record.badge){
      card.className = "achieve-card";
      card.innerHTML = `
        <div class="badge-emoji">${record.badge.emoji}</div>
        <div class="achieve-name">${cat.name}</div>
        <div class="achieve-status">${record.badge.label} · ${record.percent}%</div>`;
    }else{
      card.className = "achieve-card locked";
      card.innerHTML = `
        <div class="badge-emoji">🔒</div>
        <div class="achieve-name">${cat.name}</div>
        <div class="achieve-status">Not attempted yet</div>`;
    }
    grid.appendChild(card);
  });
}

/* ============ MOTIVATION (original anime-style characters) ============ */
function avatarSVG(hair, skin){
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <path d="M38,92 Q28,18 100,14 Q172,18 162,92 Q150,58 100,53 Q50,58 38,92 Z" fill="${hair}"/>
    <circle cx="100" cy="112" r="66" fill="${skin}"/>
    <path d="M34,96 L54,44 L70,82 L86,32 L100,78 L114,32 L130,82 L146,44 L166,96 Q100,58 34,96 Z" fill="${hair}"/>
    <ellipse cx="64" cy="132" rx="11" ry="6" fill="#FF8FA3" opacity="0.55"/>
    <ellipse cx="136" cy="132" rx="11" ry="6" fill="#FF8FA3" opacity="0.55"/>
    <ellipse cx="70" cy="108" rx="10" ry="12" fill="#3a2a1a"/>
    <ellipse cx="130" cy="108" rx="10" ry="12" fill="#3a2a1a"/>
    <circle cx="73" cy="103" r="3" fill="white"/>
    <circle cx="133" cy="103" r="3" fill="white"/>
    <path d="M84,146 Q100,158 116,146" stroke="#3a2a1a" stroke-width="5" fill="none" stroke-linecap="round"/>
  </svg>`;
}

// Original characters made for Quiz Master, with original quotes (not from any existing show).
const characters = [
  { name:"Haru", hair:"#6C5CE7", skin:"#FFE0C2", quotes:[
    "Every sunrise is a fresh chance to try again.",
    "Small effort today still counts as real progress." ] },
  { name:"Sora", hair:"#3FC1B0", skin:"#FFE0C2", quotes:[
    "The sky doesn't worry about tomorrow's clouds — neither should you.",
    "Even on cloudy days, you're still moving forward." ] },
  { name:"Yuki", hair:"#FF8FA3", skin:"#FFEAD9", quotes:[
    "Even snowflakes fall slowly. There's no rush to bloom.",
    "Rest is allowed. You're not behind." ] },
  { name:"Ren", hair:"#FFC94A", skin:"#FFE0C2", quotes:[
    "A calm heart solves problems a racing one can't.",
    "Breathe first, then begin." ] },
  { name:"Mika", hair:"#9B8CFF", skin:"#FFEAD9", quotes:[
    "Small steps still cross mountains.",
    "You don't need to see the whole staircase to take the first step." ] },
  { name:"Kenji", hair:"#5CD6C4", skin:"#FFE0C2", quotes:[
    "Rest is not the opposite of progress — it's part of it.",
    "A tired mind deserves kindness too." ] }
];

function renderMotivationGrid(){
  const grid = document.getElementById("motivationGrid");
  grid.innerHTML = "";
  characters.forEach((char, idx)=>{
    const card = document.createElement("div");
    card.className = "char-card";
    const quoteIndex = 0;
    card.innerHTML = `
      ${avatarSVG(char.hair, char.skin)}
      <div class="char-name">${char.name}</div>
      <div class="char-quote" id="quote-${idx}">"${char.quotes[quoteIndex]}"</div>
      <div class="char-tap">tap for another thought</div>`;
    card.dataset.quoteIndex = quoteIndex;
    card.onclick = () => cycleQuote(idx, card);
    grid.appendChild(card);
  });
}

function cycleQuote(idx, card){
  const char = characters[idx];
  let current = parseInt(card.dataset.quoteIndex, 10);
  current = (current + 1) % char.quotes.length;
  card.dataset.quoteIndex = current;
  document.getElementById(`quote-${idx}`).innerText = `"${char.quotes[current]}"`;
}

/* ============ CHAT ============ */
function sendMessage(){
  const inputEl = document.getElementById("userInput");
  const input = inputEl.value.trim();
  if(!input) return;
  const box = document.getElementById("chatBox");

  const reply = input;

  box.innerHTML += `<p class="from-user">You: ${escapeHtml(input)}</p><p class="from-ai">AI: ${escapeHtml(reply)}</p>`;
  box.scrollTop = box.scrollHeight;
  inputEl.value = "";
}

function escapeHtml(str){
  const div = document.createElement("div");
  div.innerText = str;
  return div.innerHTML;
}

/* ============ INIT ============ */
renderCategoryGrid();
renderMotivationGrid();
setMascotExpression("neutral");
showSection("loginPage");
