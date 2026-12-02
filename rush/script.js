/* ===== 1) ข้อมูลคำถาม =====
   แต่ละข้อมี 2 ตัวเลือก และตัวเลือกจะให้คะแนนไปทาง "seme" หรือ "uke"
   อยากเพิ่ม/แก้คำถาม แก้ที่อาร์เรย์นี้ได้เลย */
var questions = [
  {
    text: "เพื่อนมีปัญหา คุณทำอะไรเป็นอย่างแรก?",
    answers: [
      { text: "ลงมือช่วยแก้ให้เลย", type: "seme" },
      { text: "นั่งฟังและให้กำลังใจ", type: "uke" }
    ]
  },
  {
    text: "ไปเที่ยวกับกลุ่มเพื่อน คุณมักเป็นคนแบบไหน?",
    answers: [
      { text: "คนวางแผนและนำทาง", type: "seme" },
      { text: "คนตามไปสนุกด้วย", type: "uke" }
    ]
  },
  {
    text: "เวลาเหนื่อยมากๆ คุณอยากให้ใครทำอะไร?",
    answers: [
      { text: "อยู่เงียบๆ คนเดียวก่อน", type: "seme" },
      { text: "อยากให้มีคนมาดูแล", type: "uke" }
    ]
  },
  {
    text: "ตอนทำงานกลุ่ม คุณมักรับหน้าที่อะไร?",
    answers: [
      { text: "หัวหน้ากลุ่ม แบ่งงานให้ทุกคน", type: "seme" },
      { text: "ผู้ช่วย คอยเก็บรายละเอียด", type: "uke" }
    ]
  },
  {
    text: "เมนูอาหาร ตอนไปกินข้าวกับเพื่อน",
    answers: [
      { text: "สั่งให้ทั้งโต๊ะเลย", type: "seme" },
      { text: "ให้เพื่อนเลือก แล้วสั่งตาม", type: "uke" }
    ]
  },
  {
    text: "เจอเรื่องที่ไม่เห็นด้วย คุณจะ...",
    answers: [
      { text: "พูดตรงๆ ทันที", type: "seme" },
      { text: "รอจังหวะ แล้วค่อยพูดอย่างนุ่มนวล", type: "uke" }
    ]
  },
  {
    text: "วันหยุดในฝันของคุณคือ?",
    answers: [
      { text: "ออกไปผจญภัยข้างนอก", type: "seme" },
      { text: "นอนดูซีรีส์อยู่บ้าน", type: "uke" }
    ]
  },
  {
    text: "เพื่อนบอกว่าคุณเป็นคนแบบไหน?",
    answers: [
      { text: "พึ่งพาได้ เป็นหลักให้เสมอ", type: "seme" },
      { text: "อบอุ่น ใจดี เข้ากับทุกคนได้", type: "uke" }
    ]
  },
  {
    text: "ถ้าต้องขึ้นเวทีพูดหน้าห้อง?",
    answers: [
      { text: "เต็มใจเลย ชอบเป็นจุดสนใจ", type: "seme" },
      { text: "ขอเป็นเบื้องหลังดีกว่า", type: "uke" }
    ]
  },
  {
    text: "ตอนตัดสินใจเรื่องสำคัญ คุณมัก...",
    answers: [
      { text: "ฟังใจตัวเองแล้วตัดสินเลย", type: "seme" },
      { text: "ถามความเห็นคนรอบข้างก่อน", type: "uke" }
    ]
  }
];

/* ===== 2) ผลลัพธ์ 3 แบบ ===== */
var results = {
  seme: {
    title: "สายเมะ",
    desc: "คุณเป็นผู้นำโดยธรรมชาติ ตัดสินใจเด็ดขาด และเป็นที่พึ่งของเพื่อนๆ ระวังอย่าลืมฟังคนอื่นบ้างนะ"
  },
  uke: {
    title: "สายเคะ",
    desc: "คุณอบอุ่น ละเอียดอ่อน และเป็นผู้ฟังที่ดี ทุกคนสบายใจเวลาอยู่ใกล้คุณ ลองกล้าแสดงความคิดเห็นมากขึ้นอีกนิด"
  },
  switchType: {
    title: "สายสลับ",
    desc: "คุณปรับตัวเก่งมาก เป็นได้ทั้งผู้นำและผู้ตามตามสถานการณ์ ใครอยู่ด้วยก็สนุก"
  }
};

