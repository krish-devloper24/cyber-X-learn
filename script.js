function showTask() {
  alert("Today's Task: Learn about Password Security and create a strong password example.");
}

function startQuiz() {
  let answer = prompt("Question: What tool is used for network scanning?\n(a) Photoshop\n(b) Nmap\n(c) Excel");

  if (answer.toLowerCase() === "b" || answer.toLowerCase() === "nmap") {
    document.getElementById("quiz-result").innerHTML = "✅ Correct! Nmap is used for network scanning.";
  } else {
    document.getElementById("quiz-result").innerHTML = "❌ Wrong! Correct answer is Nmap.";
  }
}