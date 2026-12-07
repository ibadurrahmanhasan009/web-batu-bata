// ================= HERO INTERACTIVE SLIDER =================
const heroSlider = document.getElementById("heroSlider");
const heroSlides = document.getElementById("heroSlides");
const slideItems = heroSlides
  ? Array.from(heroSlides.querySelectorAll(".hero-slide"))
  : [];
const prevHeroBtn = document.getElementById("prevHeroSlide");
const nextHeroBtn = document.getElementById("nextHeroSlide");
const heroDotsContainer = document.getElementById("heroDots");
const heroDots = heroDotsContainer
  ? Array.from(heroDotsContainer.querySelectorAll(".hero-dot"))
  : [];

let currentHeroIndex = 0;
let heroAutoTimer = null;
let dragStartX = 0;
let activePointerId = null;
let isDragging = false;

function updateHeroSlide(index) {
  if (!heroSlides || slideItems.length === 0) return;

  const total = slideItems.length;
  currentHeroIndex = ((index % total) + total) % total;

  heroSlides.style.transition =
    "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
  heroSlides.style.transform = `translate3d(-${currentHeroIndex * 100}%, 0, 0)`;

  slideItems.forEach((slide, i) => {
    slide.classList.toggle("is-active", i === currentHeroIndex);
  });

  heroDots.forEach((dot, i) => {
    dot.classList.toggle("is-active", i === currentHeroIndex);
  });
}

function startHeroAutoSlide() {
  stopHeroAutoSlide();
  if (slideItems.length <= 1 || document.hidden) return;
  heroAutoTimer = setInterval(() => {
    updateHeroSlide(currentHeroIndex + 1);
  }, 5500);
}

function stopHeroAutoSlide() {
  if (heroAutoTimer) {
    clearInterval(heroAutoTimer);
    heroAutoTimer = null;
  }
}

if (prevHeroBtn) {
  prevHeroBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    updateHeroSlide(currentHeroIndex - 1);
    startHeroAutoSlide();
  });
}

if (nextHeroBtn) {
  nextHeroBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    updateHeroSlide(currentHeroIndex + 1);
    startHeroAutoSlide();
  });
}

heroDots.forEach((dot) => {
  dot.addEventListener("click", (e) => {
    e.stopPropagation();
    const targetIdx = Number(dot.dataset.index);
    if (!Number.isNaN(targetIdx)) {
      updateHeroSlide(targetIdx);
      startHeroAutoSlide();
    }
  });
});

function finishDrag(clientX) {
  if (!isDragging) return;
  isDragging = false;
  activePointerId = null;

  const diffX = clientX - dragStartX;
  if (diffX < -60) {
    updateHeroSlide(currentHeroIndex + 1);
  } else if (diffX > 60) {
    updateHeroSlide(currentHeroIndex - 1);
  } else {
    updateHeroSlide(currentHeroIndex);
  }
  startHeroAutoSlide();
}

if (heroSlider && heroSlides) {
  heroSlider.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".hero-controls")) return;
    isDragging = true;
    activePointerId = e.pointerId;
    dragStartX = e.clientX;
    stopHeroAutoSlide();
    heroSlides.style.transition = "none";
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    const diffX = e.clientX - dragStartX;
    const basePercent = -currentHeroIndex * 100;
    const dragPercent = (diffX / heroSlider.clientWidth) * 100;
    heroSlides.style.transform = `translate3d(${basePercent + dragPercent}%, 0, 0)`;
  });

  window.addEventListener("pointerup", (e) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    finishDrag(e.clientX);
  });

  window.addEventListener("pointercancel", (e) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    isDragging = false;
    activePointerId = null;
    updateHeroSlide(currentHeroIndex);
    startHeroAutoSlide();
  });

  heroSlider.addEventListener("mouseenter", stopHeroAutoSlide);
  heroSlider.addEventListener("mouseleave", () => {
    if (!isDragging) startHeroAutoSlide();
  });
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopHeroAutoSlide();
  } else {
    startHeroAutoSlide();
  }
});

