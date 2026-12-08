/* ============================================================
   YaoYao Studio · 48H Showcase Interactive Logic
   ============================================================ */

const LEMO_STYLES = [
  {
    id: '01',
    style: '瑞士动态排版',
    topic: 'AI 项目倒三角法则',
    video: './assets/lemo/01.mp4',
    poster: './assets/posters/lemo-01.jpg',
    desc: '极简国际主义网格与高精度动态排版，用理性视觉结构拆解 AI 项目的核心优先级。'
  },
  {
    id: '02',
    style: '工程蓝图',
    topic: '从自己干活到设计系统',
    video: './assets/lemo/02.mp4',
    poster: './assets/posters/lemo-02.jpg',
    desc: '精密制图线框与建筑蓝图语言，展现个体从“亲力亲为”跃迁到“系统架构师”的思维拐点。'
  },
  {
    id: '03',
    style: '黑板粉笔',
    topic: '用贝叶斯思维找工作瓶颈',
    video: './assets/lemo/03.mp4',
    poster: './assets/posters/lemo-03.jpg',
    desc: '温暖的手写粉笔质感与公式推导动效，让抽象的概率更新与瓶颈定位一目了然。'
  },
  {
    id: '04',
    style: '中国水墨',
    topic: '向上链接与高能量场域',
    video: './assets/lemo/04.mp4',
    poster: './assets/posters/lemo-04.jpg',
    desc: '宣纸留白与墨韵晕染结合东方美学节奏，诠释高势能圈层与向上生长的精神共振。'
  },
  {
    id: '05',
    style: '纸雕灯影',
    topic: '沟通载体的演进',
    video: './assets/lemo/05.mp4',
    poster: './assets/posters/lemo-05.jpg',
    desc: '多层立体剪纸与柔和暖光投影，层层递进讲述人类媒介与沟通载体的跃迁史。'
  },
  {
    id: '06',
    style: '孔版印刷',
    topic: '把 AI 当聪明人协作',
    video: './assets/lemo/06.mp4',
    poster: './assets/posters/lemo-06.jpg',
    desc: 'Risograph 复古叠印色彩与网点肌理，打破把 AI 当死板工具的旧观念。'
  },
  {
    id: '07',
    style: 'CRT 字符终端',
    topic: '什么是 CLI',
    video: './assets/lemo/07.mp4',
    poster: './assets/posters/lemo-07.jpg',
    desc: '扫描线、荧光绿与复古终端光标，用最地道的技术美学给大众讲透命令行工具。'
  },
  {
    id: '08',
    style: '霓虹灯管',
    topic: '面对 AI 要更有野心',
    video: './assets/lemo/08.mp4',
    poster: './assets/posters/lemo-08.jpg',
    desc: '赛博辉光与高对比度暗夜视觉，传递在 AI 时代敢于放大想象力与野心的宣言。'
  },
  {
    id: '09',
    style: '16bit 像素 RPG',
    topic: 'GitHub 站在巨人肩膀上',
    video: './assets/lemo/09.mp4',
    poster: './assets/posters/lemo-09.jpg',
    desc: '复古像素冒险地图与游戏化叙事，把开源生态与技术复用变成一场闯关升级之旅。'
  },
  {
    id: '10',
    style: '深色发布会',
    topic: '三个月没打开剪映',
    video: './assets/lemo/10.mp4',
    poster: './assets/posters/lemo-10.jpg',
    desc: '纯黑舞台与苹果发布会级大字冲击，记录用全代码与 AI 接管视频剪辑的真实体验。'
  }
];

const REMOTION_TEMPLATES = [
  {
    id: '01 · HookDateCard',
    title: '黄金前 5 秒打字机冲击卡',
    desc: '时间锚点打字机动画 + 信息差大字冲击，开篇 3 秒锁住观众注意力。',
    video: './assets/remotion/01-hook.mp4',
    poster: './assets/posters/remotion-01-hook.jpg'
  },
  {
    id: '02 · TerminalHighlight',
    title: 'macOS 终端命令聚焦卡',
    desc: '真实终端命令与 JSON 输出局部高亮聚焦，适合演示 CLI 与 Agent 实战。',
    video: './assets/remotion/02-terminal.mp4',
    poster: './assets/posters/remotion-02-terminal.jpg'
  },
  {
    id: '03 · TimelineCard',
    title: '5 节点发光演进时间轴',
    desc: '带数据徽章与发光轨道的行业演进时间轴，一眼看清趋势脉络。',
    video: './assets/remotion/03-timeline.mp4',
    poster: './assets/posters/remotion-03-timeline.jpg'
  },
  {
    id: '04 · CompareMatrix',
    title: '双栏对比矩阵 + 金色结论条',
    desc: '海内外方案或竞品清晰对比，底部自动弹出金色核心结论。',
    video: './assets/remotion/04-compare.mp4',
    poster: './assets/posters/remotion-04-compare.jpg'
  },
  {
    id: '05 · BarChartCard',
    title: '动态数字滚动横向柱状图',
    desc: '评论区需求洞察与高频数据可视化，数字随进度条丝滑滚动递增。',
    video: './assets/remotion/05-barchart.mp4',
    poster: './assets/posters/remotion-05-barchart.jpg'
  },
  {
    id: '06 · FlowArchitecture',
    title: 'Agent 节点流光架构图',
    desc: 'AI Agent ↔ 平台 ↔ 账号节点连线与流动光点，直观呈现自动化闭环。',
    video: './assets/remotion/06-flow.mp4',
    poster: './assets/posters/remotion-06-flow.jpg'
  }
];

