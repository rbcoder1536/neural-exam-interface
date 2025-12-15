const neurons = [
  {
    q: "HTML stands for?",
    o: ["HyperText Markup Language", "HighText", "HyperTool", "None"],
    a: 0,
  },
  { q: "CSS controls?", o: ["Logic", "Styling", "DB", "OS"], a: 1 },
  {
    q: "SQL is used for?",
    o: ["UI", "Animation", "Database", "Security"],
    a: 2,
  },
  { q: "JS executes in?", o: ["Browser", "Compiler", "Kernel", "SQL"], a: 0 },
];

let idx = 0;
let correct = 0;
let time = 120;
let violations = 0;
let penalty = 0;

subject.innerText = "SUBJECT: " + localStorage.getItem("subject");

function fire() {
  question.innerText = neurons[idx].q;
  choices.innerHTML = "";

  neurons[idx].o.forEach((opt, i) => {
    const b = document.createElement("div");
    b.className = "choice";
    b.innerText = opt;
    b.onclick = () => respond(i);
    choices.appendChild(b);
  });

  signal.style.width = `${(idx / neurons.length) * 100}%`;
}

function respond(x) {
  if (x === neurons[idx].a) correct++;
  idx++;
  if (idx < neurons.length) fire();
  else terminate();
}

function terminate() {
  const efficiency = Math.max(
    0,
    Math.round((correct / neurons.length) * 100 - penalty)
  );

  localStorage.setItem(
    "neuralResult",
    JSON.stringify({
      correct,
      total: neurons.length,
      efficiency,
    })
  );

  location.href = "result.html";
}

/* TIMER */
setInterval(() => {
  time--;
  timeElem = document.getElementById("time");
  timeElem.innerText = `TIME: ${time}`;
  if (time <= 0) terminate();
}, 1000);

/* 🛑 COGNITIVE STABILITY CHECK */
document.addEventListener("visibilitychange", () => {
  if (document.hidden) destabilize();
});

window.addEventListener("blur", destabilize);

function destabilize() {
  violations++;
  penalty += 10;

  warn.classList.remove("hidden");
  warn.innerText = `Instability detected (Penalty +10%)`;

  setTimeout(() => warn.classList.add("hidden"), 1200);
}

fire();
