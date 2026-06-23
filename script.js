const navButtons = document.querySelectorAll('.nav-btn');
const screenButtons = document.querySelectorAll('[data-target]');
const screens = document.querySelectorAll('.screen');

function showScreen(targetId) {
  screens.forEach((screen) => {
    screen.classList.toggle('active', screen.id === targetId);
  });

  navButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.target === targetId);
  });
}

navButtons.forEach((button) => {
  button.addEventListener('click', () => {
    showScreen(button.dataset.target);
  });
});

screenButtons.forEach((button) => {
  if (button.dataset.target) {
    button.addEventListener('click', () => {
      showScreen(button.dataset.target);
    });
  }
});

const matches = [
  {
    name: 'Taylor Rivers',
    role: 'Event Activation Lead',
    company: 'Sacramento Kings',
    bio: 'Former student-athlete with experience in sponsorship activations and fan engagement.',
    skills: 'Event Ops • Networking • Team Support',
    match: '88% Match',
  },
  {
    name: 'Mia Chen',
    role: 'Community Relations Coordinator',
    company: 'Golden State Warriors',
    bio: 'Skilled in community programming, social media, and volunteer management.',
    skills: 'Community • Media • Logistics',
    match: '84% Match',
  },
  {
    name: 'Noah Patel',
    role: 'Sponsorship Intern',
    company: 'LA Chargers',
    bio: 'Passionate about partnerships, data storytelling, and event execution.',
    skills: 'Partnerships • Analytics • Outreach',
    match: '90% Match',
  },
  {
    name: 'Alyssa Monroe',
    role: 'Fan Engagement Strategist',
    company: 'LA Galaxy',
    bio: 'Creative and organized with a talent for planning fan experiences and promotions.',
    skills: 'Fan Experience • Promotions • Event Planning',
    match: '86% Match',
  },
  {
    name: 'Diego Sanchez',
    role: 'Recruitment Assistant',
    company: 'Golden State Warriors',
    bio: 'Detail-oriented recruiter with a strong background in college scouting and outreach.',
    skills: 'Recruiting • Outreach • Candidate Screening',
    match: '92% Match',
  },
];

const swipeArea = document.getElementById('swipe-area');
const skipButton = document.getElementById('skip-btn');
const likeButton = document.getElementById('like-btn');
const emptyState = document.getElementById('match-empty');
const messagesList = document.getElementById('messages-list');
const chatPanel = document.getElementById('chat-panel');
const chatTitle = document.getElementById('chat-title');
const chatSubtitle = document.getElementById('chat-subtitle');
const chatMessages = document.getElementById('chat-messages');
const backButton = document.getElementById('back-to-threads');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');

const threads = [
  {
    id: 'rams',
    title: 'LA Rams Recruiting Team',
    preview: 'We’d love to schedule a quick interview...',
    messages: [
      { sender: 'them', text: 'Hi Jordan, we reviewed your profile and would love to connect about our summer program.' },
      { sender: 'you', text: 'Thanks! I’m very interested and available to chat this week.' },
      { sender: 'them', text: 'Great! How does Tuesday at 2 PM sound?' },
    ],
  },
  {
    id: 'warriors',
    title: 'Golden State Warriors',
    preview: 'Your application is in review.',
    messages: [
      { sender: 'them', text: 'We’ve forwarded your application to the hiring team.' },
      { sender: 'you', text: 'Thank you, I look forward to hearing back.' },
    ],
  },
  {
    id: 'kings',
    title: 'Saved: Sacramento Kings',
    preview: 'Community engagement internship · 2 days ago',
    messages: [
      { sender: 'them', text: 'We’ve saved your profile for the next round of opportunities.' },
      { sender: 'you', text: 'Appreciate it! Happy to provide any additional info.' },
    ],
  },
];

let activeIndex = 0;
let pointerStartX = 0;
let pointerCurrentX = 0;
let activeCard = null;
let activeThreadId = null;

function renderMessageList() {
  messagesList.innerHTML = '';

  threads.forEach((thread) => {
    const card = document.createElement('button');
    card.className = 'message-card';
    card.type = 'button';
    card.dataset.threadId = thread.id;
    card.innerHTML = `
      <div class="message-card-header">
        <h3>${thread.title}</h3>
        ${thread.source === 'match' ? '<span class="thread-badge">Swiped Match</span>' : ''}
      </div>
      <p>${thread.preview}</p>
    `;
    card.addEventListener('click', () => openThread(thread.id));
    messagesList.appendChild(card);
  });
}

function openThread(threadId) {
  const thread = threads.find((item) => item.id === threadId);
  if (!thread) return;

  activeThreadId = threadId;
  messagesList.classList.add('hidden');
  chatPanel.classList.remove('hidden');
  chatTitle.textContent = thread.title;
  chatSubtitle.textContent = 'Networking chat';
  renderChatMessages(thread);
  chatInput.value = '';
}

function closeChat() {
  activeThreadId = null;
  chatPanel.classList.add('hidden');
  messagesList.classList.remove('hidden');
  chatInput.value = '';
}

