var questions = [
    {
    text: "เพื่อนชวนไปออกกำลังกายด้วยกัน คุณตอบว่าอะไร?",
    answers: [
      { text: "ไปสิ! เดี๋ยวช่วยยกอุปกรณ์ให้ด้วย", trait: "muscleUke" },
      { text: "วิ่งนำหน้าเลย ตามให้ทันนะ!", trait: "puppySeme" },
      { text: "ไปก็ได้ แต่ไม่ได้อยากไปหรอกนะ", trait: "tsundereUke" },
      { text: "ไปด้วย แต่ขอเกาะแขนไว้ตลอดนะ", trait: "clingyUke" },
      { text: "ไม่ไป อยากอยู่คนเดียวมากกว่า", trait: "coldSeme" }
    ]
  },
  {
    text: "เห็นลูกแมวตัวเล็กๆ อยู่ข้างทาง คุณทำอย่างไร?",
    answers: [
      { text: "อุ้มขึ้นมาอย่างเบามือ ทั้งที่ตัวใหญ่กว่าเยอะ", trait: "muscleUke" },
      { text: "วิ่งเข้าไปทักทายทันที", trait: "puppySeme" },
      { text: "แอบมองไกลๆ ไม่กล้าเข้าใกล้", trait: "shyUke" },
      { text: "ค่อยๆ ให้อาหารแล้วเฝ้าดูจนมั่นใจว่าปลอดภัย", trait: "warmSeme" },
      { text: "ทำเป็นไม่สนใจ แต่แอบถ่ายรูปเก็บไว้", trait: "fakeSeme" }
    ]
  },
  {
    text: "มีคนขอให้ช่วยงานที่หนักมาก คุณทำอย่างไร?",
    answers: [
      { text: "รับไปทำคนเดียว แล้วทำเป็นเบาๆ", trait: "muscleUke" },
      { text: "ลุยเลย พร้อมความกระตือรือร้นเต็มที่", trait: "puppySeme" },
      { text: "ช่วยเงียบๆ จนงานเสร็จ ไม่พูดอะไร", trait: "coldSeme" },
      { text: "ช่วย แต่ห้ามให้ใครมายุ่งกับงานของฉัน", trait: "possessiveSeme" },
      { text: "ช่วยพลางชวนคุย ให้บรรยากาศไม่เครียด", trait: "playfulSeme" }
    ]
  },
  {
    text: "ถ้ามีคนให้ของขวัญคุณ คุณจะทำอย่างไร?",
    answers: [
      { text: "ดีใจมาก กอดแน่นๆ", trait: "clingyUke" },
      { text: "หน้าแดง พูดอะไรไม่ออก", trait: "shyUke" },
      { text: "บอกว่าไม่ต้องก็ได้ แต่เก็บไว้อย่างดี", trait: "tsundereUke" },
      { text: "ซึ้งใจจนแอบน้ำตาซึม แต่ทำเป็นแข็งแกร่ง", trait: "muscleUke" },
      { text: "กระโดดโลดเต้น รีบเปิดทันที", trait: "puppySeme" }
    ]
  },
  {
    text: "คนที่คุณรักกลับมาหลังไม่เจอกันหลายวัน คุณทำอย่างไร?",
    answers: [
      { text: "วิ่งไปรับที่ประตู ดีใจสุดๆ", trait: "puppySeme" },
      { text: "ยืนรอเงียบๆ แล้วยิ้มบางๆ", trait: "coldSeme" },
      { text: "ทำเป็นไม่สนใจ แต่ยิ้มหุบไม่ลง", trait: "fakeSeme" },
      { text: "ช่วยถือกระเป๋า แล้วเตรียมอาหารไว้ให้", trait: "warmSeme" },
      { text: "ยืนอ้าแขนรอรับกอดแน่นๆ", trait: "clingyUke" }
    ]
  },
  {
    text: "เพื่อนทำของของคุณหาย คุณทำอย่างไร?",
    answers: [
      { text: "มองเงียบๆ แล้วบอกให้ไปซื้อมาใช้คืน", trait: "coldSeme" },
      { text: "ไม่เป็นไร เดี๋ยวช่วยหาด้วยกัน", trait: "warmSeme" },
      { text: "ไม่กล้าพูดอะไร เก็บไว้ในใจ", trait: "shyUke" },
      { text: "ไม่ได้โกรธนะ แต่ครั้งหน้าระวังด้วย!", trait: "tsundereUke" }
    ]
  },
  {
    text: "ไปเที่ยวกับกลุ่มเพื่อน คุณเป็นคนแบบไหน?",
    answers: [
      { text: "ชวนเล่นเกมตลอดทาง", trait: "playfulSeme" },
      { text: "คอยนับคนไม่ให้ใครหลุดกลุ่ม", trait: "possessiveSeme" },
      { text: "เดินเกาะแขนเพื่อนไม่ห่าง", trait: "clingyUke" },
      { text: "ประกาศว่าเป็นคนนำทาง แต่หลงเอง", trait: "fakeSeme" }
    ]
  },
  {
    text: "วันที่เหนื่อยมากๆ คุณอยากทำอะไร?",
    answers: [
      { text: "อยู่เงียบๆ คนเดียว", trait: "coldSeme" },
      { text: "อยากให้ใครสักคนมาอยู่ใกล้ๆ และดูแล", trait: "clingyUke" },
      { text: "ไปดูแลคนอื่นก่อน เดี๋ยวค่อยพัก", trait: "warmSeme" },
      { text: "บอกว่าไม่เป็นไร แต่แอบหวังให้มีคนมาถาม", trait: "tsundereUke" }
    ]
  },
  {
    text: "ตอนทำงานกลุ่ม คุณมักรับหน้าที่อะไร?",
    answers: [
      { text: "ใครแตะงานส่วนของฉัน ฉันไม่ยอม", trait: "possessiveSeme" },
      { text: "ขอเป็นหัวหน้า แต่พอถึงเวลาก็ให้คนอื่นตัดสินใจ", trait: "fakeSeme" },
      { text: "ขอเป็นคนช่วยเก็บรายละเอียดเงียบๆ", trait: "shyUke" },
      { text: "เป็นคนสร้างบรรยากาศให้ทีมไม่เครียด", trait: "playfulSeme" }
    ]
  },
  {
    text: "เมื่อมีคนชมคุณ คุณตอบว่าอะไร?",
    answers: [
      { text: "ขอบคุณ แล้วเปลี่ยนเรื่อง", trait: "coldSeme" },
      { text: "ไม่เห็นต้องชมเลย... (แต่ยิ้มหุบไม่ลง)", trait: "tsundereUke" },
      { text: "ขอชมอีกรอบได้ไหม!", trait: "clingyUke" },
      { text: "ขอบคุณ แล้วชมกลับ", trait: "warmSeme" }
    ]
  },
  {
    text: "เห็นคนที่คุณสนิทกำลังคุยกับคนอื่นสนุกมาก คุณทำอะไร?",
    answers: [
      { text: "เดินไปยืนข้างๆ เงียบๆ", trait: "possessiveSeme" },
      { text: "แกล้งแทรกกลางบทสนทนา", trait: "playfulSeme" },
      { text: "ทำเป็นไม่สนใจ แต่แอบมองตลอด", trait: "fakeSeme" },
      { text: "ถอยออกมา ไม่อยากรบกวน", trait: "shyUke" }
    ]
  },
  {
    text: "วันหยุดในฝันของคุณคืออะไร?",
    answers: [
      { text: "ชวนทุกคนไปผจญภัย", trait: "playfulSeme" },
      { text: "อยู่บ้านอ่านหนังสือคนเดียว", trait: "coldSeme" },
      { text: "นอนดูซีรีส์ โดยมีใครสักคนนอนข้างๆ", trait: "clingyUke" },
      { text: "ทำอะไรเล็กๆ ที่บ้านแบบเงียบๆ", trait: "shyUke" }
    ]
  },
  {
    text: "ถ้าทะเลาะกับเพื่อน คุณทำอย่างไร?",
    answers: [
      { text: "เงียบใส่ จนอีกฝ่ายต้องมาง้อ", trait: "coldSeme" },
      { text: "เป็นฝ่ายเข้าไปคุยก่อน", trait: "warmSeme" },
      { text: "บอกว่าไม่ง้อ แต่ส่งขนมไปให้", trait: "tsundereUke" },
      { text: "ประกาศว่าไม่แคร์ แล้วเปิดดูแชตทุกห้านาที", trait: "fakeSeme" }
    ]
  },
  {
    text: "มีคนถามว่าคุณรู้สึกอย่างไรกับเขา?",
    answers: [
      { text: "ตอบตรงๆ ด้วยรอยยิ้ม", trait: "warmSeme" },
      { text: "ก็อยากให้อยู่ใกล้ๆ นี่แหละ", trait: "possessiveSeme" },
      { text: "หน้าแดงแล้วเปลี่ยนเรื่อง", trait: "shyUke" },
      { text: "ตอบด้วยการกอดแทน", trait: "clingyUke" }
    ]
  },
  {
    text: "คำพูดติดปากของคุณคือ?",
    answers: [
      { text: "ทำไปเถอะ", trait: "coldSeme" },
      { text: "สนุกดีนะ", trait: "playfulSeme" },
      { text: "ไม่ได้ทำเพื่อเธอสักหน่อย", trait: "tsundereUke" },
      { text: "อยู่ด้วยกันนะ", trait: "clingyUke" }
    ]
  }
];

