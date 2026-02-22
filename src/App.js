import React, { useState, useEffect } from 'react';
import './App.css';

// ===== Icons Components =====
const CoffeeIcon = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <line x1="6" y1="1" x2="6" y2="4" />
    <line x1="10" y1="1" x2="10" y2="4" />
    <line x1="14" y1="1" x2="14" y2="4" />
  </svg>
);

const LeafIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const StarIcon = ({ filled }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const ArrowDownIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19,12 12,19 5,12" />
  </svg>
);

const QuoteIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.1">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21c0 1 0 1 1 1z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
  </svg>
);

// ===== Data =====
const menuItems = [
  { 
    category: 'Еспресо',
    items: [
      { name: 'Еспресо', price: '45', description: 'Класичний подвійний шот' },
      { name: 'Американо', price: '55', description: 'Еспресо з гарячою водою' },
      { name: 'Лонг блек', price: '60', description: 'Інтенсивний смак, більше води' },
    ]
  },
  { 
    category: 'Молочні напої',
    items: [
      { name: 'Капучіно', price: '65', description: 'Еспресо з шовковистою пінкою' },
      { name: 'Латте', price: '70', description: 'Ніжний, кремовий смак' },
      { name: 'Флет вайт', price: '70', description: 'Подвійний еспресо, мікропінка' },
      { name: 'Раф', price: '85', description: 'Вершки, ванільний цукор' },
    ]
  },
  { 
    category: 'Авторські напої',
    items: [
      { name: 'Вільний Латте', price: '90', description: 'Лавандовий сироп, мед' },
      { name: 'Львівська Кава', price: '85', description: 'За традиційним рецептом' },
      { name: 'Карамельний Макіато', price: '80', description: 'Солона карамель' },
      { name: 'Мокко', price: '85', description: 'Бельгійський шоколад' },
    ]
  },
  { 
    category: 'Холодні напої',
    items: [
      { name: 'Айс Латте', price: '75', description: 'Освіжаючий, з льодом' },
      { name: 'Колд Брю', price: '80', description: '18 годин заварювання' },
      { name: 'Фраппе', price: '85', description: 'Кремова текстура' },
      { name: 'Бамбл', price: '90', description: 'Еспресо, апельсин, мед' },
    ]
  }
];

const reviews = [
  {
    name: 'Олена К.',
    text: 'Найкраща кава у Львові! Атмосфера неймовірна, персонал привітний. Завжди приходжу сюди працювати з ноутбуком.',
    rating: 5,
    date: 'Січень 2026'
  },
  {
    name: 'Максим П.',
    text: 'Відкрив для себе це місце випадково і тепер це моя улюблена кав\'ярня. Раф просто божественний!',
    rating: 5,
    date: 'Лютий 2026'
  },
  {
    name: 'Анна С.',
    text: 'Затишно, смачно, душевно. Кавʼярня з характером. Рекомендую всім, хто цінує справжню каву.',
    rating: 5,
    date: 'Грудень 2025'
  },
  {
    name: 'Ігор В.',
    text: 'Прекрасне місце для зустрічей з друзями. Великий вибір напоїв, смачні десерти. Обслуговування на вищому рівні.',
    rating: 5,
    date: 'Лютий 2026'
  }
];

const galleryImages = [
  { id: 1, title: 'Інтер\'єр', emoji: '🏠' },
  { id: 2, title: 'Кава', emoji: '☕' },
  { id: 3, title: 'Десерти', emoji: '🍰' },
  { id: 4, title: 'Атмосфера', emoji: '✨' },
  { id: 5, title: 'Барна стійка', emoji: '🎯' },
  { id: 6, title: 'Деталі', emoji: '🌿' },
];

const hoursData = [
  { day: 'Понеділок', time: '8:30 – 21:00', isWeekend: false },
  { day: 'Вівторок', time: '8:30 – 21:00', isWeekend: false },
  { day: 'Середа', time: '8:30 – 21:00', isWeekend: false },
  { day: 'Четвер', time: '8:30 – 21:00', isWeekend: false },
  { day: "П'ятниця", time: '8:30 – 21:00', isWeekend: false },
  { day: 'Субота', time: '9:30 – 21:00', isWeekend: true },
  { day: 'Неділя', time: '9:30 – 21:00', isWeekend: true },
];

