const app = document.getElementById("app");

function render(){
  app.innerHTML = data.map((block)=>`
    <div class="city-block">
      <div class="text-h2">${block.city}</div>

      <div class="card hotel-card">
        <div class="hotel-image-wrap">
          ${block.image 
            ? `<img src="${block.image}" />` 
            : `<div class="placeholder"></div>`}
          <div class="badge">${block.date}</div>
        </div>

        <div class="hotel-info">
          <div class="text-title">${block.hotel}</div>
          <div class="text-muted">${block.address}</div>
        </div>
      </div>

      ${block.days.map((d,i)=>`
        <div class="day-row">
          <div class="stepper-item">
            <div class="step-dow">${getDow(i)}</div>
            <div class="step-circle">${getDayNum(d.day)}</div>
          </div>

          <div class="events">
            ${d.events.map(event=>{

              const thumb = event.image
                ? `<img src="${event.image}" class="event-thumb" />`
                : `<div class="event-thumb">${event.icon}</div>`;

              const content = `
                <div class="event-card ${event.mapUrl ? 'event-card--link' : ''}">
                  <div class="event-main">
                    ${thumb}
                    <div class="event-text">${event.title}</div>
                  </div>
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

            }).join("")}
          </div>
        </div>
      `).join("")}

    </div>
  `).join("");
}

render();
