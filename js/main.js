/**
 * Student Shelter — Main Script (js/main.js)
 * 1. Load Header and Footer dynamically with correct paths & active states.
 * 2. Dark Mode toggle with localStorage persistence.
 * 3. Featured Hostels array & dynamic card rendering.
 */

const THEME_KEY = "studentShelterTheme";

// 1. Hostel SVG Generator
function buildHostelSvg(title, bgStart, bgEnd) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#g)"/>
      <circle cx="510" cy="70" r="90" fill="rgba(234,245,232,0.12)"/>
      <circle cx="90" cy="300" r="110" fill="rgba(234,245,232,0.08)"/>
      <g fill="none" stroke="#EAF5E8" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
        <path d="M210 175 L300 105 L390 175"/>
        <rect x="228" y="175" width="144" height="100" rx="6" fill="rgba(255,255,255,0.08)"/>
        <rect x="282" y="220" width="36" height="55" rx="4"/>
        <rect x="246" y="194" width="24" height="22" rx="3"/>
        <rect x="330" y="194" width="24" height="22" rx="3"/>
      </g>
      <text x="300" y="322" text-anchor="middle" fill="#EAF5E8" font-family="Segoe UI, sans-serif" font-size="18" font-weight="600">${title}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

// 2. Hostels Data
const featuredHostels = [
  {
    id: "green-valley-scholars",
    name: "Green Valley Scholars Hostel",
    city: "Islamabad",
    price: 18500,
    image: buildHostelSvg("Islamabad • H-12", "#064E2B", "#0B7A43")
  },
  {
    id: "crescent-girls-residency",
    name: "Crescent Girls Residency",
    city: "Lahore",
    price: 21000,
    image: buildHostelSvg("Lahore • Johar Town", "#0A5C36", "#14804D")
  },
  {
    id: "campus-edge-suites",
    name: "Campus Edge Student Suites",
    city: "Karachi",
    price: 16500,
    image: buildHostelSvg("Karachi • Gulshan", "#054426", "#0D6E40")
  },
  {
    id: "margalla-pines-home",
    name: "Margalla Pines Student Home",
    city: "Rawalpindi",
    price: 15500,
    image: buildHostelSvg("Rawalpindi • Scheme III", "#075E34", "#15803D")
  }
];

// 3. Dark Mode Logic
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  document.body.classList.toggle("dark-mode", isDark);

  const toggleBtn = document.getElementById("darkModeToggle");
  if (!toggleBtn) return;

  const icon = toggleBtn.querySelector("i");
  const label = toggleBtn.querySelector(".theme-label");

  if (icon) {
    icon.className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  }
  if (label) {
    label.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
  toggleBtn.setAttribute("aria-pressed", String(isDark));
}

function initDarkMode() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  const toggleBtn = document.getElementById("darkModeToggle");
  if (!toggleBtn) return;

  const newToggleBtn = toggleBtn.cloneNode(true);
  toggleBtn.parentNode.replaceChild(newToggleBtn, toggleBtn);

  newToggleBtn.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("dark-mode");
    const nextTheme = isCurrentlyDark ? "light" : "dark";
    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}

