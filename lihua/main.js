// 主题切换 + 本地存储
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
if (saved) body.setAttribute('data-theme', saved);

themeToggle.addEventListener('click', () => {
  const isLight = body.getAttribute('data-theme') === 'light';
  const next = isLight ? null : 'light';
  if (next) body.setAttribute('data-theme', next);
  else body.removeAttribute('data-theme');
  localStorage.setItem('theme', next || '');
});

// Tab 切换
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    panels.forEach(p => p.hidden = true);
    panels.forEach(p => p.classList.remove('active'));
    const sel = tab.dataset.target;
    const panel = document.querySelector(sel);
    panel.hidden = false;
    panel.classList.add('active');
  });
});

// 首页小交互：时间 + 访问计数 + 点赞
const nowSpan = document.getElementById('nowTime');
const viewCountEl = document.getElementById('viewCount');
const likeNumEl = document.getElementById('likeNum');
const likeBtn = document.getElementById('likeBtn');
const resetBtn = document.getElementById('resetBtn');

function tick() {
  nowSpan.textContent = new Date().toLocaleString();
}
setInterval(tick, 1000); tick();

let views = Number(localStorage.getItem('views') || 0) + 1;
localStorage.setItem('views', String(views));
viewCountEl.textContent = views;

let likes = Number(localStorage.getItem('likes') || 0);
likeNumEl.textContent = likes;

likeBtn.addEventListener('click', () => {
  likes += 1;
  localStorage.setItem('likes', String(likes));
  likeNumEl.textContent = likes;
});
resetBtn.addEventListener('click', () => {
  likes = 0; views = 0;
  localStorage.setItem('likes','0');
  localStorage.setItem('views','0');
  likeNumEl.textContent = likes;
  viewCountEl.textContent = views;
});

// 作品区：演示 for + for...of，动态渲染 + 搜索过滤
const projects = [
  { title: "响应式个人主页", tags:["HTML","CSS"], desc:"结构语义化、移动端适配" },
  { title: "交互式画廊", tags:["JavaScript","DOM"], desc:"点击切换与动画过渡" },
  { title: "简易待办清单", tags:["JavaScript","LocalStorage"], desc:"数据持久化与过滤" },
  { title: "卡片列表页", tags:["Flex/Grid"], desc:"自适应网格布局" },
];

const grid = document.getElementById('projectGrid');
const searchInput = document.getElementById('searchInput');

// 传统 for：预处理数据（添加索引）
for (let i = 0; i < projects.length; i++) {
  projects[i].idx = i + 1;
}

function render(list){
  grid.innerHTML = '';
  // for...of：直接遍历元素
  for (let item of list) {
    const el = document.createElement('article');
    el.className = 'project';
    el.innerHTML = `
      <span class="badge">#${item.idx}</span>
      <h3>${item.title}</h3>
      <p class="muted">${item.desc}</p>
      <p>${item.tags.map(t=>`<code>${t}</code>`).join(' ')}</p>
    `;
    grid.appendChild(el);
  }
}
render(projects);

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q) ||
    p.tags.some(tag => tag.toLowerCase().includes(q))
  );
  render(filtered);
});

// 联系表单（前端演示）
const form = document.getElementById('contactForm');
const result = document.getElementById('formResult');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  // 简单校验 + 显示
  const data = Object.fromEntries(new FormData(form));
  console.log('收到留言：', data);
  result.hidden = false;
  result.textContent = `收到「${data.name}」的留言：${data.message}`;
  form.reset();
});