const app = document.getElementById("app");
let birthdayConfettiAnimation = null;
let confettiResizeTimer = null;

function renderHotel(hotel) {
  return `
    <div class="card hotel-card">
      <div class="hotel-image-wrap">
        ${
          hotel.image
            ? `<img src="${hotel.image}" alt="${hotel.hotel}" />`
            : `<div class="placeholder"></div>`
        }
        <div class="badge">${hotel.date}</div>
      </div>

      <div class="hotel-info">
        <div class="text-title">${hotel.hotel}</div>
        <div class="text-muted">${hotel.address}</div>
      </div>
    </div>
  `;
}

function renderEvent(event) {
  const isBirthday = event.title === "Отмечаем день рождения";

  const thumb = event.image
    ? `<img src="${event.image}" class="event-thumb" alt="${event.title}" />`
    : `<div class="event-thumb">${event.icon || ""}</div>`;

  const content = `
    <div class="event-card ${event.mapUrl ? "event-card--link" : ""} ${isBirthday ? "event-card--birthday" : ""}">
      <div class="event-main">
        ${thumb}
        <div class="event-text">${event.title}</div>
      </div>

      ${
        event.mapUrl
          ? `
        <div class="event-chevron">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" fill="none"/>
          </svg>
        </div>
      `
          : ""
      }
    </div>
  `;

  return event.mapUrl
    ? `<a href="${event.mapUrl}" target="_blank" rel="noopener noreferrer" class="event-card-link">${content}</a>`
    : content;
}

function renderDay(day, i) {
  return `
    <div class="day-row">
      <div class="stepper-item">
        <div class="step-dow">${getDow(i)}</div>
        <div class="step-circle">${getDayNum(day.day)}</div>
      </div>

      <div class="events">
        ${day.events.map(renderEvent).join("")}
      </div>
    </div>
  `;
}

function renderCity(block) {
  return `
    <div class="city-block">
      <div class="text-h2">${block.city}</div>

      ${block.hotels
        .map(
          (hotel) => `
        ${renderHotel(hotel)}
        ${hotel.days.map((day, i) => renderDay(day, i)).join("")}
      `
        )
        .join("")}
    </div>
  `;
}

function render() {
  if (!app) return;
  app.innerHTML = data.map(renderCity).join("");
}

function destroyBirthdayConfetti() {
  if (birthdayConfettiAnimation) {
    birthdayConfettiAnimation.destroy();
    birthdayConfettiAnimation = null;
  }

  const overlay = document.getElementById("global-confetti");
  if (overlay) {
    overlay.innerHTML = "";
  }
}

function initBirthdayConfetti() {
  const isMobile = window.innerWidth <= 768;
  const overlay = document.getElementById("global-confetti");
  const birthdayCard = document.querySelector(".event-card--birthday");

  destroyBirthdayConfetti();

  if (!isMobile || typeof lottie === "undefined" || !overlay || !birthdayCard) {
    return;
  }

  const rect = birthdayCard.getBoundingClientRect();
  const burst = document.createElement("div");
  burst.className = "global-confetti-burst";

  burst.style.left = `${rect.left + rect.width / 2}px`;
  burst.style.top = `${rect.top + rect.height / 2}px`;

  overlay.appendChild(burst);

  birthdayConfettiAnimation = lottie.loadAnimation({
    container: burst,
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "./assets/lottie/confetti.json",
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  });
}

function scheduleBirthdayConfettiInit() {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      initBirthdayConfetti();
    });
  });
}

function mountApp() {
  render();
  scheduleBirthdayConfettiInit();
}

mountApp();

window.addEventListener("load", () => {
  scheduleBirthdayConfettiInit();
});

window.addEventListener("resize", () => {
  clearTimeout(confettiResizeTimer);
  confettiResizeTimer = setTimeout(() => {
    initBirthdayConfetti();
  }, 150);
});

window.addEventListener("orientationchange", () => {
  setTimeout(() => {
    initBirthdayConfetti();
  }, 250);
});

window.addEventListener("pageshow", () => {
  setTimeout(() => {
    initBirthdayConfetti();
  }, 100);
});
