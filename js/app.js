/**
 * ============================================================================
 * ORIN Construction — Main Application Logic
 * Dependencies loaded beforehand:
 *   - js/config.js        (window.ORIN_CONFIG)
 *   - js/translations.js  (window.ORIN_TRANSLATIONS)
 *   - js/projects-data.js (window.ORIN_SERVICES, window.ORIN_CREDENTIALS)
 * ============================================================================
 */

(function () {
  'use strict';

  const config = window.ORIN_CONFIG;
  const i18n = window.ORIN_TRANSLATIONS;
  const serviceGroups = window.ORIN_SERVICES;
  const credentialDocs = window.ORIN_CREDENTIALS;

  let currentLang = config.defaultLang || 'en';
  let activeFilter = 'all';
  let selectedProjectService = '';
  let toastTimer = null;

  /**
   * Generates a clean ORIN-branded placeholder image if a local photo is missing.
   */
  function getFallbackImg(label) {
    return 'https://placehold.co/800x500/1E2733/F36F13?text=' + encodeURIComponent(label);
  }

  /**
   * Displays a temporary floating notification banner.
   */
  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add('hidden');
    }, 3600);
  }

  /**
   * Renders the filtered project showcase cards into #servicesGalleryContainer.
   */
  function renderGallery() {
    const container = document.getElementById('servicesGalleryContainer');
    if (!container) return;

    const filteredGroups = activeFilter === 'all'
      ? serviceGroups
      : serviceGroups.filter(function (g) { return g.serviceGroup === activeFilter; });

    container.innerHTML = filteredGroups.map(function (group) {
      const kicker = currentLang === 'en' ? group.kickerEn : group.kickerAr;
      const title = currentLang === 'en' ? group.titleEn : group.titleAr;
      const desc = currentLang === 'en' ? group.descEn : group.descAr;
      const viewLabel = i18n[currentLang].viewDetails;

      const cardsHtml = group.projects.map(function (proj, idx) {
        const pTitle = currentLang === 'en' ? proj.titleEn : proj.titleAr;
        const pDesc = currentLang === 'en' ? proj.descEn : proj.descAr;
        const fallbackUrl = getFallbackImg(proj.titleEn);

        return [
          '<div onclick="openLightbox(\'' + group.id + '\', ' + idx + ')" class="group cursor-pointer bg-white rounded-xl border border-orinBorder overflow-hidden shadow-sm hover:shadow-xl hover:border-orinOrange/50 transition-all duration-300 flex flex-col">',
          '  <div class="relative aspect-[16/10] bg-orinNavy overflow-hidden">',
          '    <img src="' + proj.img + '" alt="' + pTitle + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fallbackUrl + '\';" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />',
          '    <div class="absolute inset-0 bg-gradient-to-t from-orinNavy/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-start p-4">',
          '      <span class="text-xs font-bold text-white bg-orinOrange px-3 py-1.5 rounded-md">' + viewLabel + '</span>',
          '    </div>',
          '  </div>',
          '  <div class="p-5 flex-1 flex flex-col justify-between">',
          '    <div>',
          '      <h4 class="font-display font-bold text-base text-orinNavy group-hover:text-orinOrange transition-colors mb-1.5">' + pTitle + '</h4>',
          '      <p class="text-xs sm:text-sm text-orinSlate leading-relaxed">' + pDesc + '</p>',
          '    </div>',
          '  </div>',
          '</div>'
        ].join('\n');
      }).join('');

      return [
        '<div class="bg-white rounded-2xl border border-orinBorder p-6 sm:p-8 shadow-sm">',
        '  <div class="max-w-3xl mb-7">',
        '    <span class="block text-xs font-bold tracking-[0.24em] uppercase text-orinOrange mb-2">' + kicker + '</span>',
        '    <h3 class="font-display font-bold text-2xl sm:text-3xl text-orinNavy mb-3">' + title + '</h3>',
        '    <p class="text-sm sm:text-base text-orinSlate leading-relaxed">' + desc + '</p>',
        '  </div>',
        '  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">',
        cardsHtml,
        '  </div>',
        '</div>'
      ].join('\n');
    }).join('');
  }

  /**
   * Updates active service filter tab and re-renders the gallery.
   */
  function setFilter(filterKey) {
    activeFilter = filterKey;
    document.querySelectorAll('.filter-tab').forEach(function (btn) {
      if (btn.dataset.filter === filterKey) {
        btn.className = 'filter-tab px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-orinOrange text-white shadow-sm';
      } else {
        btn.className = 'filter-tab px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-orinNavy border border-orinBorder hover:border-orinNavy';
      }
    });
    renderGallery();
  }

  /**
   * Filters by service and smoothly scrolls to the project showcase.
   */
  function jumpToService(filterKey) {
    setFilter(filterKey);
    const target = document.getElementById('projects');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }

  /**
   * Opens the lightbox modal for a selected project card.
   */
  function openLightbox(groupId, projIdx) {
    const group = serviceGroups.find(function (g) { return g.id === groupId; });
    if (!group || !group.projects[projIdx]) return;
    const proj = group.projects[projIdx];

    selectedProjectService = group.serviceOption;

    const lbDialog = document.getElementById('lbDialog');
    const lbMedia = document.getElementById('lbMediaContainer');
    const lbImg = document.getElementById('lbImage');
    const lbFallback = document.getElementById('lbDocFallback');
    const lbRequestBtn = document.getElementById('lbRequestBtn');
    const fallbackUrl = getFallbackImg(proj.titleEn);

    lbDialog.className = 'bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-orinBorder max-h-[92vh] flex flex-col';
    lbMedia.className = 'relative bg-orinNavy aspect-[16/10] max-h-[460px] w-full overflow-hidden flex items-center justify-center';
    lbImg.className = 'w-full h-full object-contain bg-orinNavy';
    lbImg.classList.remove('hidden');
    lbFallback.classList.add('hidden');

    lbImg.onerror = function () {
      this.onerror = null;
      this.src = fallbackUrl;
    };
    lbImg.src = proj.img;
    lbImg.alt = currentLang === 'en' ? proj.titleEn : proj.titleAr;

    if (lbRequestBtn) lbRequestBtn.classList.remove('hidden');

    document.getElementById('lbKicker').textContent = currentLang === 'en' ? group.kickerEn : group.kickerAr;
    document.getElementById('lbTitle').textContent = currentLang === 'en' ? proj.titleEn : proj.titleAr;
    document.getElementById('lbDesc').textContent = currentLang === 'en' ? proj.descEn : proj.descAr;

    document.getElementById('lightboxModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  /**
   * Opens the lightbox modal for Official Credentials (CR or Establishment Card).
   */
  function openDocLightbox(docKey) {
    const src = credentialDocs[docKey];
    if (!src) return;

    const lbDialog = document.getElementById('lbDialog');
    const lbMedia = document.getElementById('lbMediaContainer');
    const lbImg = document.getElementById('lbImage');
    const lbFallback = document.getElementById('lbDocFallback');
    const lbRequestBtn = document.getElementById('lbRequestBtn');

    if (lbRequestBtn) lbRequestBtn.classList.add('hidden');

    const isCr = docKey === 'cr';
    lbDialog.className = 'bg-white rounded-2xl ' + (isCr ? 'max-w-5xl' : 'max-w-2xl') + ' w-full overflow-hidden shadow-2xl border border-orinBorder max-h-[92vh] flex flex-col';
    lbMedia.className = 'relative bg-orinSurface max-h-[70vh] w-full overflow-auto flex items-center justify-center p-3 sm:p-5';
    lbImg.className = 'max-w-full max-h-[65vh] w-auto h-auto object-contain rounded-lg shadow-sm border border-orinBorder bg-white';

    lbImg.classList.remove('hidden');
    lbFallback.classList.add('hidden');

    // Structured fallback card if official scan image has not been placed yet
    lbImg.onerror = function () {
      this.onerror = null;
      lbImg.classList.add('hidden');
      lbFallback.classList.remove('hidden');
      lbFallback.innerHTML = isCr ? [
        '<div class="bg-white rounded-xl border border-orinBorder p-6 max-w-2xl mx-auto shadow-sm">',
        '  <div class="flex items-center justify-between border-b border-orinBorder pb-4 mb-4">',
        '    <div>',
        '      <div class="text-xs font-bold tracking-wider uppercase text-orinOrange">Ministry of Commerce &amp; Industry • State of Qatar</div>',
        '      <div class="font-display font-bold text-lg text-orinNavy mt-0.5">Commercial Registration (C.R. 251318)</div>',
        '    </div>',
        '    <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Active</span>',
        '  </div>',
        '  <dl class="divide-y divide-orinBorder text-sm">',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Commercial Name</dt><dd class="font-bold text-orinNavy">Orin for Construction (أورين للإنشاءات)</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Legal Form</dt><dd class="font-semibold text-orinNavy">W.L.L.</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">C.R. Number</dt><dd class="font-mono font-bold text-orinOrange">251318</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Validity</dt><dd class="font-semibold text-orinNavy" dir="ltr">12/09/2026 — 12/09/2027</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Activity Code</dt><dd class="font-mono font-bold text-orinNavy">410012</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Activity</dt><dd class="font-semibold text-orinNavy text-end">Construction of all types of residential buildings</dd></div>',
        '  </dl>',
        '</div>'
      ].join('') : [
        '<div class="bg-white rounded-xl border border-orinBorder p-6 max-w-xl mx-auto shadow-sm">',
        '  <div class="flex items-center justify-between border-b border-orinBorder pb-4 mb-4">',
        '    <div>',
        '      <div class="text-xs font-bold tracking-wider uppercase text-orinOrange">Ministry of Interior • State of Qatar</div>',
        '      <div class="font-display font-bold text-lg text-orinNavy mt-0.5">Establishment Card (17-3241-09)</div>',
        '    </div>',
        '    <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Verified</span>',
        '  </div>',
        '  <dl class="divide-y divide-orinBorder text-sm">',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Establishment Name</dt><dd class="font-bold text-orinNavy">ORIN FOR CONSTRUCTION (أورين للإنشاءات)</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Establishment No.</dt><dd class="font-mono font-bold text-orinOrange" dir="ltr">17-3241-09</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Commercial License</dt><dd class="font-mono font-bold text-orinNavy">341079</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Validity</dt><dd class="font-semibold text-orinNavy" dir="ltr">12/09/2026 — 12/09/2027</dd></div>',
        '    <div class="py-2.5 flex justify-between gap-4"><dt class="text-orinSlate">Address</dt><dd class="font-semibold text-orinNavy text-end">Zone 24, Street 950, Building 58, Doha, Qatar</dd></div>',
        '  </dl>',
        '</div>'
      ].join('');
    };

    lbImg.src = src;

    const docMeta = isCr ? {
      kicker: currentLang === 'ar' ? 'وزارة التجارة والصناعة — دولة قطر' : 'MINISTRY OF COMMERCE & INDUSTRY — STATE OF QATAR',
      title: currentLang === 'ar' ? 'السجل التجاري — Commercial Registration (251318)' : 'Commercial Registration (C.R. No. 251318)',
      desc: currentLang === 'ar' ? 'أورين للإنشاءات ذ.م.م — سجل تجاري نشط وعضوية غرفة تجارة وصناعة قطر.' : 'Orin for Construction W.L.L. — Active Commercial Registration & Qatar Chamber Member.'
    } : {
      kicker: currentLang === 'ar' ? 'وزارة الداخلية — الإدارة العامة للجوازات' : 'MINISTRY OF INTERIOR — GENERAL DIRECTORATE OF PASSPORTS',
      title: currentLang === 'ar' ? 'قيد المنشأة — Establishment Card (17-3241-09)' : 'Establishment Card (No. 17-3241-09)',
      desc: currentLang === 'ar' ? 'بطاقة قيد المنشأة الرسمية الصادرة عن وزارة الداخلية في دولة قطر.' : 'Official Establishment Card issued by the Ministry of Interior, State of Qatar.'
    };

    document.getElementById('lbKicker').textContent = docMeta.kicker;
    document.getElementById('lbTitle').textContent = docMeta.title;
    document.getElementById('lbDesc').textContent = docMeta.desc;

    document.getElementById('lightboxModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightboxModal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function closeLightboxBackdrop(e) {
    if (e.target.id === 'lightboxModal') closeLightbox();
  }

  function requestSimilarProject() {
    closeLightbox();
    const select = document.getElementById('qService');
    if (selectedProjectService && select) {
      select.value = selectedProjectService;
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
    const nameInput = document.getElementById('qName');
    if (nameInput) nameInput.focus();
  }

  /**
   * Switches the interface between English (LTR) and Arabic (RTL).
   */
  function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    const html = document.documentElement;
    html.setAttribute('lang', currentLang);
    html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    document.getElementById('langLabel').textContent = currentLang === 'en' ? 'العربية' : 'English';
    document.getElementById('langLabelMobile').textContent = currentLang === 'en' ? 'عربي' : 'EN';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (i18n[currentLang][key]) {
        el.textContent = i18n[currentLang][key];
      }
    });

    renderGallery();
  }

  function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('hidden');
  }

  function closeMobileMenu() {
    document.getElementById('mobileMenu').classList.add('hidden');
  }

  /**
   * Copies the official company email to clipboard with a legacy fallback.
   */
  function copyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(config.companyEmail).then(function () {
          showToast(i18n[currentLang].toastCopied);
        }).catch(fallbackCopyEmail);
      } else {
        fallbackCopyEmail();
      }
    } catch (err) {
      fallbackCopyEmail();
    }
  }

  function fallbackCopyEmail() {
    try {
      const input = document.createElement('input');
      input.value = config.companyEmail;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      showToast(i18n[currentLang].toastCopied);
    } catch (err) {
      console.error('copyEmail error:', err);
    }
  }

  /**
   * Submits quote requests directly to companyEmail via FormSubmit.co (free AJAX relay).
   */
  async function handleFormSubmit(e) {
    e.preventDefault();

    const honey = document.getElementById('qHoney');
    if (honey && honey.value.trim() !== '') return;

    const name = document.getElementById('qName').value.trim();
    const phone = document.getElementById('qPhone').value.trim();
    const email = document.getElementById('qEmail').value.trim();
    const service = document.getElementById('qService').value;
    const details = document.getElementById('qDetails').value.trim();

    const submitBtn = document.getElementById('submitBtn');
    const submitSpinner = document.getElementById('submitSpinner');
    const submitBtnText = document.getElementById('submitBtnText');
    const successBox = document.getElementById('formSuccess');
    const successHeadingEl = document.getElementById('successHeadingEl');
    const successMsg = document.getElementById('successMsg');
    const waDirectSend = document.getElementById('waDirectSend');
    const mailtoFallbackLink = document.getElementById('mailtoFallbackLink');

    const rawSummary = [
      'Hello ORIN Construction,',
      '',
      'Name / Company: ' + name,
      'Phone / WhatsApp: ' + phone,
      'Email: ' + email,
      'Service Category: ' + service,
      'Project Details:',
      details
    ].join('\n');

    waDirectSend.href = 'https://wa.me/' + config.whatsappNumber + '?text=' + encodeURIComponent(rawSummary);
    mailtoFallbackLink.href = 'mailto:' + config.companyEmail +
      '?subject=' + encodeURIComponent('New Project Inquiry — ' + service + ' (' + name + ')') +
      '&body=' + encodeURIComponent(rawSummary);

    submitBtn.disabled = true;
    submitSpinner.classList.remove('hidden');
    submitBtnText.textContent = i18n[currentLang].btnSending;
    successBox.classList.add('hidden');
    mailtoFallbackLink.classList.add('hidden');

    try {
      if (window.location.protocol === 'file:') {
        throw new Error('LOCAL_FILE_PREVIEW');
      }

      const response = await fetch(config.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: 'ORIN Website Inquiry — ' + service + ' (' + name + ')',
          _template: 'table',
          _captcha: 'false',
          'Full Name / Company': name,
          'Phone / WhatsApp': phone,
          'Client Email': email,
          'Service Category': service,
          'Project Details': details
        })
      });

      const data = await response.json().catch(function () { return {}; });
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'SEND_FAILED');
      }

      successHeadingEl.textContent = i18n[currentLang].successHeading;
      successMsg.textContent = currentLang === 'en'
        ? 'Thank you, ' + name + '. Your inquiry for "' + service + '" has been delivered straight to ' + config.companyEmail + '. Our Doha team will respond shortly.'
        : 'شكراً لك يا ' + name + '. تم إرسال طلبك بخصوص "' + service + '" مباشرة إلى بريدنا (' + config.companyEmail + '). سيتواصل معك فريقنا في الدوحة قريباً.';

      successBox.classList.remove('hidden');
      document.getElementById('quoteForm').reset();
      showToast(i18n[currentLang].toastEmailSent);
    } catch (err) {
      console.warn('Direct email delivery fallback triggered:', err);
      successHeadingEl.textContent = i18n[currentLang].fallbackHeading;

      if (err && err.message === 'LOCAL_FILE_PREVIEW') {
        successMsg.textContent = currentLang === 'en'
          ? 'Automatic email delivery activates once the site is hosted online (Vercel). Meanwhile, you can send this inquiry via Email App or WhatsApp below.'
          : 'يتم إرسال الإيميل تلقائياً بمجرد رفع الموقع على Vercel. حالياً يمكنك إرسال الطلب عبر تطبيق البريد أو واتساب أدناه.';
      } else {
        successMsg.textContent = currentLang === 'en'
          ? 'Could not connect to the email relay right now. Please click "Open Email App" or "Send via WhatsApp" below so your inquiry reaches ' + config.companyEmail + ' immediately.'
          : 'تعذر الاتصال بخدمة البريد حالياً. يمكنك الضغط على "فتح تطبيق البريد الإلكتروني" أو "واتساب" أدناه لإرسال طلبك فوراً.';
      }

      mailtoFallbackLink.classList.remove('hidden');
      successBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitSpinner.classList.add('hidden');
      submitBtnText.textContent = i18n[currentLang].btnSubmit;
    }
  }

  /**
   * Animates .reveal elements smoothly as they enter the viewport.
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.08 });

    elements.forEach(function (el) { observer.observe(el); });
  }

  // Expose interactive handlers globally for inline HTML bindings
  window.setFilter = setFilter;
  window.jumpToService = jumpToService;
  window.openLightbox = openLightbox;
  window.openDocLightbox = openDocLightbox;
  window.closeLightbox = closeLightbox;
  window.closeLightboxBackdrop = closeLightboxBackdrop;
  window.requestSimilarProject = requestSimilarProject;
  window.toggleLanguage = toggleLanguage;
  window.toggleMobileMenu = toggleMobileMenu;
  window.closeMobileMenu = closeMobileMenu;
  window.copyEmail = copyEmail;
  window.handleFormSubmit = handleFormSubmit;

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  function initApp() {
    renderGallery();
    initScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