const values = [
  {
    icon: '☕',
    title: 'Якість зерна',
    description: 'Ми працюємо лише з найкращими постачальниками кави. Кожна партія ретельно відібрана та обсмажена майстрами своєї справи.'
  },
  {
    icon: '🤝',
    title: 'Спільнота',
    description: 'Кавʼярня Вільних — це місце зустрічей однодумців. Тут народжуються ідеї, дружба та натхнення.'
  },
  {
    icon: '🌱',
    title: 'Сталість',
    description: 'Ми дбаємо про довкілля: використовуємо екологічний посуд, підтримуємо локальних виробників.'
  },
  {
    icon: '💛',
    title: 'Душевність',
    description: 'Кожен гість для нас особливий. Ми памʼятаємо ваші улюблені напої та завжди раді бачити.'
  }
];

// ===== Components =====
const Navigation = ({ scrolled }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={`navigation ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#hero" className="nav-logo">
          <span className="nav-logo-icon">☕</span>
          <span className="nav-logo-text">Вільних</span>
        </a>
        
        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>Про нас</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Меню</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Галерея</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Відгуки</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Контакти</a>
        </div>
      </div>
    </nav>
  );
};

const HeroSection = () => (
  <section id="hero" className="hero">
    <div className="hero-bg-pattern"></div>
    <div className="hero-floating-elements">
      <div className="floating-bean bean-1">☕</div>
      <div className="floating-bean bean-2">✦</div>
      <div className="floating-bean bean-3">◈</div>
      <div className="floating-bean bean-4">❋</div>
    </div>
    
    <div className="hero-content">
      <div className="hero-badge">
        <LeafIcon />
        <span>Specialty Coffee</span>
      </div>
      
      <h1 className="hero-title">
        <span className="hero-title-line">Кавʼярня</span>
        <span className="hero-title-line hero-title-accent">Вільних</span>
      </h1>
      
      <div className="hero-divider">
        <span></span>
        <CoffeeIcon size={40} />
        <span></span>
      </div>
      
      <p className="hero-tagline">
        Місце, де народжується свобода думок<br />
        та смакує справжня львівська кава
      </p>
      
      <div className="hero-location">
        <MapPinIcon />
        <span>вул. Хімічна, Львів</span>
      </div>

      <div className="hero-cta">
        <a href="#menu" className="btn btn-primary">
          Переглянути меню
        </a>
        <a href="#contact" className="btn btn-secondary">
          Як нас знайти
        </a>
      </div>
    </div>

    <a href="#about" className="scroll-indicator">
      <span>Гортай вниз</span>
      <ArrowDownIcon />
    </a>

    <div className="hero-bottom-wave">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,64 C480,150 960,-20 1440,64 L1440,120 L0,120 Z" fill="var(--color-cream)"/>
      </svg>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="about" className="about-section">
    <div className="container">
      <div className="section-header">
        <span className="section-label">Наша історія</span>
        <h2 className="section-title">Про Кавʼярню Вільних</h2>
        <p className="section-subtitle">
          Більше, ніж просто кава — це філософія життя
        </p>
      </div>

      <div className="about-content">
        <div className="about-story">
          <div className="about-story-card">
            <div className="story-icon">🏛️</div>
            <h3>Народження ідеї</h3>
            <p>
              Кавʼярня Вільних зʼявилася з мрії створити простір, 
              де кожен міг би відчути себе вільним. Вільним від буденності, 
              від поспіху, від щоденних турбот. Місце, де час зупиняється, 
              а кава стає ритуалом.
            </p>
          </div>
          
          <div className="about-story-card">
            <div className="story-icon">☕</div>
            <h3>Наша місія</h3>
            <p>
              Ми прагнемо не просто подавати каву — ми створюємо досвід. 
              Кожна філіжанка приготована з любовʼю, кожен гість — 
              частина нашої великої родини. Ми віримо, що хороша кава 
              обʼєднує людей.
            </p>
          </div>

          <div className="about-story-card">
            <div className="story-icon">🌟</div>
            <h3>Наше бачення</h3>
            <p>
              Львів — місто кави, і ми пишаємося бути його частиною. 
              Наша мета — зберігати та примножувати кавову культуру міста, 
              водночас додаючи сучасні тренди та інновації.
            </p>
          </div>
        </div>

        <div className="about-stats">
          <div className="stat-item">
            <span className="stat-number">5+</span>
            <span className="stat-label">років досвіду</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">15K+</span>
            <span className="stat-label">задоволених гостей</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">20+</span>
            <span className="stat-label">видів кави</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">любові до справи</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ValuesSection = () => (
  <section className="values-section">
    <div className="container">
      <div className="section-header">
        <span className="section-label">Чому ми</span>
        <h2 className="section-title">Наші цінності</h2>
      </div>
      
      <div className="values-grid">
        {values.map((value, index) => (
          <div key={index} className="value-card">
            <div className="value-icon">{value.icon}</div>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="menu" className="menu-section">
      <div className="menu-bg-decoration"></div>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Смакуйте</span>
          <h2 className="section-title">Наше Меню</h2>
          <p className="section-subtitle">
            Відкрийте для себе світ неперевершених смаків
          </p>
        </div>

        <div className="menu-categories">
          {menuItems.map((category, index) => (
            <button
              key={index}
              className={`menu-category-btn ${activeCategory === index ? 'active' : ''}`}
              onClick={() => setActiveCategory(index)}
            >
              {category.category}
            </button>
          ))}
        </div>

        <div className="menu-items">
          {menuItems[activeCategory].items.map((item, index) => (
            <div key={index} className="menu-item">
              <div className="menu-item-content">
                <div className="menu-item-header">
                  <h4 className="menu-item-name">{item.name}</h4>
                  <span className="menu-item-dots"></span>
                  <span className="menu-item-price">{item.price} ₴</span>
                </div>
                <p className="menu-item-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="menu-note">
          <p>* Ціни вказані в українських гривнях. Меню може змінюватися залежно від сезону.</p>
        </div>
      </div>
    </section>
  );
};

const GallerySection = () => (
  <section id="gallery" className="gallery-section">
    <div className="container">
      <div className="section-header">
        <span className="section-label">Атмосфера</span>
        <h2 className="section-title">Галерея</h2>
        <p className="section-subtitle">
          Зазирніть до нас віртуально
        </p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((image) => (
          <div key={image.id} className={`gallery-item gallery-item-${image.id}`}>
            <div className="gallery-item-content">
              <span className="gallery-emoji">{image.emoji}</span>
              <span className="gallery-title">{image.title}</span>
            </div>
            <div className="gallery-overlay">
              <span>{image.title}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="gallery-cta">
        <p>Більше фото в нашому Instagram</p>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-link">
          <InstagramIcon />
          <span>@kavyarnya.vilnyh</span>
        </a>
      </div>
    </div>
  </section>
);

const ReviewsSection = () => {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Відгуки</span>
          <h2 className="section-title">Що кажуть гості</h2>
        </div>

        <div className="reviews-carousel">
          <div className="review-card">
            <QuoteIcon />
            <div className="review-rating">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} filled={i < reviews[currentReview].rating} />
              ))}
            </div>
            <p className="review-text">"{reviews[currentReview].text}"</p>
            <div className="review-author">
              <span className="author-name">{reviews[currentReview].name}</span>
              <span className="review-date">{reviews[currentReview].date}</span>
            </div>
          </div>

          <div className="reviews-dots">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`review-dot ${currentReview === index ? 'active' : ''}`}
                onClick={() => setCurrentReview(index)}
              />
            ))}
          </div>
        </div>

        <div className="reviews-summary">
          <div className="summary-item">
            <StarIcon filled />
            <span className="summary-rating">5.0</span>
            <span className="summary-text">на Google Maps</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const HoursSection = () => {
  const today = new Date().getDay();
  const dayIndex = today === 0 ? 6 : today - 1;
  
  // Перевірка чи зараз відчинено
  const isOpen = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute; // час у хвилинах
    
    const dayOfWeek = now.getDay(); // 0 = неділя, 6 = субота
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    // Години роботи у хвилинах
    const openTime = isWeekend ? 9 * 60 + 30 : 8 * 60 + 30; // 9:30 або 8:30
    const closeTime = 21 * 60; // 21:00
    
    return currentTime >= openTime && currentTime < closeTime;
  };
  
  const openNow = isOpen();

  return (
    <section className="hours-section">
      <div className="container">
        <div className="hours-wrapper">
          <div className="hours-info">
            <div className="section-header left-aligned">
              <span className="section-label">Графік</span>
              <h2 className="section-title">Години роботи</h2>
            </div>
            
            <p className="hours-description">
              Ми працюємо щодня, щоб ви могли насолодитися 
              улюбленою кавою в зручний для вас час.
            </p>

            <div className={`current-status ${openNow ? 'open' : 'closed'}`}>
              <span className={`status-dot ${openNow ? 'open' : 'closed'}`}></span>
              <span>{openNow ? 'Зараз відчинено' : 'Зараз зачинено'}</span>
            </div>
          </div>

          <div className="hours-table">
            <ul className="hours-list">
              {hoursData.map((item, index) => (
                <li 
                  key={index} 
                  className={`hours-item ${index === dayIndex ? 'today' : ''} ${item.isWeekend ? 'weekend' : ''}`}
                >
                  <span className="hours-day">
                    {index === dayIndex && <span className="today-badge">Сьогодні</span>}
                    {item.day}
                  </span>
                  <span className="hours-time">
                    <ClockIcon />
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section id="contact" className="contact-section">
    <div className="container">
      <div className="section-header">
        <span className="section-label">Контакти</span>
        <h2 className="section-title">Завітайте до нас</h2>
        <p className="section-subtitle">
          Ми завжди раді новим та постійним гостям
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">
            <MapPinIcon />
          </div>
          <h3>Адреса</h3>
          <p>
            вул. Хімічна<br />
            Львів, Львівська область<br />
            79000, Україна
          </p>
          <a 
            href="https://maps.google.com/?q=Khimichna+St,+Lviv,+Ukraine" 
            target="_blank" 
            rel="noopener noreferrer"
            className="contact-link"
          >
            Відкрити на мапі →
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <PhoneIcon />
          </div>
          <h3>Телефон</h3>
          <p>
            Дзвоніть нам для бронювання<br />
            або будь-яких запитань
          </p>
          <a href="tel:+380950249756" className="contact-link phone-link">
            095 024 9756
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <InstagramIcon />
          </div>
          <h3>Соціальні мережі</h3>
          <p>
            Слідкуйте за нами<br />
            в Instagram
          </p>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="contact-link"
          >
            @kavyarnya.vilnyh
          </a>
        </div>
      </div>

      <div className="contact-map">
        <div className="map-placeholder">
          <MapPinIcon />
          <span>Кавʼярня Вільних</span>
          <p>вул. Хімічна, Львів</p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="footer-wave">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,40 C480,-40 960,100 1440,40 L1440,0 L0,0 Z" fill="var(--color-cream)"/>
      </svg>
    </div>
    
    <div className="container">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon">☕</span>
            <span className="footer-logo-text">Кавʼярня Вільних</span>
          </div>
          <p className="footer-tagline">
            Місце, де народжується свобода
          </p>
          <div className="footer-social">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Навігація</h4>
            <a href="#about">Про нас</a>
            <a href="#menu">Меню</a>
            <a href="#gallery">Галерея</a>
            <a href="#reviews">Відгуки</a>
          </div>
          
          <div className="footer-column">
            <h4>Контакти</h4>
            <p>вул. Хімічна, Львів</p>
            <a href="tel:+380950249756">095 024 9756</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Кавʼярня Вільних. Всі права захищено.
        </p>
        <p className="made-with">
          Зроблено з <HeartIcon /> у Львові
        </p>
      </div>
    </div>
  </footer>
);

// ===== Main App =====
function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <Navigation scrolled={scrolled} />
      <HeroSection />
      <AboutSection />
      <ValuesSection />
      <MenuSection />
      <GallerySection />
      <ReviewsSection />
      <HoursSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
