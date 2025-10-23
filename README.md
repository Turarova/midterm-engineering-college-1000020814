# Engineering College — Static Brochure Site

A multi-page, responsive brochure website for **Engineering College** built with HTML5, CSS3, Bootstrap 5, and vanilla JS.

## Pages
- `index.html` — Home (hero, highlights, quick program filter)
- `about-programs.html` — Programs overview (cards)
- `admissions.html` — Admissions steps + tuition table
- `student-life.html` — Student Life & News (filterable)
- `contact.html` — Contact details + contact form
- `registration.html` — Advanced registration form
- `faq.html` — Frequently Asked Questions (accordion)

All pages share a fixed top navigation bar with active states.

## Features
- Mobile-first, responsive layouts; accessible landmarks and headings
- Consistent visual system (brand colors, type/spacing scale)
- **Forms**
  - Registration: required fields, policy agreement, password confirmation, inline validation, keyboard accessible, visible success state
  - Contact: required fields, simple anti-spam (quiz + honeypot), clear success/failure messages
- **Interactions (beyond forms)**
  - News grid filters (Student Life)
  - Theme (light/dark) toggle with `localStorage`
  - Back-to-top button with smooth scroll
- Progressive enhancement: content remains readable without JS

## Known Limitations
- Forms simulate submission on the client; no server integration
- Map uses an embedded OpenStreetMap view for demonstration


## Live
- Repository: [_add your public GitHub repo URL here_](https://github.com/Turarova/midterm-engineering-college-1000020814)

