let qn = [
  { q:"What is DevOps?", opt:["A programming language","A software tool","A combination of development and operations practices","A database"], ans:2 },
  { q:"What is the main goal of DevOps?", opt:["Increase manual work","Faster and reliable software delivery","Only testing","Only coding"], ans:1 },
  { q:"What does CI stand for?", opt:["Continuous Integration","Code Integration","Continuous Input","Code Inspection"], ans:0 },
  { q:"What does CD stand for?", opt:["Continuous Deployment / Delivery","Code Development","Continuous Debugging","Code Delivery only"], ans:0 },
  { q:"Which tool is used for version control?", opt:["Excel","Git","Word","PowerPoint"], ans:1 },
  { q:"What is a DevOps pipeline?", opt:["Water pipe","Sequence of automated steps in software delivery","Coding language","Storage system"], ans:1 },
  { q:"What is Infrastructure as Code (IaC)?", opt:["Writing hardware manually","Managing infrastructure using code","Writing test cases","Debugging"], ans:1 },
  { q:"What is containerization?", opt:["Storing files","Packaging application with dependencies","Deleting data","Testing only"], ans:1 },
  { q:"Which tool is used for CI/CD automation?", opt:["Jenkins","Photoshop","Excel","Chrome"], ans:0 },
  { q:"What is Kubernetes used for?", opt:["Writing code","Managing containers","Editing images","Email sending"], ans:1 }
];

let i = 0, score = 0, time = 60;
let userAnswers = [];

function loadQ(){
  let q = qn[i];
  document.getElementById("question").innerText = q.q;

  q.opt.forEach((o, idx) => {
    document.getElementById("o"+idx).innerText = o;
  });

  updateBar();
}

function next(){
  let selected = null;

  document.getElementsByName("ans").forEach(a => {
    if(a.checked) selected = parseInt(a.value);
    a.checked = false;
  });

  userAnswers.push(selected);

  if(selected === qn[i].ans){
    score++;
  }

  i++;

  if(i < qn.length) loadQ();
  else finish();
}

function updateBar(){
  let percent = (i / qn.length) * 100;
  document.getElementById("bar").style.width = percent + "%";
}

function timer(){
  let t = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = "Time: " + time;

    if(time === 0){
      clearInterval(t);
      finish();
    }
  }, 1000);
}

function finish(){
  showResult();
}

function restart(){
  location.reload();
}

function logout(){
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

function showResult(){
  let percent = Math.round((score / qn.length) * 100);
  let result = percent >= 50 ? "✅ Pass" : "❌ Fail";

  let review = "<h3>📘 Answer Review</h3>";

  qn.forEach((q, idx) => {
    let userAns = userAnswers[idx];
    let correctAns = q.ans;
    let isCorrect = userAns === correctAns;

    review += `
      <p><b>Q${idx+1}: ${q.q}</b></p>
      <p class="${isCorrect ? 'correct' : 'wrong'}">
        Your Answer: ${userAns !== null ? q.opt[userAns] : "Not Answered"}
      </p>
      <p class="correct">Correct Answer: ${q.opt[correctAns]}</p>
      <hr>
    `;
  });

  document.getElementById("quizBox").innerHTML =
    `<h2>🎉 Your Score: ${score}/${qn.length}</h2>
     <h3>📊 Percentage: ${percent}%</h3>
     <h3>${result}</h3>
     ${review}
     <button onclick="restart()">Restart</button>
     <button onclick="logout()">Logout</button>`;
}

loadQ();
timer();