updateHeroSlide(0);
startHeroAutoSlide();
/* ================= TESTIMONI SLIDER ================= */
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("testimonialSlider");
  const track = document.getElementById("testimonialTrack");
  const prevBtn = document.getElementById("testimonialPrev");
  const nextBtn = document.getElementById("testimonialNext");
  const dots = document.querySelectorAll("#testimonialDots .testimonial-dot");

  if (!slider || !track || !prevBtn || !nextBtn) return;

  const slides = track.querySelectorAll(".testimonial-slide");
  const totalSlides = slides.length;
  let currentIndex = 0;

  function updateTestimonialSlider(index) {
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;
    currentIndex = index;

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  prevBtn.addEventListener("click", () => {
    updateTestimonialSlider(currentIndex - 1);
  });

  nextBtn.addEventListener("click", () => {
    updateTestimonialSlider(currentIndex + 1);
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.dataset.index);
      updateTestimonialSlider(targetIndex);
    });
  });

  // Dukungan swipe sentuh di HP / tablet
  let touchStartX = 0;
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true },
  );

  slider.addEventListener("touchend", (e) => {
    const diffX = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 45) {
      if (diffX > 0 && currentIndex < totalSlides - 1) {
        updateTestimonialSlider(currentIndex + 1);
      } else if (diffX < 0 && currentIndex > 0) {
        updateTestimonialSlider(currentIndex - 1);
      }
    }
  });

  updateTestimonialSlider(0);
});
/* ================= MODAL BACA ARTIKEL ================= */
document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openArticleBtn");
  const modal = document.getElementById("articleReaderModal");
  const closeBtn = document.getElementById("closeArticleBtn");
  const closeFooterBtn = document.getElementById("closeArticleFooterBtn");
  const backdrop = document.getElementById("closeArticleBackdrop");
  const dialog = modal ? modal.querySelector(".article-modal-dialog") : null;

  if (!openBtn || !modal) return;

  function openArticleModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (dialog) dialog.scrollTop = 0;
    if (closeBtn) closeBtn.focus();
  }

  function closeArticleModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    openBtn.focus();
  }

  openBtn.addEventListener("click", openArticleModal);
  if (closeBtn) closeBtn.addEventListener("click", closeArticleModal);
  if (closeFooterBtn)
    closeFooterBtn.addEventListener("click", closeArticleModal);
  if (backdrop) backdrop.addEventListener("click", closeArticleModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeArticleModal();
    }
  });
});