/* ตัวแปรที่ใช้ตลอดควิซ */
var current = 0;                       // กำลังอยู่ข้อที่เท่าไร (เริ่มที่ 0)
var score = { seme: 0, uke: 0 };       // คะแนนสะสม

/* ===== 3) ดึงองค์ประกอบจากหน้า HTML มาเก็บไว้ใช้ ===== */
var quizBox = document.getElementById("quiz-box");
var resultBox = document.getElementById("result-box");
var questionText = document.getElementById("question-text");
var answersDiv = document.getElementById("answers");
var progressBar = document.getElementById("progress-bar");
var progressText = document.getElementById("progress-text");
var resultTitle = document.getElementById("result-title");
var resultDesc = document.getElementById("result-desc");
var resultScore = document.getElementById("result-score");
var restartBtn = document.getElementById("restart-btn");

/* ===== 4) แสดงคำถามปัจจุบัน ===== */
function showQuestion() {
  var q = questions[current];

  // ใส่ข้อความคำถาม
  questionText.textContent = q.text;

  // อัปเดตแถบความคืบหน้า
  progressText.textContent = "ข้อ " + (current + 1) + " / " + questions.length;
  progressBar.style.width = (current / questions.length) * 100 + "%";

  // ล้างปุ่มเก่าออกก่อน
  answersDiv.innerHTML = "";

  // สร้างปุ่มคำตอบใหม่ทีละปุ่ม
  for (var i = 0; i < q.answers.length; i++) {
    var button = document.createElement("button");
    button.textContent = q.answers[i].text;

    // ใช้ฟังก์ชันช่วย เพื่อจำค่า type ของปุ่มนี้ไว้ให้ถูก
    button.addEventListener("click", makeClickHandler(q.answers[i].type));
    answersDiv.appendChild(button);
  }
}

/* สร้างฟังก์ชันตอนกดปุ่ม (แยกออกมาเพื่อกันปัญหาตัวแปร i ในลูป) */
function makeClickHandler(type) {
  return function () {
    chooseAnswer(type);
  };
}

/* ===== 5) เมื่อผู้ใช้กดเลือกคำตอบ ===== */
function chooseAnswer(type) {
  score[type]++;       // บวกคะแนนให้ฝั่งที่เลือก
  current++;           // ไปข้อถัดไป

  if (current < questions.length) {
    showQuestion();    // ยังมีข้อเหลือ -> แสดงข้อถัดไป
  } else {
    showResult();      // ครบแล้ว -> แสดงผล
  }
}

/* ===== 6) แสดงผลลัพธ์ ===== */
function showResult() {
  var diff = score.seme - score.uke;   // ผลต่างคะแนน
  var result;

  // ถ้าคะแนนห่างกันไม่เกิน 2 ถือว่า "สายสลับ" (ปรับตัวเลขนี้ได้)
  if (Math.abs(diff) <= 2) {
    result = results.switchType;
  } else if (diff > 0) {
    result = results.seme;
  } else {
    result = results.uke;
  }

  resultTitle.textContent = result.title;
  resultDesc.textContent = result.desc;
  resultScore.textContent = "คะแนนเมะ " + score.seme + " | คะแนนเคะ " + score.uke;

  progressBar.style.width = "100%";

  // ซ่อนกล่องควิซ แล้วโชว์กล่องผลลัพธ์
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
}

/* ===== 7) ทำใหม่ ===== */
restartBtn.addEventListener("click", function () {
  current = 0;
  score.seme = 0;
  score.uke = 0;

  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  showQuestion();
});

/* ===== 8) เริ่มต้น: แสดงข้อแรกทันทีที่เปิดหน้า ===== */
showQuestion();