var results = {
  coldSeme: {
    name: "เมะเย็นชา",
    side: "seme",
    emoji: "🧊",
    desc: "ภายนอกนิ่งสงบ พูดน้อย แต่ทุกการกระทำมีความหมาย คนรอบข้างรู้สึกอุ่นใจเสมอ แม้คุณจะไม่ค่อยพูดออกมา"
  },
  warmSeme: {
    name: "เมะอบอุ่น",
    side: "seme",
    emoji: "☀️",
    desc: "เป็นที่พึ่งของทุกคน ใจกว้าง ดูแลคนรอบข้างดี ใครมีปัญหาก็นึกถึงคุณเป็นคนแรก"
  },
  playfulSeme: {
    name: "เมะขี้เล่น",
    side: "seme",
    emoji: "😎",
    desc: "พลังล้นเหลือ ชอบแกล้ง ชอบชวนทำกิจกรรม ที่ไหนมีคุณที่นั่นไม่เงียบเหงา"
  },
  possessiveSeme: {
    name: "เมะหวงเก่ง",
    side: "seme",
    emoji: "🔥",
    desc: "รักใครรักจริง คอยปกป้องคนสำคัญอย่างเงียบๆ แต่บางครั้งก็หวงจนคนอื่นอดขำไม่ได้"
  },
  fakeSeme: {
    name: "เคะแอ๊บเมะ",
    side: "uke",
    emoji: "🎭",
    desc: "ภายนอกทำท่าเข้มแข็ง พยายามเป็นผู้นำ แต่ข้างในอ่อนโยนและใจอ่อนง่าย แค่โดนชมนิดเดียวก็รวนแล้ว"
  },
  shyUke: {
    name: "เคะใสซื่อ",
    side: "uke",
    emoji: "🌸",
    desc: "อ่อนโยน ขี้อาย จริงใจ ไม่ค่อยกล้าพูดความในใจ แต่ทุกคนเอ็นดูคุณอยู่เงียบๆ"
  },
  clingyUke: {
    name: "เคะขี้อ้อน",
    side: "uke",
    emoji: "🧸",
    desc: "ชอบอยู่ใกล้คนที่ไว้ใจ ชอบความอบอุ่น พูดตรงๆ ว่าคิดถึง และทำให้ทุกคนใจอ่อนได้ง่ายมาก"
  },
    tsundereUke: {
    name: "เคะซึนเดเระ",
    side: "uke",
    emoji: "💢",
    desc: "ปากบอกไม่แต่ใจบอกใช่ ชอบแอบห่วงคนอื่น แต่ไม่ยอมพูดตรงๆ เด็ดขาด"
  },
  muscleUke: {
    name: "เคะกล้าม",
    side: "uke",
    emoji: "💪",
    desc: "ภายนอกแข็งแรงบึกบึน ยกของหนักได้สบาย แต่ใจอ่อนโยนมาก โดนชมทีไรหน้าแดงทุกที"
  },
  puppySeme: {
    name: "เมะหมาเด็ก",
    side: "seme",
    emoji: "🐶",
    desc: "ซื่อสัตย์ พลังเยอะ วิ่งเข้าหาคนที่รักด้วยความตื่นเต้นเสมอ ทั้งน่าเอ็นดูและพึ่งพาได้"
  }
    
var current = 0;
var scores = {};

var quizBox = document.getElementById("quiz-box");
var resultBox = document.getElementById("result-box");
var questionText = document.getElementById("question-text");
var answersDiv = document.getElementById("answers");
var progressBar = document.getElementById("progress-bar");
var progressText = document.getElementById("progress-text");
var resultEmoji = document.getElementById("result-emoji");
var resultTitle = document.getElementById("result-title");
var resultSide = document.getElementById("result-side");
var resultDesc = document.getElementById("result-desc");
var resultScore = document.getElementById("result-score");
var restartBtn = document.getElementById("restart-btn");
var typesGrid = document.getElementById("types-grid");

function resetScores() {
  scores = {};
  for (var key in results) {
    scores[key] = 0;
  }
}

function updateProgress() {
  progressText.textContent = "ข้อ " + (current + 1) + " / " + questions.length;
  progressBar.style.width = (current / questions.length) * 100 + "%";
}

function showQuestion() {
  var q = questions[current];
  questionText.textContent = q.text;
  answersDiv.innerHTML = "";
  updateProgress();

  for (var i = 0; i < q.answers.length; i++) {
    var button = document.createElement("button");
    button.textContent = q.answers[i].text;
    button.addEventListener("click", makeHandler(q.answers[i].trait));
    answersDiv.appendChild(button);
  }
}

function makeHandler(trait) {
  return function () {
    chooseAnswer(trait);
  };
}

function chooseAnswer(trait) {
  scores[trait]++;
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult(calculateResult());
  }
}