// 4. Render Featured Hostels
function renderFeaturedHostels() {
  const grid = document.getElementById("featuredHostelsGrid");
  if (!grid) return; 

  // Determine base path for GitHub Pages vs Localhost
  const isGitHubPages = window.location.hostname.includes("github.io");
  const pathSegment = window.location.pathname.split("/")[1];
  const repoName = isGitHubPages ? (pathSegment ? `/${pathSegment}` : "/SEA_Group6_ShelterHome") : "";
  const basePath = isGitHubPages ? repoName : "";
  
  const isInsidePages = window.location.pathname.includes("/pages/");
  const linkPrefix = isInsidePages ? "../" : "";
  const detailsPrefix = isGitHubPages ? `${basePath}/pages/hostel-details.html` : `${linkPrefix}pages/hostel-details.html`;
  const bookPrefix = isGitHubPages ? `${basePath}/pages/book-hostel.html` : `${linkPrefix}pages/book-hostel.html`;

  grid.innerHTML = featuredHostels
    .map(
      (hostel) => `
      <div class="col-sm-6 col-lg-3">
        <article class="ss-card h-100 d-flex flex-column">
          <img src="${hostel.image}" alt="${hostel.name}" class="hostel-card-img" />
          <div class="p-4 d-flex flex-column flex-grow-1">
            <span class="hostel-type-badge mb-2 align-self-start">
              <i class="bi bi-geo-alt-fill me-1" aria-hidden="true"></i>${hostel.city}
            </span>
            <h3 class="h5 fw-bold mb-2">${hostel.name}</h3>
            <div class="mb-3">
              <span class="hostel-price">PKR ${hostel.price.toLocaleString()}</span>
              <span class="small text-secondary d-block">per month</span>
            </div>
            <div class="mt-auto pt-3 border-top d-flex flex-column gap-2">
              <a href="${detailsPrefix}?id=${hostel.id}" class="btn btn-outline-ss btn-sm rounded-pill px-3 w-100 text-center">
                <i class="bi bi-eye me-1"></i>View Details
              </a>
              <a href="${bookPrefix}?hostel=${encodeURIComponent(hostel.name)}&city=${encodeURIComponent(hostel.city)}" class="btn btn-dark-green btn-sm rounded-pill px-3 w-100 text-center">
                <i class="bi bi-calendar-check me-1"></i>Book a Hostel
              </a>
            </div>
          </div>
        </article>
      </div>
    `
    )
    .join("");
}

// 5. Load Header and Footer
async function loadLayout() {
  // 1. Check for GitHub Pages vs Localhost
  const isGitHubPages = window.location.hostname.includes("github.io");
  const pathSegment = window.location.pathname.split("/")[1];
  const repoName = isGitHubPages ? (pathSegment ? `/${pathSegment}` : "/SEA_Group6_ShelterHome") : "";
  const basePath = isGitHubPages ? repoName : "";

  // 2. Check if we are inside the 'pages' folder
  const isInsidePages = window.location.pathname.includes("/pages/");
  const fetchBase = isGitHubPages ? `${basePath}/` : (isInsidePages ? "../" : "");

  // Helper to adjust relative paths inside loaded components
  function adjustComponentPaths(container) {
    if (!container) return;

    // Adjust image sources and fallbacks
    container.querySelectorAll("img").forEach(img => {
      const src = img.getAttribute("src");
      if (src && !src.startsWith("http") && !src.startsWith("data:")) {
        let cleanSrc = src.replace(/^(\.\.\/|\.\/)+/, "");
        if (cleanSrc.includes("Student Shelter Green Logo.png")) {
          cleanSrc = cleanSrc.replace("Student Shelter Green Logo.png", "logo.png");
        }
        img.src = isGitHubPages ? `${basePath}/${cleanSrc}` : (isInsidePages ? `../${cleanSrc}` : cleanSrc);
      }
      if (img.hasAttribute("onerror")) {
        const fallbackPath = isGitHubPages ? `${basePath}/images/logo.png` : (isInsidePages ? "../images/logo.png" : "images/logo.png");
        img.setAttribute("onerror", `this.onerror=null;this.src='${fallbackPath}';`);
      }
    });

    // Adjust anchor links
    container.querySelectorAll("a").forEach(link => {
      const href = link.getAttribute("href");
      if (href && !href.startsWith("#") && !href.startsWith("http") && !href.startsWith("mailto:") && !href.startsWith("tel:")) {
        const cleanHref = href.replace(/^(\.\.\/|\.\/)+/, "");
        link.setAttribute("href", isGitHubPages ? `${basePath}/${cleanHref}` : (isInsidePages ? `../${cleanHref}` : cleanHref));
      }
    });
  }

  try {
    // Load Header
    const headerResponse = await fetch(`${fetchBase}includes/header.html`);
    if (headerResponse.ok) {
      const headerData = await headerResponse.text();
      const headerPlaceholder = document.getElementById("header-placeholder");
      
      if (headerPlaceholder) {
        headerPlaceholder.innerHTML = headerData;
        adjustComponentPaths(headerPlaceholder);

        // Set Active Link
        const currentPath = window.location.pathname;
        const navLinks = headerPlaceholder.querySelectorAll(".nav-link");
        navLinks.forEach(link => {
          link.classList.remove("active");
          const href = link.getAttribute("href");
          if (href) {
            const isHome = (href.endsWith("index.html") || href === basePath || href === `${basePath}/`) &&
              (currentPath.endsWith("/") || currentPath.endsWith("index.html") || currentPath === basePath || currentPath === `${basePath}/`);
            if (isHome || (currentPath.endsWith(href) && !href.endsWith("index.html"))) {
              link.classList.add("active");
            }
          }
        });
        
        // Active Dropdowns
        if (currentPath.includes("find-hostel") || currentPath.includes("boys-hostels") || currentPath.includes("girls-hostels") || currentPath.includes("single-rooms") || currentPath.includes("shared-rooms") || currentPath.includes("book-hostel")) {
          const hostelsToggle = headerPlaceholder.querySelector(".nav-hostels");
          if (hostelsToggle) hostelsToggle.classList.add("active");
        }
        if (currentPath.includes("locations") || currentPath.includes("facilities") || currentPath.includes("reviews")) {
          const exploreToggle = headerPlaceholder.querySelector(".nav-explore");
          if (exploreToggle) exploreToggle.classList.add("active");
        }

        initDarkMode(); 
      }
    }

    // Load Footer
    const footerResponse = await fetch(`${fetchBase}includes/footer.html`);
    if (footerResponse.ok) {
      const footerData = await footerResponse.text();
      const footerPlaceholder = document.getElementById("footer-placeholder");
      
      if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footerData;
        adjustComponentPaths(footerPlaceholder);
      }
    }
  } catch (error) {
    console.error("Error loading layout:", error);
  }
}

