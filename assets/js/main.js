// Keep interactions lightweight and accessible.

document.addEventListener('DOMContentLoaded', () => {
  /* ============================================
     Shared Helpers
     ============================================ */
  const byId = (...ids) => ids.map((id) => document.getElementById(id)).find(Boolean);
  const bySelector = (...selectors) => selectors.map((selector) => document.querySelector(selector)).find(Boolean);
  const allBySelector = (...selectors) => selectors.flatMap((selector) => Array.from(document.querySelectorAll(selector)));
  const getCardWrapper = (card) => card.closest('.col') || card.closest('.event-card') || card;
  const setCardVisibility = (card, shouldShow) => {
    getCardWrapper(card).style.display = shouldShow ? '' : 'none';
  };

  const eventDataMap = {
    'research-workshop': {
      title: 'ورشة مهارات البحث العلمي',
      category: 'ورشة عمل',
      subtitle: 'ورشة عملية لمساعدة الطلاب على كتابة سيرة أكاديمية واضحة وتجهيز ملفهم المهني بما يناسب الفرص العلمية والوظيفية.',
      heroImage: 'assets/img/ورشة إعداد السيرة الأكاديمية لطلاب SVU.png',
      date: '15 يونيو 2025',
      time: '6:00 مساءً',
      location: 'دمشق - مركز التدريب الطلابي',
      fee: 'مجانية',
      description1: 'ورشة عملية تشرح خطوات البحث العلمي، اختيار الموضوع، وتوثيق المصادر للطلاب في المراحل الجامعية المختلفة.',
      description2: 'كما تتضمن الورشة تدريباً على ترتيب المحتوى، وصياغة العبارات الأكاديمية المناسبة، وكيفية تخصيص السيرة حسب الهدف.',
      calendarText: 'ورشة مهارات البحث العلمي',
      calendarLocation: 'دمشق',
    },
    'programming-competition': {
      title: 'مسابقة حل المشكلات البرمجية',
      category: 'مسابقة',
      subtitle: 'تحدٍ برمجي مخصص للطلاب المتقدمين مع مسائل قصيرة تقيس سرعة التفكير والدقة في بناء الحلول.',
      heroImage: 'assets/img/مسابقة حل المشكلات البرمجية.png',
      date: '18 يونيو 2025',
      time: '4:30 عصراً',
      location: 'حلب - مختبر الحاسوب',
      fee: 'مجانية',
      description1: 'مسابقة زمنية لحل مسائل برمجية قصيرة تعزز التفكير المنطقي والعمل الجماعي بين طلاب الكليات التقنية.',
      description2: 'تشجع هذه المسابقة الطلاب على بناء حلول فعالة تحت الضغط وتحسين أسلوبهم في تحليل المشكلات الأكاديمية والتقنية.',
      calendarText: 'مسابقة حل المشكلات البرمجية',
      calendarLocation: 'حلب',
    },
    'study-seminar': {
      title: 'ندوة إدارة الوقت للطلاب',
      category: 'ندوة',
      subtitle: 'ندوة تفاعلية تتناول تنظيم الجدول الدراسي، تحديد الأولويات، واستخدام الأدوات الرقمية لدعم الإنجاز الأكاديمي.',
      heroImage: 'assets/img/ندوة إدارة الوقت للطلاب.png',
      date: '20 يونيو 2025',
      time: '8:00 مساءً',
      location: 'أونلاين',
      fee: 'مجانية',
      description1: 'ندوة أكاديمية تشرح استراتيجيات التعلم الذاتي وإدارة الوقت والاستفادة من موارد الجامعة الافتراضية بشكل فعّال.',
      description2: 'وتشمل مناقشة تطبيقات عملية تساعد الطلاب على تنظيم الوقت وتقليل الضغط أثناء الفصول الدراسية والاختبارات.',
      calendarText: 'ندوة إدارة الوقت للطلاب',
      calendarLocation: 'أونلاين',
    },
    'graduation-ceremony': {
      title: 'حفل تخرج الدفعة الجديدة',
      category: 'تخرج',
      subtitle: 'احتفال رسمي لتكريم الخريجين وتوثيق إنجازاتهم الأكاديمية بحضور الكادر التدريسي والأهالي.',
      heroImage: 'assets/img/حفل تخرج الدفعة الجديدة.png',
      date: '22 يونيو 2025',
      time: '11:00 صباحاً',
      location: 'اللاذقية - المسرح الجامعي',
      fee: 'مجانية',
      description1: 'احتفال رسمي يكرم الخريجين ويعرض أبرز مشاريعهم ومراحل نجاحهم الأكاديمي خلال سنوات الدراسة.',
      description2: 'يتضمن الحفل كلمات تكريمية وصوراً تذكارية وفقرات خاصة بالخريجين الذين أنهوا متطلبات التخرج بنجاح.',
      calendarText: 'حفل تخرج الدفعة الجديدة',
      calendarLocation: 'اللاذقية',
    },
    'new-access-center': {
      title: 'افتتاح مركز نفاذ جديد',
      category: 'افتتاح',
      subtitle: 'دعوة لحضور افتتاح مركز نفاذ جديد يسهّل الوصول إلى خدمات الجامعة الافتراضية للطلاب في المدينة.',
      heroImage: 'assets/img/افتتاح مركز نفاذ جديد.png',
      date: '25 يونيو 2025',
      time: '5:00 مساءً',
      location: 'حمص - مركز النفاذ',
      fee: 'مجانية',
      description1: 'دعوة لحضور افتتاح مركز نفاذ جديد يسهّل متابعة الخدمات التعليمية ويقرّب الجامعة من الطلاب في المدينة.',
      description2: 'سيُعرض خلال الافتتاح تعريف بخدمات المركز الجديدة وكيفية الاستفادة منه في المتابعة الأكاديمية والدعم الإداري.',
      calendarText: 'افتتاح مركز نفاذ جديد',
      calendarLocation: 'حمص',
    },
    'alumni-meeting': {
      title: 'لقاء مع خريجي SVU',
      category: 'لقاء أكاديمي',
      subtitle: 'جلسة حوارية مع خريجين يشاركون تجاربهم الأكاديمية والمهنية ونصائحهم للطلاب في سنوات الدراسة الأخيرة.',
      heroImage: 'assets/img/لقاء مع خريجي SVU.png',
      date: '28 يونيو 2025',
      time: '1:00 ظهراً',
      location: 'حلب - قاعة النقاشات',
      fee: 'مجانية',
      description1: 'جلسة حوارية لعرض تجارب الخريجين وتبادل النصائح الأكاديمية حول اختيار المسارات والمهارات المطلوبة بعد التخرج.',
      description2: 'يشارك فيها خريجون من تخصصات مختلفة لشرح أثر الدراسة المنظمة والاستفادة من الحياة الجامعية في بناء المسار المهني.',
      calendarText: 'لقاء مع خريجي SVU',
      calendarLocation: 'حلب',
    },
    'study-tools-workshop': {
      title: 'ورشة أدوات الدراسة الذكية',
      category: 'ورشة عمل',
      subtitle: 'ورشة رقمية تعرّف الطلاب على أدوات تنظيم الملاحظات وإدارة المهام والاستفادة من تقنيات التعلم الذاتي.',
      heroImage: 'assets/img/ورشة أدوات الدراسة الذكية.png',
      date: '1 يوليو 2025',
      time: '7:30 مساءً',
      location: 'أونلاين',
      fee: 'مجانية',
      description1: 'ورشة رقمية تعرّف الطلاب على أدوات تنظيم الملاحظات وإدارة المهام والاستفادة من تقنيات التعلم الذاتي.',
      description2: 'وتتضمن تدريباً على استخدام تطبيقات عملية تساعد في ترتيب المواد الدراسية وتحسين الإنتاجية الأسبوعية.',
      calendarText: 'ورشة أدوات الدراسة الذكية',
      calendarLocation: 'أونلاين',
    },
    'graduation-ceremony-latakia': {
      title: 'حفل تخرج الدفعة الصيفية',
      category: 'تخرج',
      subtitle: 'احتفال رسمي لتكريم الخريجين واستعراض مشاريعهم ومراحل نجاحهم الأكاديمية أمام أسرهم وزملائهم.',
      heroImage: 'assets/img/حفل تخرج الدفعة الجديدة.png',
      date: '4 يوليو 2025',
      time: '9:00 صباحاً',
      location: 'اللاذقية - المسرح الجامعي',
      fee: 'مجانية',
      description1: 'احتفال رسمي لتكريم الخريجين واستعراض مشاريعهم ومراحل نجاحهم الأكاديمية أمام أسرهم وزملائهم.',
      description2: 'يشمل الحفل كلمات تكريم وصوراً جماعية وفقرات احتفالية تمثل نهاية مرحلة وبداية أخرى في المسار الجامعي.',
      calendarText: 'حفل تخرج الدفعة الصيفية',
      calendarLocation: 'اللاذقية',
    },
    'new-access-center-damascus': {
      title: 'افتتاح مركز نفاذ جديد',
      category: 'افتتاح',
      subtitle: 'دعوة لحضور افتتاح مركز نفاذ جديد يسهّل على الطلاب الوصول إلى خدمات الجامعة الافتراضية في دمشق.',
      heroImage: 'assets/img/افتتاح مركز نفاذ جديد.png',
      date: '6 يوليو 2025',
      time: '4:00 عصراً',
      location: 'دمشق - مركز النفاذ',
      fee: 'مجانية',
      description1: 'دعوة لحضور افتتاح مركز نفاذ جديد يسهّل على الطلاب الوصول إلى خدمات الجامعة الافتراضية في دمشق.',
      description2: 'يمثل المركز نقطة دعم جديدة للطلاب الراغبين في متابعة شؤونهم الأكاديمية والإدارية بالقرب من مكان إقامتهم.',
      calendarText: 'افتتاح مركز نفاذ جديد',
      calendarLocation: 'دمشق',
    },
  };

  const selectedEventId = new URLSearchParams(window.location.search).get('event') || 'research-workshop';
  const selectedEvent = eventDataMap[selectedEventId];

  if (selectedEvent) {
    const eventHeroImage = byId('eventHeroImage');
    const eventCategoryBadge = byId('eventCategoryBadge');
    const eventTitle = byId('eventTitle');
    const eventSubtitle = byId('eventSubtitle');
    const eventDate = byId('eventDate');
    const eventTime = byId('eventTime');
    const eventLocation = byId('eventLocation');
    const eventFee = byId('eventFee');
    const eventDescription1 = byId('eventDescription1');
    const eventDescription2 = byId('eventDescription2');
    const calendarButton = document.querySelector('a[href*="calendar.google.com/calendar/render"]');
    const shareTitle = document.getElementById('shareModalLabel');
    const imageModalLabel = document.getElementById('imageModalLabel');

    if (eventHeroImage) eventHeroImage.src = selectedEvent.heroImage;
    if (eventCategoryBadge) eventCategoryBadge.textContent = selectedEvent.category;
    if (eventTitle) eventTitle.textContent = selectedEvent.title;
    if (eventSubtitle) eventSubtitle.textContent = selectedEvent.subtitle;
    if (eventDate) eventDate.textContent = selectedEvent.date;
    if (eventTime) eventTime.textContent = selectedEvent.time;
    if (eventLocation) eventLocation.textContent = selectedEvent.location;
    if (eventFee) eventFee.textContent = selectedEvent.fee;
    if (eventDescription1) eventDescription1.textContent = selectedEvent.description1;
    if (eventDescription2) eventDescription2.textContent = selectedEvent.description2;
    document.title = `${selectedEvent.title} | دليل فعاليات SVU`;
    if (shareTitle) shareTitle.textContent = `شارك: ${selectedEvent.title}`;
    if (imageModalLabel) imageModalLabel.textContent = selectedEvent.title;

    if (calendarButton) {
      const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(selectedEvent.calendarText)}&dates=20250625T140000Z/20250625T170000Z&details=${encodeURIComponent(selectedEvent.subtitle)}&location=${encodeURIComponent(selectedEvent.calendarLocation)}`;
      calendarButton.setAttribute('href', calendarUrl);
    }
  }

  /* ============================================
     1. DARK MODE TOGGLE
     ============================================ */
  const darkModeToggle = byId('darkModeToggle', 'themeToggleBtn');
  const themeIcon = bySelector('#darkModeToggle .theme-icon', '#themeToggleBtn .theme-icon', '.theme-icon');
  const themeText = bySelector('#darkModeToggle .theme-text', '#themeToggleBtn .theme-text', '.theme-text');
  const darkModeStorageKey = 'svu-dark-mode';

  const applyDarkMode = (enabled) => {
    document.body.classList.toggle('dark-mode', enabled);
    localStorage.setItem(darkModeStorageKey, enabled ? 'enabled' : 'disabled');

    if (darkModeToggle) {
      darkModeToggle.setAttribute('aria-pressed', String(enabled));
    }

    if (themeIcon) {
      themeIcon.textContent = enabled ? '☀️' : '🌙';
    }

    if (themeText) {
      themeText.textContent = enabled ? 'Light Mode' : 'Dark Mode';
    }
  };

  const savedDarkMode = localStorage.getItem(darkModeStorageKey) === 'enabled';
  applyDarkMode(savedDarkMode);

  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
      applyDarkMode(!document.body.classList.contains('dark-mode'));
    });
  }

  /* ============================================
     2. SCROLL TO TOP BUTTON
     ============================================ */
  const scrollTopBtn = byId('scrollTopBtn');

  /* ============================================
     About Page Menu Toggle
     ============================================ */
  const aboutMenuToggle = byId('aboutMenuToggle');
  const aboutSections = byId('aboutSections');

  if (aboutMenuToggle && aboutSections) {
    aboutMenuToggle.addEventListener('click', () => {
      const isVisible = aboutSections.classList.contains('show');
      aboutSections.classList.toggle('show', !isVisible);
      aboutMenuToggle.setAttribute('aria-expanded', String(!isVisible));
    });
  }

  const toggleScrollTopButton = () => {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle('show', window.scrollY > 300);
  };

  if (scrollTopBtn) {
    toggleScrollTopButton();
    window.addEventListener('scroll', toggleScrollTopButton);
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================
     3. EVENTS FILTER (events.html)
     ============================================ */
  const searchInput = byId('searchInput', 'eventSearchInput');
  const categoryFilter = byId('categoryFilter');
  const locationFilter = byId('locationFilter');
  const dateFilter = byId('dateFilter');
  const searchButton = byId('searchBtn', 'searchEventsBtn');
  const resetButton = byId('resetFiltersBtn');
  const noResultsAlert = byId('noResultsAlert');
  const eventCards = allBySelector('.event-card');

  const filterEvents = () => {
    if (!eventCards.length) return;

    const searchValue = (searchInput?.value || '').trim().toLowerCase();
    const categoryValue = (categoryFilter?.value || 'all').trim();
    const locationValue = (locationFilter?.value || 'all').trim();
    const dateValue = (dateFilter?.value || '').trim();

    let visibleCount = 0;

    eventCards.forEach((card) => {
      const title = (card.querySelector('.card-title')?.textContent || '').toLowerCase();
      const cardCategory = (card.getAttribute('data-category') || '').trim();
      const cardLocation = (card.getAttribute('data-location') || '').trim();
      const cardDate = (card.getAttribute('data-date') || '').trim();
      const matchesSearch = !searchValue || title.includes(searchValue);
      const matchesCategory = categoryValue === 'all' || cardCategory === categoryValue;
      const matchesLocation = locationValue === 'all' || cardLocation === locationValue;
      const matchesDate = !dateValue || cardDate >= dateValue;
      const shouldShow = matchesSearch && matchesCategory && matchesLocation && matchesDate;

      setCardVisibility(card, shouldShow);

      if (shouldShow) {
        visibleCount += 1;
      }
    });

    if (noResultsAlert) {
      noResultsAlert.classList.toggle('d-none', visibleCount !== 0);
    }
  };

  const resetFilters = () => {
    if (searchInput) searchInput.value = '';
    if (categoryFilter) categoryFilter.value = 'all';
    if (locationFilter) locationFilter.value = 'all';
    if (dateFilter) dateFilter.value = '';

    eventCards.forEach((card) => setCardVisibility(card, true));

    if (noResultsAlert) {
      noResultsAlert.classList.add('d-none');
    }
  };

  if (searchButton) {
    searchButton.addEventListener('click', filterEvents);
  }

  if (resetButton) {
    resetButton.addEventListener('click', resetFilters);
  }

  [searchInput, categoryFilter, locationFilter, dateFilter].forEach((field) => {
    if (!field) return;
    field.addEventListener('change', filterEvents);
  });

  if (searchInput) {
    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        filterEvents();
      }
    });
  }

  /* ============================================
     4. CATEGORY BADGE FILTER (index.html)
     ============================================ */
  const latestEventsSection = byId('latest-events');
  const categoryButtons = allBySelector('.category-badge', '.category-filter-btn', '[data-filter]');
  const indexEventCards = allBySelector('#latest-events .event-card', '.event-card');

  const applyCategoryFilter = (category) => {
    indexEventCards.forEach((card) => {
      const cardCategory = (card.getAttribute('data-category') || '').trim();
      const shouldShow = category === 'all' || cardCategory === category;
      setCardVisibility(card, shouldShow);
    });
  };

  if (categoryButtons.length && indexEventCards.length) {
    categoryButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedCategory = button.getAttribute('data-filter') || button.getAttribute('data-category') || 'all';

        categoryButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');

        applyCategoryFilter(selectedCategory);

        if (latestEventsSection) {
          latestEventsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ============================================
     5. CONTACT FORM VALIDATION (contact.html)
     ============================================ */
  const contactForm = byId('contactForm');
  const formAlert = byId('formAlert', 'form-message');

  const contactFields = contactForm
    ? {
        name: byId('contactName'),
        email: byId('contactEmail'),
        subject: byId('contactSubject'),
        message: byId('contactMessage'),
        privacy: byId('contactPrivacy'),
      }
    : {};

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const clearValidation = () => {
    if (!contactForm) return;

    contactForm.querySelectorAll('.is-valid, .is-invalid').forEach((field) => {
      field.classList.remove('is-valid', 'is-invalid');
    });
  };

  const showFormAlert = (type, message) => {
    if (!formAlert) return;

    formAlert.innerHTML = `<div class="alert alert-${type} mb-0" role="alert">${message}</div>`;
  };

  const markFieldState = (field, isValid) => {
    if (!field) return;
    field.classList.toggle('is-valid', isValid);
    field.classList.toggle('is-invalid', !isValid);
  };

  const validateForm = () => {
    if (!contactForm) return false;

    clearValidation();
    if (formAlert) {
      formAlert.innerHTML = '';
    }

    const nameValue = (contactFields.name?.value || '').trim();
    const emailValue = (contactFields.email?.value || '').trim();
    const messageValue = (contactFields.message?.value || '').trim();
    const privacyAccepted = Boolean(contactFields.privacy?.checked);

    const nameValid = nameValue.length >= 3;
    const emailValid = emailRegex.test(emailValue);
    const messageValid = messageValue.length >= 20;
    const privacyValid = privacyAccepted;

    markFieldState(contactFields.name, nameValid);
    markFieldState(contactFields.email, emailValid);
    markFieldState(contactFields.subject, Boolean(contactFields.subject?.value));
    markFieldState(contactFields.message, messageValid);
    markFieldState(contactFields.privacy, privacyValid);

    const isValid = nameValid && emailValid && messageValid && privacyValid && Boolean(contactFields.subject?.value);

    if (!isValid) {
      showFormAlert('danger', '❌ يرجى تصحيح الأخطاء أعلاه');
      return false;
    }

    showFormAlert('success', '✅ تم إرسال رسالتك بنجاح! سنرد عليك خلال 48 ساعة');

    window.setTimeout(() => {
      contactForm.reset();
      clearValidation();
    }, 2000);

    return true;
  };

  if (contactForm) {
    Object.values(contactFields).forEach((field) => {
      if (!field) return;
      const clearOnInput = () => field.classList.remove('is-valid', 'is-invalid');
      field.addEventListener('input', clearOnInput);
      field.addEventListener('change', clearOnInput);
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      validateForm();
    });
  }

  /* ============================================
     6. EVENT GALLERY MODAL (event.html)
     ============================================ */
  const galleryModal = byId('imageModal');
  const modalImage = byId('modalImage', 'imageModalSrc');
  const galleryImages = allBySelector('.gallery-img', '[data-gallery-src]');

  if (galleryImages.length && modalImage) {
    galleryImages.forEach((image) => {
      image.addEventListener('click', () => {
        const fullImageSrc = image.getAttribute('data-full-src') || image.getAttribute('data-gallery-src') || image.getAttribute('src');
        modalImage.setAttribute('src', fullImageSrc || '');
        modalImage.setAttribute('alt', image.getAttribute('alt') || 'صورة الفعالية');

        if (galleryModal && window.bootstrap?.Modal) {
          window.bootstrap.Modal.getOrCreateInstance(galleryModal).show();
        }
      });
    });
  }

  /* ============================================
     7. SHARE MODAL (event.html)
     ============================================ */
  const copyLinkBtn = byId('copyLinkBtn');
  const shareUrlButtons = allBySelector('[data-share-url]');

  if (shareUrlButtons.length) {
    const encodedUrl = encodeURIComponent(window.location.href);
    const encodedTitle = encodeURIComponent(document.title);

    shareUrlButtons.forEach((button) => {
      const type = button.getAttribute('data-share-url');

      if (type === 'whatsapp') {
        button.href = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
      }

      if (type === 'facebook') {
        button.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
      }
    });
  }

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        const originalText = copyLinkBtn.textContent;
        copyLinkBtn.textContent = '✅ تم النسخ!';

        window.setTimeout(() => {
          copyLinkBtn.textContent = originalText || 'نسخ الرابط';
        }, 2000);
      } catch (error) {
        // Clipboard access can fail in restricted contexts; keep the UI stable.
      }
    });
  }
});