function calculateResult() {
  var semeTotal = 0;
  var ukeTotal = 0;
  var topKey = null;

  for (var key in results) {
    if (results[key].side === "seme") {
      semeTotal += scores[key];
    } else {
      ukeTotal += scores[key];
    }
    if (topKey === null || scores[key] > scores[topKey]) {
      topKey = key;
    }
  }

  var side;
  if (semeTotal > ukeTotal) {
    side = "seme";
  } else if (ukeTotal > semeTotal) {
    side = "uke";
  } else {
    side = results[topKey].side;
  }

  var bestKey = null;
  for (var k in results) {
    if (results[k].side === side) {
      if (bestKey === null || scores[k] > scores[bestKey]) {
        bestKey = k;
      }
    }
  }
  return bestKey;
}

function applyTheme(side) {
  document.body.classList.remove("theme-seme", "theme-uke");
  if (side) {
    document.body.classList.add("theme-" + side);
  }
}

function showResult(key) {
  var r = results[key];
  var semeTotal = 0;
  var ukeTotal = 0;

  for (var k in results) {
    if (results[k].side === "seme") {
      semeTotal += scores[k];
    } else {
      ukeTotal += scores[k];
    }
  }

  resultEmoji.textContent = r.emoji;
  resultTitle.textContent = r.name;
  resultSide.textContent = r.side === "seme" ? "ฝั่งเมะ" : "ฝั่งเคะ";
  resultDesc.textContent = r.desc;
  resultScore.textContent = "คะแนนเมะ " + semeTotal + " | คะแนนเคะ " + ukeTotal;
  progressBar.style.width = "100%";

  applyTheme(r.side);
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  document.getElementById("quiz").scrollIntoView();
}

function restart() {
  current = 0;
  resetScores();
  applyTheme(null);
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  showQuestion();
}

function buildTypes() {
  for (var key in results) {
    var r = results[key];
    var card = document.createElement("div");
    card.className = "card";

    var title = document.createElement("h3");
    title.textContent = r.emoji + " " + r.name;

    var tag = document.createElement("div");
    tag.className = "tag";
    tag.textContent = r.side === "seme" ? "ฝั่งเมะ" : "ฝั่งเคะ";

    var desc = document.createElement("p");
    desc.textContent = r.desc;

    card.appendChild(title);
    card.appendChild(tag);
    card.appendChild(desc);
    typesGrid.appendChild(card);
  }
}

restartBtn.addEventListener("click", restart);

resetScores();
buildTypes();
showQuestion();
