const CUP_TOTAL = 61;
const CUP_BACK = 61;

const SWORD_TOTAL = 79;
const SWORD_BACK = 75;

const cupShuffle = document.getElementById("cupShuffle");
const swordShuffle = document.getElementById("swordShuffle");
const btn = document.getElementById("drawBtn");
const result = document.getElementById("result");

let drawnCards = [];
let isShuffling = false;

function randomCard(total, back) {
  let n;
  do {
    n = Math.floor(Math.random() * total) + 1;
  } while (n === back);
  return n;
}

// 🔥 XÀO 100 HÌNH / GIÂY
function shuffleAnimation(duration = 1000) {
  return new Promise(resolve => {
    isShuffling = true;
    const interval = setInterval(() => {
      cupShuffle.src = `images/1/(${Math.floor(Math.random()*CUP_TOTAL)+1}).jpg`;
      swordShuffle.src = `images/2/(${Math.floor(Math.random()*SWORD_TOTAL)+1}).jpg`;
    }, 10); // 100 hình / giây

    setTimeout(() => {
      clearInterval(interval);
      isShuffling = false;
      resolve();
    }, duration);
  });
}

btn.onclick = async () => {
  if (isShuffling) return;
  if (drawnCards.length >= 10) return alert("Đã đủ 10 lá");

  await shuffleAnimation();

  const cup = randomCard(CUP_TOTAL, CUP_BACK);
  const sword = randomCard(SWORD_TOTAL, SWORD_BACK);

  const chosen =
    drawnCards.length % 2 === 0
      ? `images/1/(${cup}).jpg`
      : `images/2/(${sword}).jpg`;

  const img = document.createElement("img");
  img.src = chosen;

  result.appendChild(img);
  drawnCards.push(chosen);
};
