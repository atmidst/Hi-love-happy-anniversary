// ---------- Background music (autoplay, no visible control) ----------
const bgMusic = document.getElementById("bgMusic");

function attemptAutoplay() {
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Autoplay blocked — start on the very first tap/click/keypress instead
      const startOnFirstInteraction = () => {
        bgMusic.play().catch(() => {});
        document.removeEventListener("pointerdown", startOnFirstInteraction);
        document.removeEventListener("keydown", startOnFirstInteraction);
      };
      document.addEventListener("pointerdown", startOnFirstInteraction, { once: true });
      document.addEventListener("keydown", startOnFirstInteraction, { once: true });
    });
  }
}
attemptAutoplay();
// ---------- 1. Live days/hours/minutes/seconds counter ----------
// EDIT THIS: set to the exact date (and time, if you know it) you got together
const startDate = new Date("2022-07-21T00:00:00");

const yearsEl = document.getElementById("count-years");
const daysEl = document.getElementById("count-days");
const hoursEl = document.getElementById("count-hours");
const minutesEl = document.getElementById("count-minutes");
const secondsEl = document.getElementById("count-seconds");

function updateCounter() {
  const now = new Date();

  // Full years elapsed, based on month/day (not just calendar year subtraction)
  let years = now.getFullYear() - startDate.getFullYear();
  const anniversaryThisYear = new Date(
    startDate.getFullYear() + years,
    startDate.getMonth(),
    startDate.getDate(),
    startDate.getHours(),
    startDate.getMinutes(),
    startDate.getSeconds()
  );
  if (anniversaryThisYear > now) {
    years -= 1;
  }

  // Most recent anniversary date (the "yrs" mark we're counting up from)
  const lastAnniversary = new Date(
    startDate.getFullYear() + years,
    startDate.getMonth(),
    startDate.getDate(),
    startDate.getHours(),
    startDate.getMinutes(),
    startDate.getSeconds()
  );

  const diffMs = now - lastAnniversary;

  const msPerSecond = 1000;
  const msPerMinute = msPerSecond * 60;
  const msPerHour = msPerMinute * 60;
  const msPerDay = msPerHour * 24;

  const days = Math.floor(diffMs / msPerDay);
  const hours = Math.floor((diffMs % msPerDay) / msPerHour);
  const minutes = Math.floor((diffMs % msPerHour) / msPerMinute);
  const seconds = Math.floor((diffMs % msPerMinute) / msPerSecond);

  yearsEl.textContent = years;
  daysEl.textContent = days.toLocaleString();
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

// ---------- 2. Reveal timeline stars as they scroll into view ----------
const starNodes = document.querySelectorAll(".star-node");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

starNodes.forEach((node) => observer.observe(node));

// ---------- 3. Envelope open interaction ----------
const envelope = document.getElementById("envelope");

envelope.setAttribute("tabindex", "0");
envelope.setAttribute("role", "button");
envelope.setAttribute("aria-label", "Open the letter");

function toggleEnvelope() {
  envelope.classList.toggle("open");
}

envelope.addEventListener("click", toggleEnvelope);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleEnvelope();
  }
});

