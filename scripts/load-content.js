/* Load Content from JSON */

/**
 * 加载 JSON 文件
 * @param {string} path - JSON 文件路径
 * @returns {Promise<Object|null>} - JSON 数据或 null
 */
async function loadJSON(path) {
  try {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Failed to load ${path}:`, error);
    return null;
  }
}

/**
 * 加载个人简介
 */
async function loadProfile() {
  const profile = await loadJSON('data/profile.json');
  if (!profile) return;

  const heroDescription = document.getElementById('hero-description');
  if (heroDescription && profile.bio) {
    heroDescription.textContent = profile.bio;
  }
}

/**
 * 加载工作内容
 */
async function loadWork() {
  const work = await loadJSON('data/work.json');
  if (!work || !work.items) return;

  const workGrid = document.getElementById('work-grid');
  if (!workGrid) return;

  const iconMap = {
    'monitor': '💻',
    'globe': '🌐',
    'code': '👨‍💻',
    'book': '📚',
    'users': '👥',
    'lightbulb': '💡'
  };

  workGrid.innerHTML = work.items.map(item => `
    <div class="work__card">
      <div class="work__icon">
        ${iconMap[item.icon] || '📋'}
      </div>
      <h3 class="work__title">${item.title}</h3>
      <p class="work__description">${item.description}</p>
      <div class="work__tags">
        ${item.tags ? item.tags.map(tag => `<span class="work__tag">#${tag}</span>`).join('') : ''}
      </div>
    </div>
  `).join('');
}

/**
 * 加载学习笔记
 */
let notesData = [];
let currentNotesFilter = 'all';
let displayedNotesCount = 6;

async function loadNotes() {
  const notes = await loadJSON('data/notes.json');
  if (!notes || !notes.items) return;

  notesData = notes.items;

  // 渲染分类过滤器
  const filtersContainer = document.getElementById('notes-filters');
  if (filtersContainer) {
    const categories = ['all', ...new Set(notes.items.map(item => item.category))];
    filtersContainer.innerHTML = categories.map(cat => `
      <button class="notes__filter ${cat === 'all' ? 'active' : ''}" data-filter="${cat}">
        ${cat === 'all' ? '全部' : cat}
      </button>
    `).join('');

    // 添加过滤器点击事件
    filtersContainer.querySelectorAll('.notes__filter').forEach(btn => {
      btn.addEventListener('click', () => {
        currentNotesFilter = btn.dataset.filter;
        displayedNotesCount = 6;
        
        filtersContainer.querySelectorAll('.notes__filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        renderNotes();
      });
    });
  }

  renderNotes();
}

function renderNotes() {
  const notesGrid = document.getElementById('notes-grid');
  if (!notesGrid) return;

  const filteredNotes = currentNotesFilter === 'all'
    ? notesData
    : notesData.filter(note => note.category === currentNotesFilter);

  const notesToShow = filteredNotes.slice(0, displayedNotesCount);

  const categoryColorMap = {
    '大模型': 'rgba(37, 99, 235, 0.1)',
    'AI 工具': 'rgba(245, 158, 11, 0.1)',
    '教育应用': 'rgba(16, 185, 129, 0.1)',
    '技术学习': 'rgba(249, 115, 22, 0.1)'
  };

  const categoryTextColorMap = {
    '大模型': '#2563EB',
    'AI 工具': '#F59E0B',
    '教育应用': '#10B981',
    '技术学习': '#F97316'
  };

  notesGrid.innerHTML = notesToShow.map(note => `
    <div class="note__card" data-note-id="${note.id}">
      <div class="note__header">
        <span class="note__category" style="background: ${categoryColorMap[note.category] || 'rgba(16, 185, 129, 0.1)'}; color: ${categoryTextColorMap[note.category] || '#10B981'}">
          ${note.category}
        </span>
        <span class="note__date">${note.date}</span>
      </div>
      <h3 class="note__title">${note.title}</h3>
      <p class="note__summary">${note.summary}</p>
      <span class="note__read-more">
        阅读更多 →
      </span>
    </div>
  `).join('');

  // 更新"加载更多"按钮状态
  const loadMoreBtn = document.getElementById('notes-load-more');
  if (loadMoreBtn) {
    if (displayedNotesCount >= filteredNotes.length) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'block';
    }
  }

  // 添加笔记卡片点击事件
  notesGrid.querySelectorAll('.note__card').forEach(card => {
    card.addEventListener('click', () => {
      const noteId = card.dataset.noteId;
      const note = notesData.find(n => n.id === noteId);
      if (note) {
        openNoteModal(note);
      }
    });
  });
}

/**
 * 加载项目案例
 */
async function loadProjects() {
  const projects = await loadJSON('data/projects.json');
  if (!projects || !projects.items) return;

  const projectsContainer = document.getElementById('projects-container');
  if (!projectsContainer) return;

  projectsContainer.innerHTML = projects.items.map(project => `
    <div class="project__card">
      <div class="project__image">
        ${project.image ? `<img src="${project.image}" alt="${project.name}" loading="lazy">` : '🚀'}
      </div>
      <div class="project__content">
        <h3 class="project__title">${project.name}</h3>
        <p class="project__description">${project.description}</p>
        <div class="project__tech">
          ${project.techStack.map(tech => `<span class="project__tech-tag">${tech}</span>`).join('')}
        </div>
        <div class="project__links">
          ${project.github ? `
            <a href="${project.github}" class="button button--outline" target="_blank" rel="noopener noreferrer">
              GitHub →
            </a>
          ` : ''}
          ${project.demo ? `
            <a href="${project.demo}" class="button button--primary" target="_blank" rel="noopener noreferrer">
              在线演示 →
            </a>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

/**
 * 加载 AI 工具
 */
async function loadTools() {
  const tools = await loadJSON('data/tools.json');
  if (!tools || !tools.categories) return;

  const toolsGrid = document.getElementById('tools-grid');
  if (!toolsGrid) return;

  const allTools = tools.categories.flatMap(cat => 
    cat.items.map(item => ({ ...item, category: cat.name }))
  );

  const badgeClassMap = {
    'free': 'tool__badge--free',
    'paid': 'tool__badge--paid',
    'freemium': 'tool__badge--freemium'
  };

  const badgeTextMap = {
    'free': '免费',
    'paid': '付费',
    'freemium': '部分免费'
  };

  toolsGrid.innerHTML = allTools.map(tool => `
    <div class="tool__card">
      <div class="tool__icon">
        ${tool.name.charAt(0)}
      </div>
      <h3 class="tool__name">${tool.name}</h3>
      <p class="tool__usage">${tool.category}</p>
      <span class="tool__badge ${badgeClassMap[tool.pricing] || 'tool__badge--free'}">
        ${badgeTextMap[tool.pricing] || '免费'}
      </span>
      <p class="tool__description">${tool.description}</p>
      <a href="${tool.link}" class="tool__link" target="_blank" rel="noopener noreferrer">
        访问链接 →
      </a>
    </div>
  `).join('');
}

/**
 * 加载联系方式
 */
async function loadContact() {
  const contact = await loadJSON('data/contact.json');
  if (!contact || !contact.methods) return;

  const contactCards = document.getElementById('contact-cards');
  if (!contactCards) return;

  const iconMap = {
    'email': '📧',
    'github': '🔗',
    'zhihu': '📚',
    'wechat': '💬'
  };

  contactCards.innerHTML = contact.methods.map(method => `
    <a href="${method.link}" class="contact__card" ${method.type === 'email' ? '' : 'target="_blank" rel="noopener noreferrer"'}>
      <div class="contact__card-icon">
        ${iconMap[method.type] || '📌'}
      </div>
      <div class="contact__card-content">
        <div class="contact__card-label">${method.label}</div>
        <div class="contact__card-value">${method.value}</div>
      </div>
      <span class="contact__card-link">访问 →</span>
    </a>
  `).join('');
}

// 初始化所有内容加载
async function initContent() {
  await Promise.all([
    loadProfile(),
    loadWork(),
    loadNotes(),
    loadProjects(),
    loadTools(),
    loadContact()
  ]);
}

// 页面加载完成后执行
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContent);
} else {
  initContent();
}