const COURSE_DAYS = {
  day1: {
    badge: 'DAY 01 · ANTIGRAVITY 认知与底座',
    title: '从「自己干活」到「搭建 Antigravity 个人系统」',
    desc: '重构 AI 时代的个体定位，从 0 到 1 搭建 Antigravity 工作区、规则体系与可复用的个人 Skill 资产库。',
    image: './assets/course/day1.png',
    highlights: [
      '全量基于 Node.js deck_kit.js 工程化排版生成',
      '从旧体系平滑升级到 Antigravity 2.0 最新工作流',
      '配套导出讲师版 Markdown 逐页讲义，直接上台开讲'
    ]
  },
  day2: {
    badge: 'DAY 02 · 多 AGENT 内容生产工厂',
    title: '把口播、动效、动画与选题全部自动化',
    desc: '深入拆解短视频剪辑流水线、Remotion 数据动效、程序化动画工作室与多平台数据分析实战。',
    image: './assets/course/day2.png',
    highlights: [
      '打通「语音转写 → 洞察提炼 → 脚本 → 视觉渲染」闭环',
      '展示如何用 CLI 与开源仓库站在巨人肩膀上造工具',
      '每一页幻灯片均经过高分辨率渲染 QA 检查'
    ]
  },
  day3: {
    badge: 'DAY 03 · IP 变现与高客单交付中台',
    title: '把个人能力封装为可复制的商业交付系统',
    desc: '围绕高客单陪跑、专属 Skill 打包、飞书多维表格交付中台与轻量 H5/小程序原型，完成商业闭环。',
    image: './assets/course/day3.png',
    highlights: [
      '复盘大客户深度陪跑与 7 件可落地交付物方法论',
      '拆解「工具包 + SOP + Skill」三位一体交付模式',
      '三天累计 103 页完整课件，统一视觉规范与节奏'
    ]
  }
};

// ==================== LIGHTBOX ====================
const lightbox = document.getElementById('lightbox');
const lightboxMedia = document.getElementById('lightboxMedia');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');

function openVideoLightbox(src, title, desc) {
  lightboxMedia.innerHTML = `<video src="${src}" controls autoplay playsinline></video>`;
  lightboxTitle.textContent = title || '';
  lightboxDesc.textContent = desc || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function openImageLightbox(src, title, desc) {
  lightboxMedia.innerHTML = `<img src="${src}" alt="${title || ''}" />`;
  lightboxTitle.textContent = title || '';
  lightboxDesc.textContent = desc || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxMedia.innerHTML = '';
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});

// ==================== HERO ACTIONS ====================
document.getElementById('heroExpandBtn').addEventListener('click', () => {
  openVideoLightbox(
    './assets/lemo/10.mp4',
    '深色发布会 · 三个月没打开剪映',
    'LemoOpuscar 10 风格样片代表作，纯黑舞台与大字冲击，呈现 AI 接管视频剪辑的震撼体验。'
  );
});

document.getElementById('heroPlayReelBtn').addEventListener('click', () => {
  openVideoLightbox(
    './assets/watercolor/02-ai-crypto.mp4',
    '水彩 2D 卡通短片 · AI 为何撼动加密货币（1.2x 精简字幕版）',
    '今日最新渲染成片：手绘水彩纸纹引擎 + 1.2x 精简字幕压制。'
  );
});

// ==================== LEMO 10-STYLE SWITCHER ====================
let activeLemoIdx = 0;
const lemoVideo = document.getElementById('lemoMainVideo');
const lemoIndex = document.getElementById('lemoIndex');
const lemoTitle = document.getElementById('lemoTitle');
const lemoDesc = document.getElementById('lemoDesc');
const lemoDock = document.getElementById('lemoDock');

function renderLemoDock() {
  lemoDock.innerHTML = LEMO_STYLES.map((item, idx) => `
    <button
      type="button"
      class="lemo-thumb-btn ${idx === activeLemoIdx ? 'active' : ''}"
      data-idx="${idx}"
      role="tab"
      aria-selected="${idx === activeLemoIdx}"
    >
      <img class="lemo-thumb-img" src="${item.poster}" alt="${item.style}" loading="lazy" />
      <span class="lemo-thumb-num">STYLE ${item.id}</span>
      <span class="lemo-thumb-title">${item.style}</span>
    </button>
  `).join('');

  lemoDock.querySelectorAll('.lemo-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectLemoStyle(Number(btn.dataset.idx), true);
    });
  });
}

