// Parallax functionality
document.addEventListener("mousemove", (e) => {
  const { clientX, clientY } = e;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  const bg = document.getElementById("hero-bg");
  if(bg) {
    const rx = (clientY - cy) * -0.01;
    const ry = (clientX - cx) * -0.01;
    bg.style.transform = `scale(1.05) translate(${ry}px, ${rx}px)`;
  }
});

// Particles System for floating game vibes
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");
let particlesArray = [];

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * (-0.8) - 0.2;
    this.color = "rgba(255, 255, 255, " + (Math.random() * 0.3 + 0.1) + ")";
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.size > 0.2) this.size -= 0.005;

    if (this.x < 0 || this.x > canvas.width || this.y < 0) {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 10;
      this.size = Math.random() * 3 + 1;
    }
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 10;
    ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
  }
}

function initParticles() {
  particlesArray = [];
  for (let i = 0; i < 50; i++) {
    particlesArray.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach((particle) => {
    particle.update();
    particle.draw();
  });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Dialog System for all 5 characters
const npcData = [
  {
    elementId: 'hitbox-ceo',
    boxId: 'dialogue-ceo',
    textId: 'text-ceo',
    pages: [
      "매출이 왜 이 모양인가? 각 부서의 성과 데이터들을 당장 내 책상 위로 가져오게!",
      "다들 데이터를 수동으로 합치고 있다고? 이게 도대체 어느 시대 방식의 일처리란 말인가?",
      "데이터 취합에 들이는 시간을 줄이고 전략을 짜야 기업이 생존할 수 있어! 해결책을 당장 찾아!"
    ]
  },
  {
    elementId: 'hitbox-marketer',
    boxId: 'dialogue-marketer',
    textId: 'text-marketer',
    pages: [
      "휴... 매일 엑셀 켜고 각 매체별로 광고 데이터를 받아서 수동으로 취합하는 거 진짜 너무 힘들어요...",
      "데이터들 언제 다 합치고, 언제 검수하고, 어느 세월에 ROAS 분석하고 전략 짤지 눈 앞이 깜깜해요.",
      "매일매일 취합 병목현상에 갇혀서, 진짜 제 일인 마케팅 최적화는 쳐다보지도 못하고 퇴근하네요.😭"
    ]
  },
  {
    elementId: 'hitbox-cs',
    boxId: 'dialogue-cs',
    textId: 'text-cs',
    pages: [
      "네 고객님, 화나신 건 이해합니다만... 정보를 정확히 주셔야 조회를 시작할 수 있습니다...",
      "수십 건의 클레임이 들어올 때마다 여러 시스템 창을 띄워놓고 일일이 정보를 찾는 게 제 하루 일과예요.",
      "고객 정보 DB가 이렇게 뿔뿔이 흩어져 있는데, 병목현상 없이 신속한 응대를 하라니요! 💢"
    ]
  },
  {
    elementId: 'hitbox-strategy',
    boxId: 'dialogue-strategy',
    textId: 'text-strategy',
    pages: [
      "이번 분기 목표 달성률을 예측하기 달라고요? 각 팀에서 넘겨받은 데이터가 형태도 기준도 모두 다른데요?!",
      "이 파편화된 데이터를 정제하고 가공하는 데만 꼬박 일주일이 넘게 걸리고 있습니다.",
      "경영자는 실시간 대시보드를 원하지만... 현실은 매주 엑셀 수식과 싸우는 전쟁터입니다."
    ]
  },
  {
    elementId: 'hitbox-accounting',
    boxId: 'dialogue-accounting',
    textId: 'text-accounting',
    pages: [
      "영수증, 매출 내역, 입출금 통장... 부서별로 양식도 다르고 엑셀도 달라서 지출결의서 맞추기가 너무 어렵습니다.",
      "수기로 시스템에 하나하나 입력하다 보면 오타가 나기도 하고... 재무제표 하나 뽑는 데 야근이 필수예요.",
      "데이터만 딱 알아서 통합되면, 결산 기간마다 이렇게 숨막히지는 않을 텐데요..."
    ]
  }
];

let activeNpcIndex = null;
let currentPage = 0;
let typeInterval;
let isTyping = false;

npcData.forEach((npc, index) => {
  const container = document.getElementById(npc.elementId);
  const box = document.getElementById(npc.boxId);
  const textEl = document.getElementById(npc.textId);

  if (container && box && textEl) {
    container.addEventListener('click', (e) => {
      e.stopPropagation();

      // Close open boxes if clicking another
      if (activeNpcIndex !== null && activeNpcIndex !== index) {
        document.getElementById(npcData[activeNpcIndex].boxId).classList.remove('visible');
      }
      activeNpcIndex = index;

      if (!box.classList.contains('visible')) {
        currentPage = 0;
        box.classList.add('visible');
        typeMessage(textEl, npc.pages[currentPage]);
      } else {
        if (isTyping) {
          clearInterval(typeInterval);
          textEl.textContent = npc.pages[currentPage];
          isTyping = false;
        } else {
          currentPage++;
          if (currentPage < npc.pages.length) {
            typeMessage(textEl, npc.pages[currentPage]);
          } else {
            box.classList.remove('visible');
            activeNpcIndex = null;
          }
        }
      }
    });
  }
});

document.addEventListener('click', () => {
  if (activeNpcIndex !== null) {
      const activeNpc = npcData[activeNpcIndex];
      const box = document.getElementById(activeNpc.boxId);
      if (box && box.classList.contains('visible') && !isTyping && currentPage >= activeNpc.pages.length - 1) {
        box.classList.remove('visible');
        activeNpcIndex = null;
      }
  }
});

function typeMessage(element, text) {
  isTyping = true;
  element.textContent = '';
  let i = 0;
  clearInterval(typeInterval);
  typeInterval = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typeInterval);
      isTyping = false;
    }
  }, 25);
}
