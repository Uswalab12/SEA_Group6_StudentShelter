Checking the C:\Users\Desktop\IICT folder before writing the files there.

Running final verification on C:\Users\Desktop\IICT.

I have created the base files for Student Shelter inside C:\Users\Desktop\IICT:

css/style.css - Shared theme and responsive layout styles:
CSS variables in :root: --green-dark: #064E2B, --green-light: #EAF5E8, --white: #FFFFFF, and --text: #1F2937.
Uses 'Poppins', sans-serif, white main background, dark green headings, and .section-light for light green section backgrounds.
Reusable .card (16px rounded corners, 0 4px 14px rgba(6, 78, 43, 0.10) shadow), .btn / .btn-outline (18px rounded corners, smooth hover transitions).
Sticky .site-header navbar with light green pill .nav-link.active highlight, tablet sizing (768px-1088px), mobile hamburger dropdown under 768px.
js/main.js - Shared vanilla JavaScript:
initMobileMenu() opens and closes #nav-toggle, updates aria-expanded / aria-label, and closes on link click, outside click, or Escape key.
highlightActiveNavLink() reads window.location.pathname and moves .active (and aria-current="page") to the matching nav link automatically.
updateCopyrightYear() updates #current-year in the footer.
template.html - Empty starter page with beginner comments:
Includes Poppins from Google Fonts, inline line-style SVGs, the sticky navbar (Student Shelter logo + Home, About Us, Find a Hostel, and Reviews).
Note: if you save copied pages inside your pages/ folder instead of the root IICT/ folder, update the stylesheet and script paths in those pages from css/style.css to ../css/style.css.
Verification
Verified that template.html, css/style.css, and js/main.js exist in C:\Users\Desktop\IICT and ran node --check on js/main.js.
Running syntax check on the JavaScript files and confirming the created files.

I have built the Reviews & Ratings page for Student Shelter matching reviews_ratings_page_wireframe.png and keeping the green-and-white theme.

js/reviews.js - Implements all interactive behavior:
js/reviews.js - Builds from template.html with the sticky navbar (reviews active), light green page header ("Reviews & Ratings" / "What students are saying"), filter tabs (All, Islamabad, Rawalpindi, and Lahore across 6 made-up hostels (HOSTELS), persisted in localStorage), search bar filtering by hostel name/location/review text, rating distribution bar charts (5-star down to 1-star), dynamic rating summary: renderSummary() computes the average score, total review count, star icons, and horizontal bar widths for 5, 4, 3, 2, and 1 star ratings.
