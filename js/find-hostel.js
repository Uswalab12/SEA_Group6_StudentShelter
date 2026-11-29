/**
 * Student Shelter — Find a Hostel Script (js/find-hostel.js)
 * Renders dynamic hostel listings and filters by name and city in real-time.
 */

function createHostelCardImage(cityLabel, startColor, endColor) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${startColor}"/>
          <stop offset="100%" stop-color="${endColor}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#bg)"/>
      <circle cx="515" cy="65" r="85" fill="rgba(234,245,232,0.12)"/>
      <circle cx="85" cy="295" r="105" fill="rgba(234,245,232,0.08)"/>
      <g fill="none" stroke="#EAF5E8" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
        <path d="M210 175 L300 105 L390 175"/>
        <rect x="228" y="175" width="144" height="100" rx="6" fill="rgba(255,255,255,0.08)"/>
        <rect x="282" y="220" width="36" height="55" rx="4"/>
        <rect x="246" y="194" width="24" height="22" rx="3"/>
        <rect x="330" y="194" width="24" height="22" rx="3"/>
      </g>
      <text x="300" y="322" text-anchor="middle" fill="#EAF5E8" font-family="Segoe UI, sans-serif" font-size="18" font-weight="600">${cityLabel}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

const hostels = [
  {
    id: "green-valley-scholars",
    name: "Green Valley Scholars Hostel",
    city: "Islamabad",
    price: 18500,
    type: "Boys Hostel",
    image: createHostelCardImage("Islamabad • H-12", "#064E2B", "#0B7A43")
  },
  {
    id: "capital-pearl-girls",
    name: "Capital Pearl Girls Hostel",
    city: "Islamabad",
    price: 20000,
    type: "Girls Hostel",
    image: createHostelCardImage("Islamabad • G-10", "#0A5C36", "#14804D")
  },
  {
    id: "crescent-girls-residency",
    name: "Crescent Girls Residency",
    city: "Lahore",
    price: 21000,
    type: "Girls Hostel",
    image: createHostelCardImage("Lahore • Johar Town", "#054426", "#0D6E40")
  },
  {
    id: "model-town-study",
    name: "Model Town Study Residency",
    city: "Lahore",
    price: 19500,
    type: "Boys Hostel",
    image: createHostelCardImage("Lahore • Model Town", "#075E34", "#15803D")
  },
  {
    id: "campus-edge-suites",
    name: "Campus Edge Student Suites",
    city: "Karachi",
    price: 16500,
    type: "Shared Room",
    image: createHostelCardImage("Karachi • Gulshan", "#064E2B", "#166534")
  },
  {
    id: "clifton-horizon-lodge",
    name: "Clifton Horizon Girls Lodge",
    city: "Karachi",
    price: 23500,
    type: "Single Room",
    image: createHostelCardImage("Karachi • Clifton", "#08532F", "#15803D")
  },
  {
    id: "margalla-pines-home",
    name: "Margalla Pines Student Home",
    city: "Rawalpindi",
    price: 15500,
    type: "Boys Hostel",
    image: createHostelCardImage("Rawalpindi • Scheme III", "#064E2B", "#0E7442")
  },
  {
    id: "khyber-scholars-residence",
    name: "Khyber Scholars Residence",
    city: "Peshawar",
    price: 14000,
    type: "Boys Hostel",
    image: createHostelCardImage("Peshawar • University Town", "#0A5C36", "#16A34A")
  }
];

const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const resultsGrid = document.getElementById("hostelsResultsGrid");
const resultsCount = document.getElementById("resultsCount");

let activeTypeFilter = "";

/**
 * Populate City dropdown options dynamically from the hostels array.
 */
function populateCities() {
  if (!cityFilter) return;

  const cities = [...new Set(hostels.map((h) => h.city))].sort();
  cities.forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    cityFilter.appendChild(option);
  });
}

/**
 * Read optional query params (?q=...&city=...&type=...) passed from index.html.
 */
function applyUrlFilters() {
  const params = new URLSearchParams(window.location.search);
  const queryParam = params.get("q");
  const cityParam = params.get("city");
  const typeParam = params.get("type");

  if (queryParam && searchInput) {
    searchInput.value = queryParam;
  }

  if (cityParam && cityFilter) {
    const match = Array.from(cityFilter.options).find(
      (opt) => opt.value.toLowerCase() === cityParam.toLowerCase()
    );
    if (match) {
      cityFilter.value = match.value;
    }
  }

  if (typeParam) {
    activeTypeFilter = typeParam.trim();
  }
}

/**
 * Filter hostels and render cards or the empty state message.
 */
