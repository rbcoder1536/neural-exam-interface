const data = [
  {
    q: "HTML STANDS FOR?",
    o: ["HYPERTEXT MARKUP LANGUAGE", "HIGH TEXT", "HYPER TOOL", "NONE"],
    a: 0,
  },
  {
    q: "CSS IS USED FOR?",
    o: ["LOGIC", "STYLING", "DATABASE", "SERVER"],
    a: 1,
  },
  { q: "SQL IS A?", o: ["LANGUAGE", "FRAMEWORK", "IDE", "OS"], a: 0 },
  { q: "JS IS?", o: ["SCRIPTING", "MARKUP", "DATABASE", "COMPILER"], a: 0 },
];

let i = 0,
  score = 0,
  time = 90;
let violations = 0;
const MAX_VIOLATIONS = 3;

user.innerText = "USER: " + localStorage.getItem("user");

function load() {
  question.innerText = data[i].q;
  options.innerHTML = "";
  data[i].o.forEach((opt, idx) => {
    const b = document.createElement("button");
    b.innerText = opt;
    b.className = "opt";
    b.onclick = () => choose(idx);
    options.appendChild(b);
  });
  progress.style.width = `${(i / data.length) * 100}%`;
}

function choose(x) {
  if (x === data[i].a) score++;
  i++;
  if (i < data.length) load();
  else end("COMPLETED");
}

function end(reason) {
  localStorage.setItem(
    "result",
    JSON.stringify({
      score,
      total: data.length,
      percent: Math.round((score / data.length) * 100),
      reason,
    })
  );
  location.href = "result.html";
}

/* ⏱ TIMER */
setInterval(() => {
  time--;
  timer.innerText = "TIME: " + time;
  if (time <= 0) end("TIME UP");
}, 1000);

/* 🚨 ANTI TAB SWITCH SYSTEM */
document.addEventListener("visibilitychange", () => {
  if (document.hidden) violationDetected();
});

window.addEventListener("blur", () => {
  violationDetected();
});

function violationDetected() {
  violations++;
  const warn = document.getElementById("warning");
  warn.classList.remove("hidden");
  warn.innerText = `⚠ TAB SWITCH DETECTED (${violations}/${MAX_VIOLATIONS})`;
  warn.classList.add("shake");

  setTimeout(() => warn.classList.remove("shake"), 300);

  if (violations >= MAX_VIOLATIONS) {
    end("AUTO-SUBMITTED (CHEATING DETECTED)");
  }
}

load();
