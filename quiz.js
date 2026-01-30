let questions = [
  {
    q: "Who is the king of Ayodhya in Ramayana?",
    options: ["Rama", "Krishna", "Arjuna", "Shiva"],
    answer: "Rama"
  },
  {
    q: "Who wrote the Mahabharata?",
    options: ["Valmiki", "Ved Vyasa", "Tulsidas", "Kalidasa"],
    answer: "Ved Vyasa"
  },
  {
    q: "Who is the wife of Lord Shiva?",
    options: ["Lakshmi", "Saraswati", "Parvati", "Radha"],
    answer: "Parvati"
  },
  {
    q: "Who lifted the Govardhan mountain?",
    options: ["Rama", "Hanuman", "Krishna", "Bheema"],
    answer: "Krishna"
  },
  {
    q: "Who is the monkey god?",
    options: ["Sugriva", "Hanuman", "Angada", "Bali"],
    answer: "Hanuman"
  },
  {
    q: "Who killed Ravana?",
    options: ["Lakshmana", "Rama", "Hanuman", "Sugriva"],
    answer: "Rama"
  },
  {
    q: "Who is the charioteer of Arjuna?",
    options: ["Bhishma", "Drona", "Krishna", "Karna"],
    answer: "Krishna"
  },
  {
    q: "Which avatar of Vishnu is half-lion?",
    options: ["Varaha", "Narasimha", "Vamana", "Parashurama"],
    answer: "Narasimha"
  },
  {
    q: "Who wrote Ramayana?",
    options: ["Ved Vyasa", "Valmiki", "Tulsidas", "Kalidasa"],
    answer: "Valmiki"
  },
  {
    q: "Who is the god of destruction?",
    options: ["Brahma", "Vishnu", "Shiva", "Indra"],
    answer: "Shiva"
  }
];

let current = 0;
let score = 0;
let shuffledOptions = [];
let answered = false;

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function loadQuestion() {
  answered = false;
  document.getElementById("feedback").innerText = "";
  document.getElementById("nextBtn").style.display = "none";

  let q = questions[current];
  document.getElementById("question").innerText = q.q;

  shuffledOptions = shuffleArray([...q.options]);

  for (let i = 0; i < 4; i++) {
    let btn = document.getElementById("opt" + i);
    btn.innerText = shuffledOptions[i];
    btn.disabled = false;
  }
}

function checkAnswer(index) {
  if (answered) return;
  answered = true;

  let selected = shuffledOptions[index];
  let correct = questions[current].answer;

  if (selected === correct) {
    score++;
    document.getElementById("feedback").innerText = "✅ Correct!";
  } else {
    document.getElementById("feedback").innerText =
      "❌ Wrong! Correct answer: " + correct;
  }

  for (let i = 0; i < 4; i++) {
    document.getElementById("opt" + i).disabled = true;
  }

  document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-box").innerHTML =
      `<h2>Quiz Finished</h2>
       <p>Your Score: ${score} / 10</p>`;
  }
}

loadQuestion();