function renderChatMessages(thread) {
  chatMessages.innerHTML = thread.messages
    .map((message) => `
      <div class="chat-message ${message.sender === 'you' ? 'sent' : 'received'}">
        ${message.text}
      </div>
    `)
    .join('');
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addLikedThread(match) {
  const threadId = match.name.toLowerCase().replace(/\s+/g, '-');
  if (threads.some((thread) => thread.id === threadId)) return;

  threads.unshift({
    id: threadId,
    title: `${match.name} · ${match.company}`,
    preview: `Excited to network about ${match.role}.`,
    source: 'match',
    messages: [
      { sender: 'them', text: `Hi Jordan, I saw your experience in ${match.skills.toLowerCase()} and would love to connect.` },
      { sender: 'you', text: 'That sounds great! I’d love to talk about networking opportunities.' },
    ],
  });

  renderMessageList();
}

function getAutoReplyText(text) {
  const normalized = text.trim().toLowerCase();
  if (normalized.includes('thank') || normalized.includes('thanks')) {
    return 'You’re welcome! I’m happy to help move this forward with next steps.';
  }
  if (normalized.includes('interview') || normalized.includes('schedule')) {
    return 'That works. I’d love to coordinate a time that fits your schedule.';
  }
  if (normalized.includes('network') || normalized.includes('connect')) {
    return 'I’d love to learn more about your team and what you’re looking for.';
  }
  if (normalized.includes('experience') || normalized.includes('skills')) {
    return 'I have experience in those areas and would be glad to discuss how I can contribute.';
  }
  if (normalized.includes('question') || normalized.includes('help') || normalized.includes('clarify')) {
    return 'Happy to answer any questions you have about my background or interests.';
  }
  return 'Sounds great! Let me know when you’d like to take the next step.';
}

function sendMessage() {
  if (!activeThreadId || !chatInput.value.trim()) return;
  const thread = threads.find((item) => item.id === activeThreadId);
  if (!thread) return;

  const userText = chatInput.value.trim();
  const message = { sender: 'you', text: userText };
  thread.messages.push(message);
  thread.preview = message.text;
  chatInput.value = '';
  renderChatMessages(thread);
  renderMessageList();

  window.setTimeout(() => {
    const replyText = getAutoReplyText(userText);
    thread.messages.push({ sender: 'them', text: replyText });
    thread.preview = replyText;
    renderChatMessages(thread);
    renderMessageList();
  }, 600);
}

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});
backButton.addEventListener('click', closeChat);

function renderSwipeCards() {
  swipeArea.innerHTML = '';

  matches.slice(activeIndex, activeIndex + 3).reverse().forEach((match, index) => {
    const card = document.createElement('div');
    card.className = 'swipe-card';
    if (index === 0) card.classList.add('active');
    card.style.transform = `scale(${1 - index * 0.04}) translateY(${index * 14}px);`;
    card.style.zIndex = `${10 - index}`;
    card.innerHTML = `
      <span class="match-tag">${match.match}</span>
      <h3>${match.name}</h3>
      <p>${match.role} · ${match.company}</p>
      <p>${match.bio}</p>
      <div class="swipe-meta">
        <span>${match.skills}</span>
      </div>
    `;
    swipeArea.appendChild(card);
  });

  activeCard = swipeArea.querySelector('.swipe-card.active');
  if (!activeCard) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  attachPointerEvents(activeCard);
}

function updateCardStack() {
  const cards = Array.from(swipeArea.querySelectorAll('.swipe-card'));
  cards.forEach((card, index) => {
    card.style.transform = `scale(${1 - index * 0.04}) translateY(${index * 14}px)`;
    card.style.opacity = index === 0 ? '1' : '0.9';
    card.classList.toggle('active', index === 0);
    card.style.zIndex = `${10 - index}`;
  });
  activeCard = swipeArea.querySelector('.swipe-card.active');
  if (activeCard) attachPointerEvents(activeCard);
}

function removeTopCard(direction) {
  if (!activeCard) return;

  const likedMatch = direction === 1 ? matches[activeIndex] : null;
  activeCard.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
  activeCard.style.transform = `translateX(${direction * 500}px) rotate(${direction * 18}deg)`;
  activeCard.style.opacity = '0';

  if (likedMatch) {
    addLikedThread(likedMatch);
  }

  activeIndex += 1;
  activeCard = null;

  window.setTimeout(() => {
    renderSwipeCards();
  }, 250);
}

function attachPointerEvents(card) {
  card.addEventListener('pointerdown', handlePointerDown);
  card.addEventListener('pointermove', handlePointerMove);
  card.addEventListener('pointerup', handlePointerUp);
  card.addEventListener('pointercancel', handlePointerUp);
  card.addEventListener('lostpointercapture', handlePointerUp);
}

function handlePointerDown(event) {
  if (!activeCard) return;
  pointerStartX = event.clientX;
  pointerCurrentX = event.clientX;
  activeCard.setPointerCapture(event.pointerId);
  activeCard.style.transition = 'none';
}

function handlePointerMove(event) {
  if (!activeCard || pointerStartX === null) return;
  pointerCurrentX = event.clientX;
  const deltaX = pointerCurrentX - pointerStartX;
  activeCard.style.transform = `translateX(${deltaX}px) rotate(${deltaX / 16}deg)`;
  activeCard.style.opacity = `${Math.max(0.4, 1 - Math.abs(deltaX) / 400)}`;
}

function handlePointerUp() {
  if (!activeCard) return;
  const deltaX = pointerCurrentX - pointerStartX;
  const threshold = 100;

  if (deltaX > threshold) {
    removeTopCard(1);
  } else if (deltaX < -threshold) {
    removeTopCard(-1);
  } else {
    activeCard.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
    activeCard.style.transform = '';
    activeCard.style.opacity = '1';
  }

  pointerStartX = 0;
  pointerCurrentX = 0;
}

skipButton?.addEventListener('click', () => removeTopCard(-1));
likeButton?.addEventListener('click', () => removeTopCard(1));

renderMessageList();
renderSwipeCards();

showScreen('welcome-screen');