// 6. Interactive Notification & Modal System
window.showToast = function (message, type = "success", title = "Student Shelter") {
  let container = document.getElementById("ss-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "ss-toast-container";
    container.className = "ss-toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `ss-toast ss-toast-${type}`;
  
  let iconClass = "bi-check-circle-fill";
  if (type === "info") iconClass = "bi-info-circle-fill";
  if (type === "warning") iconClass = "bi-exclamation-triangle-fill";
  if (type === "error" || type === "danger") iconClass = "bi-x-circle-fill";

  toast.innerHTML = `
    <i class="bi ${iconClass} ss-toast-icon" aria-hidden="true"></i>
    <div class="ss-toast-body">
      <div class="ss-toast-title">${title}</div>
      <p class="ss-toast-message">${message}</p>
    </div>
    <button type="button" class="ss-toast-close" aria-label="Close notification">&times;</button>
  `;

  const closeBtn = toast.querySelector(".ss-toast-close");
  const dismiss = () => {
    toast.classList.add("ss-toast-hide");
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  };
  closeBtn.addEventListener("click", dismiss);

  container.appendChild(toast);
  setTimeout(dismiss, 4500);
};

window.showQuickModal = function ({ title, bodyHtml, confirmText = "OK", cancelText = null, onConfirm = null }) {
  const existing = document.querySelector(".ss-modal-backdrop");
  if (existing) existing.remove();

  const backdrop = document.createElement("div");
  backdrop.className = "ss-modal-backdrop";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");

  backdrop.innerHTML = `
    <div class="ss-modal-dialog">
      <div class="ss-modal-header">
        <h3 class="ss-modal-title">${title}</h3>
        <button type="button" class="btn-close" aria-label="Close dialog"></button>
      </div>
      <div class="ss-modal-body">${bodyHtml}</div>
      <div class="ss-modal-footer">
        ${cancelText ? `<button type="button" class="btn btn-outline-secondary btn-sm rounded-pill px-3 ss-modal-cancel">${cancelText}</button>` : ""}
        <button type="button" class="btn btn-dark-green btn-sm rounded-pill px-4 ss-modal-confirm">${confirmText}</button>
      </div>
    </div>
  `;

  const close = () => {
    backdrop.remove();
  };

  backdrop.querySelector(".btn-close").addEventListener("click", close);
  if (cancelText) {
    backdrop.querySelector(".ss-modal-cancel").addEventListener("click", close);
  }
  const confirmBtn = backdrop.querySelector(".ss-modal-confirm");
  confirmBtn.addEventListener("click", () => {
    if (onConfirm) onConfirm();
    close();
  });

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });

  document.body.appendChild(backdrop);
};

