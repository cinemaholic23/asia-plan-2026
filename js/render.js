const app = document.getElementById("app");

function renderHotel(hotel) {
  return `
    <div class="card hotel-card">
      <div class="hotel-image-wrap">
        ${hotel.image
          ? `<img src="${hotel.image}" />`
          : `<div class="placeholder"></div>`}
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
    ? `<img src="${event.image}" class="event-thumb" />`
    : `<div class="event-thumb">${event.icon}</div>`;

  const content = `
    <div class="event-card ${event.mapUrl ? "event-card--link" : ""} ${isBirthday ? "event-card--birthday" : ""}">
      <div class="event-main">
        ${thumb}
        <div class="event-text">${event.title}</div>
      </div>

      ${isBirthday ? `<div class="birthday-confetti" data-confetti></div>` : ""}

      ${event.mapUrl ? `
        <div class="event-chevron">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" fill="none"/>
          </svg>
        </div>
      ` : ""}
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

      ${block.hotels.map(hotel => `
        ${renderHotel(hotel)}
        ${hotel.days.map((day, i) => renderDay(day, i)).join("")}
      `).join("")}
    </div>
  `;
}

function render() {
  app.innerHTML = data.map(renderCity).join("");
}

function initBirthdayConfetti() {
  const isMobile = window.innerWidth <= 768;
  if (!isMobile || typeof lottie === "undefined") return;

  const overlay = document.getElementById("global-confetti");
  const birthdayCard = document.querySelector(".event-card--birthday");

  if (!overlay || !birthdayCard) return;

  const rect = birthdayCard.getBoundingClientRect();

  const burst = document.createElement("div");
  burst.className = "global-confetti-burst";

  burst.style.left = `${rect.left + rect.width / 2}px`;
  burst.style.top = `${rect.top + rect.height / 2}px`;

  overlay.innerHTML = "";
  overlay.appendChild(burst);

  lottie.loadAnimation({
    container: burst,
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "./assets/lottie/confetti.json",
    rendererSettings: {
      preserveAspectRatio: "xMidYMid meet"
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  render();
  initBirthdayConfetti();
});