function renderHostels() {
  if (!resultsGrid) return;

  const searchTerm = (searchInput?.value || "").trim().toLowerCase();
  const selectedCity = cityFilter?.value || "all";

  const filtered = hostels.filter((hostel) => {
    const matchesName =
      searchTerm === "" ||
      hostel.name.toLowerCase().includes(searchTerm) ||
      hostel.city.toLowerCase().includes(searchTerm) ||
      hostel.type.toLowerCase().includes(searchTerm);

    const matchesCity =
      selectedCity === "all" || hostel.city.toLowerCase() === selectedCity.toLowerCase();

    const matchesType =
      activeTypeFilter === "" || hostel.type.toLowerCase() === activeTypeFilter.toLowerCase();

    return matchesName && matchesCity && matchesType;
  });

  if (resultsCount) {
    resultsCount.textContent =
      filtered.length === 1 ? "Showing 1 hostel" : `Showing ${filtered.length} hostels`;
  }

  if (filtered.length === 0) {
    resultsGrid.innerHTML = `
      <div class="col-12">
        <div class="empty-state-card" role="status" aria-live="polite">
          <div class="empty-state-icon">
            <i class="bi bi-search" aria-hidden="true"></i>
          </div>
          <h3 class="h5 fw-bold mb-2">No hostels found matching your criteria.</h3>
          <p class="text-secondary small mb-3">
            Try searching a different hostel name or selecting another city.
          </p>
          <button type="button" id="resetSearchBtn" class="btn btn-dark-green rounded-pill px-4">
            Reset Filters
          </button>
        </div>
      </div>
    `;

    document.getElementById("resetSearchBtn")?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (cityFilter) cityFilter.value = "all";
      activeTypeFilter = "";
      renderHostels();
    });
    return;
  }

  resultsGrid.innerHTML = filtered
    .map(
      (hostel) => `
      <div class="col-md-6 col-lg-4">
        <article class="ss-card h-100 d-flex flex-column">
          <img
            src="${hostel.image}"
            alt="${hostel.name}"
            class="hostel-card-img"
          />
          <div class="p-4 d-flex flex-column flex-grow-1">
            <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
              <span class="hostel-type-badge">${hostel.type}</span>
              <span class="small text-secondary">
                <i class="bi bi-geo-alt-fill me-1" aria-hidden="true"></i>${hostel.city}
              </span>
            </div>
            <h2 class="h5 fw-bold mb-3">${hostel.name}</h2>
            <div class="mt-auto pt-3 border-top">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div>
                  <span class="hostel-price">PKR ${hostel.price.toLocaleString()}</span>
                  <span class="small text-secondary d-block">per month</span>
                </div>
                <span class="badge bg-light text-dark border"><i class="bi bi-shield-check text-success me-1"></i>Verified</span>
              </div>
              <div class="d-flex gap-2">
                <a href="hostel-details.html?id=${hostel.id || 'green-valley-scholars'}" class="btn btn-outline-ss btn-sm rounded-pill px-3 flex-fill text-center">
                  <i class="bi bi-eye me-1"></i>View Details
                </a>
                <button type="button" class="btn btn-dark-green btn-sm rounded-pill px-3 flex-fill text-center book-visit-btn" data-hostel="${hostel.name}" data-city="${hostel.city}" data-price="${hostel.price}">
                  <i class="bi bi-calendar-check me-1"></i>Book Visit
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  populateCities();
  applyUrlFilters();
  renderHostels();

  searchInput?.addEventListener("input", renderHostels);
  cityFilter?.addEventListener("change", () => {
    activeTypeFilter = "";
    renderHostels();
  });

  // Handle Book Visit click
  resultsGrid?.addEventListener("click", (e) => {
    const visitBtn = e.target.closest(".book-visit-btn");
    if (visitBtn) {
      const hostelName = visitBtn.dataset.hostel;
      const city = visitBtn.dataset.city;
      const price = visitBtn.dataset.price;
      if (typeof window.showQuickModal === "function") {
        window.showQuickModal({
          title: `Book a Campus Visit — ${hostelName}`,
          bodyHtml: `
            <p class="mb-3">Schedule a free in-person tour to inspect rooms, facilities, and study lounges at <strong>${hostelName}</strong> (${city}).</p>
            <div class="p-3 rounded mb-3" style="background-color: var(--ss-light-green); border-left: 4px solid var(--ss-dark-green);">
              <div class="d-flex justify-content-between mb-1">
                <span class="small fw-semibold">Monthly Rent:</span>
                <span class="small fw-bold text-dark-green">PKR ${Number(price).toLocaleString()}/month</span>
              </div>
              <div class="d-flex justify-content-between">
                <span class="small fw-semibold">Tour Timings:</span>
                <span class="small text-secondary">Monday – Saturday (10:00 AM – 6:00 PM)</span>
              </div>
            </div>
            <div class="row g-2 mb-2">
              <div class="col-6">
                <label for="visitStudentName" class="form-label small fw-semibold">Your Name:</label>
                <input type="text" id="visitStudentName" class="form-control form-control-sm" placeholder="e.g. Ali Raza" />
              </div>
              <div class="col-6">
                <label for="visitStudentPhone" class="form-label small fw-semibold">Contact Phone:</label>
                <input type="tel" id="visitStudentPhone" class="form-control form-control-sm" placeholder="03001234567" />
              </div>
            </div>
          `,
          confirmText: "Submit Visit Request",
          cancelText: "Cancel",
          onConfirm: () => {
            const nameInput = document.getElementById("visitStudentName");
            const name = nameInput ? nameInput.value.trim() : "";
            if (typeof window.showToast === "function") {
              window.showToast(
                name
                  ? `Thank you ${name}! Your visit request for ${hostelName} has been received. Our warden will contact you shortly.`
                  : `Your visit request for ${hostelName} has been received! Our warden will contact you shortly.`,
                "success",
                "Visit Scheduled"
              );
            }
          }
        });
      } else {
        alert(`Your visit request for ${hostelName} has been received!`);
      }
    }
  });
});