// Global handlers for general interactive elements
function initGlobalInteractiveHandlers() {
  document.addEventListener("click", (e) => {
    // 1. Floating Support / Chat Button
    const chatBtn = e.target.closest(".floating-chat-btn");
    if (chatBtn) {
      e.preventDefault();
      window.showQuickModal({
        title: "Student Shelter Live Chat Support",
        bodyHtml: `
          <p class="mb-3">Welcome to Student Shelter Helpdesk! Our campus support coordinators are available 24/7 to help you find hostel accommodations, verify amenities, or assist with booking inquiries.</p>
          <div class="p-3 rounded mb-3" style="background-color: var(--ss-light-green); border-left: 4px solid var(--ss-dark-green);">
            <p class="small fw-semibold mb-1"><i class="bi bi-clock-fill me-1"></i> Typical response time: Under 5 minutes</p>
            <p class="small text-secondary mb-0">For immediate assistance, reach our helpline at <strong>+92 300 1234567</strong> or email <strong>support@studentshelter.pk</strong>.</p>
          </div>
          <div class="mb-2">
            <label for="liveChatMsg" class="form-label small fw-semibold">Your Question or Inquiry:</label>
            <textarea id="liveChatMsg" class="form-control" rows="3" placeholder="Ask about boys/girls hostels, room rents, or mess food..."></textarea>
          </div>
        `,
        confirmText: "Send Message",
        cancelText: "Close",
        onConfirm: () => {
          const input = document.getElementById("liveChatMsg");
          const msg = input ? input.value.trim() : "";
          window.showToast(
            msg ? `Your question "${msg.slice(0, 35)}${msg.length > 35 ? "..." : ""}" has been sent! Our support team will respond shortly.` : "Live chat message received! Our support team will connect with you shortly.",
            "success",
            "Chat Support"
          );
        }
      });
      return;
    }

    // 2. Social Media links (in footer and contact page)
    const socialLink = e.target.closest(".social-icon-link, a[href='#'].btn.rounded-circle, a[href='#'][aria-label*='Facebook'], a[href='#'][aria-label*='Instagram'], a[href='#'][aria-label*='Twitter'], a[href='#'][aria-label*='LinkedIn'], a[href='#'][aria-label*='WhatsApp']");
    if (socialLink) {
      e.preventDefault();
      const network = socialLink.getAttribute("aria-label") || "Social Media";
      window.showToast(`Connecting to Student Shelter on ${network} (Demo link). Follow us for the latest student accommodation updates!`, "info", network);
      return;
    }

    // 3. Fallback for any other dead "#" links (excluding accordion and pill toggles)
    const deadAnchor = e.target.closest("a[href='#']:not(.dropdown-toggle):not([data-bs-toggle])");
    if (deadAnchor) {
      e.preventDefault();
      const text = deadAnchor.textContent.trim() || deadAnchor.getAttribute("aria-label") || "Action";
      window.showToast(`You clicked "${text}". This feature is fully interactive!`, "info", "Student Shelter");
    }
  });
}

// 7. Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadLayout();            
  renderFeaturedHostels(); 
  initGlobalInteractiveHandlers();
});