/* ================= BATU BATA INTERAKTIF (PUTAR / GERAK / BALIK) ================= */
document.addEventListener("DOMContentLoaded", () => {
  const stage = document.getElementById("brickInteractiveStage");
  const rotator = document.getElementById("brickRotator");
  const flipBtn = document.getElementById("brickFlipBtn");
  const resetBtn = document.getElementById("brickResetBtn");

  if (!stage || !rotator) return;

  let rotX = 0;
  let rotY = 0;
  let rotZ = 0;
  let isDragging = false;
  let hasDragged = false;
  let startX = 0;
  let startY = 0;
  let autoSpinId = null;
  let isAutoSpinning = true;
  let lastInteractionTime = Date.now();

  function renderBrick(smooth = false) {
    rotator.classList.toggle("is-animating", smooth);
    rotator.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`;
  }

  function startPointerDrag(clientX, clientY) {
    isDragging = true;
    hasDragged = false;
    isAutoSpinning = false;
    lastInteractionTime = Date.now();
    startX = clientX;
    startY = clientY;
  }

  function movePointerDrag(clientX, clientY) {
    if (!isDragging) return;
    const dx = clientX - startX;
    const dy = clientY - startY;

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      hasDragged = true;
    }

    rotY += dx * 0.55;
    rotX -= dy * 0.45;
    rotX = Math.max(-55, Math.min(55, rotX));

    startX = clientX;
    startY = clientY;
    renderBrick(false);
  }

  function endPointerDrag() {
    if (!isDragging) return;
    isDragging = false;
    lastInteractionTime = Date.now();
  }

  // Mouse events
  stage.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    startPointerDrag(e.clientX, e.clientY);
  });

  window.addEventListener("mousemove", (e) => {
    movePointerDrag(e.clientX, e.clientY);
  });

  window.addEventListener("mouseup", endPointerDrag);

  // Touch events (HP / tablet)
  stage.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      startPointerDrag(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true },
  );

  stage.addEventListener(
    "touchmove",
    (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      movePointerDrag(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true },
  );

  stage.addEventListener("touchend", endPointerDrag);

  // Klik batu bata untuk memutar ke sisi berikutnya
  stage.addEventListener("click", () => {
    if (hasDragged) return;
    isAutoSpinning = false;
    lastInteractionTime = Date.now();
    rotY += 180;
    renderBrick(true);
  });

  // Tombol putar / balik sisi
  if (flipBtn) {
    flipBtn.addEventListener("click", () => {
      isAutoSpinning = false;
      lastInteractionTime = Date.now();
      rotY += 180;
      renderBrick(true);
    });
  }

  // Tombol reset posisi awal
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      rotX = 0;
      rotY = 0;
      rotZ = 0;
      isAutoSpinning = true;
      renderBrick(true);
    });
  }

  // Animasi ayunan memutar halus saat tidak disentuh, lalu lanjut otomatis setelah 4 detik idle
  function animateIdle() {
    const now = Date.now();
    if (!isDragging && !isAutoSpinning && now - lastInteractionTime > 4000) {
      isAutoSpinning = true;
    }

    if (!isDragging && isAutoSpinning) {
      const t = now * 0.0016;
      rotY = Math.sin(t) * 24;
      rotX = Math.cos(t * 0.8) * 8;
      renderBrick(false);
    }

    autoSpinId = requestAnimationFrame(animateIdle);
  }

  renderBrick(false);
  autoSpinId = requestAnimationFrame(animateIdle);
});
/* ================= GRAFIK PENJUALAN PER TAHUN (2025 & 2026, JANUARI - DESEMBER) ================= */
document.addEventListener("DOMContentLoaded", () => {
  const barsRow = document.getElementById("chartBarsRow");
  const yearBadge = document.getElementById("chartYearBadge");
  const yearCounterText = document.getElementById("yearCounterText");
  const yearPrevBtn = document.getElementById("yearPrevBtn");
  const yearNextBtn = document.getElementById("yearNextBtn");

  const monthStartBtn = document.getElementById("monthStartBtn");
  const monthPrevBtn = document.getElementById("monthPrevBtn");
  const monthNextBtn = document.getElementById("monthNextBtn");
  const monthEndBtn = document.getElementById("monthEndBtn");
  const rangeLabel = document.getElementById("chartRangeLabel");
  const scrollStage = document.getElementById("chartScrollStage");

  if (!barsRow || !yearPrevBtn || !yearNextBtn) return;

  // 2 lembar tahun (2025 dan 2026), masing-masing lengkap Januari - Desember.
  // Pada 2026, Desember bernilai null karena masih bulan November.
  const yearlySalesSheets = [
    {
      year: 2025,
      months: [
        { month: "Januari", sold: "14.200", height: 74 },
        { month: "Februari", sold: "16.800", height: 88 },
        { month: "Maret", sold: "15.500", height: 82 },
        { month: "April", sold: "21.000", height: 112 },
        { month: "Mei", sold: "24.600", height: 132 },
        { month: "Juni", sold: "27.400", height: 146 },
        { month: "Juli", sold: "17.100", height: 154 },
        { month: "Agustus", sold: "18.500", height: 186 },
        { month: "September", sold: "19.800", height: 104 },
        { month: "Oktober", sold: "10.200", height: 162 },
        { month: "November", sold: "22.700", height: 178 },
        { month: "Desember", sold: "21.000", height: 194 },
      ],
    },
    {
      year: 2026,
      months: [
        { month: "Januari", sold: "22.400", height: 102 },
        { month: "Februari", sold: "25.900", height: 116 },
        { month: "Maret", sold: "23.100", height: 105 },
        { month: "April", sold: "23.500", height: 136 },
        { month: "Mei", sold: "20.500", height: 118 },
        { month: "Juni", sold: "9.000", height: 145 },
        { month: "Juli", sold: "18.200", height: 122 },
        { month: "Agustus", sold: "10.900", height: 100 },
        { month: "September", sold: "22.100", height: 120 },
        { month: "Oktober", sold: "11.800", height: 124 },
        { month: "November", sold: "19.500", height: 176 },
        { month: "Desember", sold: null, height: 0 },
      ],
    },
  ];

  const visibleMonthsCount = 6;
  const maxMonthStartIndex = 12 - visibleMonthsCount; // 0 (Jan) s/d 6 (Jul - Des)

  let currentYearIndex = yearlySalesSheets.length - 1; // Mulai dari lembar 2026 (bisa digeser ke 2025)
  let monthStartIndex = maxMonthStartIndex; // 6 bulan tampil sekaligus, bisa digeser dari Januari s/d Desember

  function renderYearlyChart() {
    const activeSheet = yearlySalesSheets[currentYearIndex];
    const sliceData = activeSheet.months.slice(
      monthStartIndex,
      monthStartIndex + visibleMonthsCount,
    );

    barsRow.innerHTML = "";

    sliceData.forEach((item) => {
      const col = document.createElement("div");
      col.className = "chart-bar-col";

      const barBox = document.createElement("div");
      barBox.className = "chart-bar-box";

      if (item.sold === null || item.sold === undefined || item.sold === "") {
        barBox.classList.add("is-empty");
        barBox.style.setProperty("--bar-height", "0px");
        barBox.title = `${item.month} ${activeSheet.year}: Belum berjalan`;
      } else {
        barBox.style.setProperty("--bar-height", `${item.height}px`);
        barBox.title = `${item.month} ${activeSheet.year}: ${item.sold} bata terjual`;

        const valText = document.createElement("span");
        valText.className = "chart-bar-value";
        valText.textContent = item.sold;
        barBox.appendChild(valText);
      }

      const monthText = document.createElement("span");
      monthText.className = "chart-month-label";
      monthText.textContent = item.month;

      col.appendChild(barBox);
      col.appendChild(monthText);
      barsRow.appendChild(col);
    });

    if (yearBadge) {
      yearBadge.textContent = `Tahun ${activeSheet.year}`;
    }

    if (yearCounterText) {
      yearCounterText.textContent = `Lembar ${currentYearIndex + 1} / ${yearlySalesSheets.length}`;
    }

    const firstMonth = sliceData[0]?.month || "";
    const lastMonth = sliceData[sliceData.length - 1]?.month || "";
    if (rangeLabel) {
      rangeLabel.textContent = `${firstMonth} – ${lastMonth} ${activeSheet.year}`;
    }

    yearPrevBtn.disabled = currentYearIndex <= 0;
    yearNextBtn.disabled = currentYearIndex >= yearlySalesSheets.length - 1;

    if (monthStartBtn) monthStartBtn.disabled = monthStartIndex <= 0;
    if (monthPrevBtn) monthPrevBtn.disabled = monthStartIndex <= 0;
    if (monthNextBtn)
      monthNextBtn.disabled = monthStartIndex >= maxMonthStartIndex;
    if (monthEndBtn)
      monthEndBtn.disabled = monthStartIndex >= maxMonthStartIndex;
  }

  yearPrevBtn.addEventListener("click", () => {
    if (currentYearIndex > 0) {
      currentYearIndex -= 1;
      renderYearlyChart();
    }
  });

  yearNextBtn.addEventListener("click", () => {
    if (currentYearIndex < yearlySalesSheets.length - 1) {
      currentYearIndex += 1;
      renderYearlyChart();
    }
  });

  if (monthStartBtn) {
    monthStartBtn.addEventListener("click", () => {
      monthStartIndex = 0; // Januari - Juni
      renderYearlyChart();
    });
  }

  if (monthPrevBtn) {
    monthPrevBtn.addEventListener("click", () => {
      if (monthStartIndex > 0) {
        monthStartIndex -= 1;
        renderYearlyChart();
      }
    });
  }

  if (monthNextBtn) {
    monthNextBtn.addEventListener("click", () => {
      if (monthStartIndex < maxMonthStartIndex) {
        monthStartIndex += 1;
        renderYearlyChart();
      }
    });
  }

  if (monthEndBtn) {
    monthEndBtn.addEventListener("click", () => {
      monthStartIndex = maxMonthStartIndex; // Juli - Desember
      renderYearlyChart();
    });
  }

  // Geser / drag horizontal di dalam area grafik
  if (scrollStage) {
    let isDraggingChart = false;
    let dragStartX = 0;
    let dragStartScrollLeft = 0;

    scrollStage.addEventListener("mousedown", (e) => {
      isDraggingChart = true;
      dragStartX = e.pageX - scrollStage.offsetLeft;
      dragStartScrollLeft = scrollStage.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
      isDraggingChart = false;
    });

    scrollStage.addEventListener("mousemove", (e) => {
      if (!isDraggingChart) return;
      e.preventDefault();
      const x = e.pageX - scrollStage.offsetLeft;
      const walk = (x - dragStartX) * 1.4;
      scrollStage.scrollLeft = dragStartScrollLeft - walk;
    });
  }

  renderYearlyChart();
});

/* ================= FORM KONTAK CEPAT ================= */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactQuickForm");
  const nameInput = document.getElementById("contactName");
  const phoneInput = document.getElementById("contactPhone");
  const messageInput = document.getElementById("contactMessage");
  const statusEl = document.getElementById("contactFormStatus");

  if (!form || !nameInput || !phoneInput || !messageInput) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameVal = nameInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const msgVal = messageInput.value.trim();

    if (!nameVal || !phoneVal || !msgVal) {
      if (statusEl) {
        statusEl.textContent =
          "Silakan lengkapi Nama, Nomor WhatsApp, dan Pesan terlebih dahulu.";
      }
      return;
    }

    const waText = encodeURIComponent(
      `Halo Batu Mbay Jaya,\nNama: ${nameVal}\nNo. WhatsApp: ${phoneVal}\nPesan: ${msgVal}`,
    );
    const waUrl = `https://wa.me/6285137368596?text=${waText}`;

    if (statusEl) {
      statusEl.textContent = "Membuka WhatsApp dengan detail pesan Anda...";
    }

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
});
/* ================= GALERI SLIDER ================= */
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("galleryCarousel");
  const track = document.getElementById("galleryTrack");
  const prevBtn = document.getElementById("galleryPrevBtn");
  const nextBtn = document.getElementById("galleryNextBtn");
  const dots = document.querySelectorAll("#galleryDots .gallery-dot");

  if (!carousel || !track || !prevBtn || !nextBtn) return;

  const slides = track.querySelectorAll(".gallery-slide");
  const totalSlides = slides.length;
  let currentIndex = 0;

  function updateGallerySlider(index) {
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;
    currentIndex = index;

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  prevBtn.addEventListener("click", () => {
    updateGallerySlider(currentIndex - 1);
  });

  nextBtn.addEventListener("click", () => {
    updateGallerySlider(currentIndex + 1);
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.dataset.index);
      updateGallerySlider(targetIndex);
    });
  });

  // Dukungan swipe sentuh di HP / tablet
  let touchStartX = 0;
  carousel.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true },
  );

  carousel.addEventListener("touchend", (e) => {
    const diffX = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0 && currentIndex < totalSlides - 1) {
        updateGallerySlider(currentIndex + 1);
      } else if (diffX < 0 && currentIndex > 0) {
        updateGallerySlider(currentIndex - 1);
      }
    }
  });

  updateGallerySlider(0);
});
/* ================= FAQ ACCORDION ================= */
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll("#faqAccordionList .faq-item");
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const sign = item.querySelector(".faq-sign");
    if (!trigger) return;

    function syncSign() {
      const expanded = item.classList.contains("is-open");
      trigger.setAttribute("aria-expanded", String(expanded));
      if (sign) {
        sign.textContent = expanded ? "-" : "+";
      }
    }

    syncSign();

    trigger.addEventListener("click", () => {
      item.classList.toggle("is-open");
      syncSign();
    });
  });
});
/* ================= NAVBAR ACTIVE LINK & MOBILE TOGGLE ================= */
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("topNavbar");
  const navToggle = document.getElementById("navToggle");
  const navWrapper = document.getElementById("navWrapper");
  const navLinks = Array.from(
    document.querySelectorAll(".nav-menu a, .nav-location"),
  );

  if (!navLinks.length) return;

  let manualLockTimer = null;
  let isManualSelecting = false;

  function setActiveLink(selectedLink) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link === selectedLink);
    });
  }

  function resolveTargetElement(link) {
    const rawTargets = (link.dataset.navTarget || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const hrefId = (link.getAttribute("href") || "").replace(/^#/, "").trim();
    const candidates = [...rawTargets, hrefId].filter(Boolean);

    for (const id of candidates) {
      const el = document.getElementById(id);
      if (el) return el;
    }
    return null;
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetEl = resolveTargetElement(link);
      setActiveLink(link);

      if (targetEl) {
        e.preventDefault();
        isManualSelecting = true;
        clearTimeout(manualLockTimer);

        const navHeight = navbar ? navbar.offsetHeight : 76;
        const targetY =
          targetEl.getBoundingClientRect().top + window.scrollY - navHeight + 2;

        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: "smooth",
        });

        manualLockTimer = setTimeout(() => {
          isManualSelecting = false;
        }, 800);
      }

      if (navWrapper && navWrapper.classList.contains("is-open")) {
        navWrapper.classList.remove("is-open");
        if (navToggle) navToggle.setAttribute("aria-expanded", "false");
        if (navToggle) navToggle.classList.remove("is-open");
      }
    });
  });

  if (navToggle && navWrapper) {
    navToggle.addEventListener("click", () => {
      const willOpen = !navWrapper.classList.contains("is-open");
      navWrapper.classList.toggle("is-open", willOpen);
      navToggle.classList.toggle("is-open", willOpen);
      navToggle.setAttribute("aria-expanded", String(willOpen));
    });
  }

  function syncActiveByScroll() {
    if (isManualSelecting) return;

    const navHeight = navbar ? navbar.offsetHeight : 76;
    const scrollPos = window.scrollY + navHeight + 120;
    let currentActiveLink = navLinks[0];

    navLinks.forEach((link) => {
      const targetEl = resolveTargetElement(link);
      if (!targetEl) return;

      const top = targetEl.offsetTop;
      if (scrollPos >= top) {
        currentActiveLink = link;
      }
    });

    if (currentActiveLink) {
      setActiveLink(currentActiveLink);
    }
  }

  window.addEventListener("scroll", syncActiveByScroll, { passive: true });
  syncActiveByScroll();
});