// ---------- 4. Gallery lightbox ----------
// EDIT THIS: replace each "images" array with your real photos for that year.
// Each entry needs a src and a short caption.
const galleryData = {
  year1: {
    images: [
      { src: "y1-01.png", caption: "[caption for this photo]" },
      { src: "y1-02.png", caption: "[caption for this photo]" },
      { src: "y1-03.png", caption: "[caption for this photo]" },
      { src: "y1-04.png", caption: "[caption for this photo]" },
      { src: "y1-05.png", caption: "[caption for this photo]" },
      { src: "y1-06.png", caption: "[caption for this photo]" },
      { src: "y1-07.png", caption: "[caption for this photo]" },
      { src: "y1-08.png", caption: "[caption for this photo]" },
      { src: "y1-09.png", caption: "[caption for this photo]" },
      { src: "y1-10.png", caption: "[caption for this photo]" },
      { src: "y1-11.png", caption: "[caption for this photo]" },
      { src: "y1-12.png", caption: "[caption for this photo]" },
      { src: "y1-13.png", caption: "[caption for this photo]" },
      { src: "y1-14.png", caption: "[caption for this photo]" },
      { src: "y1-15.png", caption: "[caption for this photo]" },
      { src: "y1-16.png", caption: "[caption for this photo]" },
      { src: "y1-17.png", caption: "[caption for this photo]" },
      { src: "y1-18.png", caption: "[caption for this photo]" },
      { src: "y1-19.png", caption: "[caption for this photo]" },
      { src: "y1-20.png", caption: "[caption for this photo]" },
    ],
  },
  year2: {
    images: [
      { src: "y2-01.png", caption: "[caption for this photo]" },
      { src: "y2-02.png", caption: "[caption for this photo]" },
      { src: "y2-03.png", caption: "[caption for this photo]" },
      { src: "y2-04.png", caption: "[caption for this photo]" },
      { src: "y2-05.png", caption: "[caption for this photo]" },
      { src: "y2-06.png", caption: "[caption for this photo]" },
      { src: "y2-07.png", caption: "[caption for this photo]" },
      { src: "y2-08.png", caption: "[caption for this photo]" },
      { src: "y2-09.png", caption: "[caption for this photo]" },
      { src: "y2-10.png", caption: "[caption for this photo]" },
      { src: "y2-11.png", caption: "[caption for this photo]" },
      { src: "y2-12.png", caption: "[caption for this photo]" },
      { src: "y2-13.png", caption: "[caption for this photo]" },
      { src: "y2-14.png", caption: "[caption for this photo]" },
      { src: "y2-15.png", caption: "[caption for this photo]" },
    ],
  },
  year3: {
    images: [
      { src: "y3-01.png", caption: "wow chix" },
      { src: "y3-02.png", caption: "oinkkkk hehehehhe nice nice" },
      { src: "y3-03.png", caption: "HAHAHHAHAHAHA NIGGA SPOTTED" },
      { src: "y3-04.png", caption: "chicken + spag nga po" },
      { src: "y3-05.png", caption: "Bumisita la kadali ha mc arthur" },
      { src: "y3-06.png", caption: "Happy pasko hehehehhe" },
      { src: "y3-07.png", caption: "hinot naim new uyab??" },
      { src: "y3-08.png", caption: "Musicians ng open door" },
      { src: "y3-09.png", caption: "Ringkinding" },
      { src: "y3-10.png", caption: "Halimaw mag haliamw sa kodli" },
      { src: "y3-11.png", caption: "Nak, your mama and papa" },
      { src: "y3-12.png", caption: "Wow sino tong mga korean food?" },
      { src: "y3-13.png", caption: "Nga mga simod!!" },
      { src: "y3-14.png", caption: "Happy lang hehehhehe" },
      { src: "y3-15.png", caption: "kaninon nga mulayan? HAHAHHAA" },
    ],
  },
};

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");

let currentSet = [];
let currentIndex = 0;

function renderLightboxImage() {
  const item = currentSet[currentIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
}

function openLightbox(setId) {
  const set = galleryData[setId];
  if (!set) return;
  currentSet = set.images;
  currentIndex = 0;
  renderLightboxImage();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

function showNext() {
  currentIndex = (currentIndex + 1) % currentSet.length;
  renderLightboxImage();
}

function showPrev() {
  currentIndex = (currentIndex - 1 + currentSet.length) % currentSet.length;
  renderLightboxImage();
}

document.querySelectorAll(".gallery-cover").forEach((cover) => {
  cover.addEventListener("click", () => openLightbox(cover.dataset.gallery));
  cover.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(cover.dataset.gallery);
    }
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);
lightboxNext.addEventListener("click", showNext);
lightboxPrev.addEventListener("click", showPrev);

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNext();
  if (e.key === "ArrowLeft") showPrev();
});
