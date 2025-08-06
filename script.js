// script.js

const startBtn = document.getElementById("startBtn");
const quizForm = document.getElementById("quizForm");
const timerEl = document.getElementById("timer");
const resultEl = document.getElementById("result");
const submitBtn = document.getElementById("submitBtn");
const nameInput = document.getElementById("fullName");
const phoneInput = document.getElementById("phoneNumber");

let timer;
let timeLeft = 10 * 60; // 10 دقیقه

const questions = [
  {
    question: "پایتخت ایران کجاست؟",
    options: ["مشهد", "تهران", "اصفهان", "شیراز"],
    answer: "تهران"
  },
  {
    question: "عدد اول کدام است؟",
    options: ["۶", "۹", "۱۱", "۱۲"],
    answer: "۱۱"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
  {
    question: "حاصل ۳ × ۴ چیست؟",
    options: ["۷", "۱۲", "۹", "۱۰"],
    answer: "۱۲"
  },
];

// نمایش سوالات
function renderQuestions() {
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.classList.add("question-block");

    const title = document.createElement("p");
    title.textContent = `${i + 1}- ${q.question}`;
    div.appendChild(title);

    q.options.forEach(option => {
      const label = document.createElement("label");
      label.innerHTML = `
        <input type="radio" name="question${i}" value="${option}">
        ${option}
      `;
      div.appendChild(label);
    });

    quizForm.appendChild(div);
  });

  submitBtn.style.display = "block";
}

// تایمر
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    timerEl.textContent = `زمان باقی‌مانده: ${m}:${s < 10 ? "0" : ""}${s}`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      submitQuiz();
    }
  }, 1000);
}

// شروع آزمون
startBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name || !phone) {
    alert("لطفاً نام و شماره موبایل را وارد کنید.");
    return;
  }

  nameInput.disabled = true;
  phoneInput.disabled = true;
  startBtn.style.display = "none";

  renderQuestions();
  startTimer();
});

// ثبت آزمون
submitBtn.addEventListener("click", () => {
  if (confirm("آیا مطمئن هستید که می‌خواهید آزمون را ثبت کنید؟")) {
    submitQuiz();
  }
});

// ارسال به Google Sheets
function submitQuiz() {
  clearInterval(timer);
  submitBtn.disabled = true;

  const formData = new FormData(quizForm);
  let score = 0;
  let correctCount = 0;
  let answers = [];

  questions.forEach((q, i) => {
    const userAnswer = formData.get(`question${i}`);
    if (userAnswer) {
      if (userAnswer === q.answer) correctCount++;
      answers.push(`سوال ${i + 1}: ${userAnswer}`);
    } else {
      answers.push(`سوال ${i + 1}: بدون پاسخ`);
    }
  });

  score = correctCount;

  resultEl.innerHTML = `
    <h3>نتیجه آزمون</h3>
    <p>نام: ${nameInput.value}</p>
    <p>شماره موبایل: ${phoneInput.value}</p>
    <p>پاسخ صحیح: ${correctCount}</p>
    <p>نمره نهایی: ${score} از ${questions.length}</p>
  `;

  const allInputs = quizForm.querySelectorAll("input");
  allInputs.forEach(input => input.disabled = true);

  // ارسال به Google Sheet
  fetch("https://script.google.com/macros/s/AKfycbxX-ZO-UWi5KUrFM0fRwGdDkIxWL3ZCgBXwuHe6kWXr0yACj87I5GpFaj3DBJmlXjP2kw/exec", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: nameInput.value,
      phoneNumber: phoneInput.value,
      score: score,
      correctCount: correctCount,
      answers: answers.join(" | ")
    })
  }).then(res => {
    console.log("ارسال شد به Google Sheet");
  }).catch(err => {
    console.error("خطا در ارسال:", err);
  });
}