function selectLemoStyle(idx, autoPlay = false) {
  activeLemoIdx = (idx + LEMO_STYLES.length) % LEMO_STYLES.length;
  const item = LEMO_STYLES[activeLemoIdx];
  lemoVideo.pause();
  lemoVideo.src = item.video;
  lemoVideo.poster = item.poster;
  lemoIndex.textContent = `STYLE ${item.id} / 10`;
  lemoTitle.textContent = `${item.style} · ${item.topic}`;
  lemoDesc.textContent = item.desc;

  lemoDock.querySelectorAll('.lemo-thumb-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === activeLemoIdx);
    btn.setAttribute('aria-selected', String(i === activeLemoIdx));
  });

  if (autoPlay) {
    lemoVideo.play().catch(() => {});
  }
}

document.getElementById('lemoPrevBtn').addEventListener('click', () => {
  selectLemoStyle(activeLemoIdx - 1, true);
});
document.getElementById('lemoNextBtn').addEventListener('click', () => {
  selectLemoStyle(activeLemoIdx + 1, true);
});
document.getElementById('lemoCinemaBtn').addEventListener('click', () => {
  const item = LEMO_STYLES[activeLemoIdx];
  lemoVideo.pause();
  openVideoLightbox(item.video, `STYLE ${item.id} · ${item.style} — ${item.topic}`, item.desc);
});
document.getElementById('openLemoOverviewBtn').addEventListener('click', () => {
  openImageLightbox(
    './assets/lemo/overview.jpg',
    'LemoOpuscar · 10 种视觉风格总览图',
    '一次性打通瑞士动态排版、工程蓝图、黑板粉笔、中国水墨、纸雕灯影、孔版印刷、CRT 终端、霓虹灯管、像素 RPG 与深色发布会 10 种动画视觉语言。'
  );
});

renderLemoDock();

// ==================== REMOTION 6 TEMPLATES ====================
const remotionGrid = document.getElementById('remotionGrid');
remotionGrid.innerHTML = REMOTION_TEMPLATES.map((tpl) => `
  <article
    class="remotion-card"
    data-lightbox-video="${tpl.video}"
    data-lightbox-title="${tpl.id} · ${tpl.title}"
    data-lightbox-desc="${tpl.desc}"
  >
    <div class="remotion-card-media">
      <img src="${tpl.poster}" alt="${tpl.title}" loading="lazy" />
      <div class="play-badge">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
      </div>
    </div>
    <div class="remotion-card-body">
      <div class="remotion-id">${tpl.id}</div>
      <h4>${tpl.title}</h4>
      <p>${tpl.desc}</p>
    </div>
  </article>
`).join('');

// Bind all declarative lightbox cards
document.querySelectorAll('[data-lightbox-video]').forEach((el) => {
  el.addEventListener('click', () => {
    openVideoLightbox(
      el.dataset.lightboxVideo,
      el.dataset.lightboxTitle,
      el.dataset.lightboxDesc
    );
  });
});

document.querySelectorAll('[data-lightbox-image]').forEach((el) => {
  el.addEventListener('click', () => {
    openImageLightbox(
      el.dataset.lightboxImage,
      el.dataset.lightboxTitle,
      el.dataset.lightboxDesc
    );
  });
});

// ==================== COURSE V2 SEGMENTED CONTROL ====================
let currentCourseDay = 'day1';
const courseSheetImg = document.getElementById('courseSheetImg');
const courseDayBadge = document.getElementById('courseDayBadge');
const courseDayTitle = document.getElementById('courseDayTitle');
const courseDayDesc = document.getElementById('courseDayDesc');
const courseHighlights = document.getElementById('courseHighlights');
const courseVisualCard = document.getElementById('courseVisualCard');

function selectCourseDay(dayKey) {
  currentCourseDay = dayKey;
  const data = COURSE_DAYS[dayKey];
  courseSheetImg.src = data.image;
  courseSheetImg.alt = data.title;
  courseDayBadge.textContent = data.badge;
  courseDayTitle.textContent = data.title;
  courseDayDesc.textContent = data.desc;
  courseHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');

  document.querySelectorAll('.seg-btn').forEach((btn) => {
    const active = btn.dataset.day === dayKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

document.querySelectorAll('.seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => selectCourseDay(btn.dataset.day));
});

courseVisualCard.addEventListener('click', () => {
  const data = COURSE_DAYS[currentCourseDay];
  openImageLightbox(data.image, `${data.badge} · 课件全页 QA 预览`, data.desc);
});

// ==================== SCROLL REVEAL & NAV HIGHLIGHT ====================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Highlight active nav link while scrolling
const sections = ['lemo', 'watercolor', 'remotion', 'course', 'bento', 'timeline'];
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener(
  'scroll',
  () => {
    const scrollY = window.scrollY + 140;
    let current = '';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) {
        current = id;
      }
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  },
  { passive: true }
);
