const iconPaths = {
  dumbbell:
    '<path d="M6.5 6.5 17.5 17.5"/><path d="m21 21-3.5-3.5"/><path d="m3 3 3.5 3.5"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
  zap: '<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 8-10 16-10 0 8-4 16-10 16"/><path d="M4 13c5 0 8 2 10 7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  heart: '<path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 0 1 12 6a5 5 0 0 1 7.5 6.6z"/>',
  spark:
    '<path d="M12 2l1.7 5.2L19 9l-5.3 1.8L12 16l-1.7-5.2L5 9l5.3-1.8L12 2z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z"/><path d="M5 15l.7 1.8L8 17.5l-2.3.7L5 20l-.7-1.8L2 17.5l2.3-.7L5 15z"/>',
  quote: '<path d="M3 21c3 0 6-2 6-6V7H3v8h3c0 2-1 3-3 3v3z"/><path d="M15 21c3 0 6-2 6-6V7h-6v8h3c0 2-1 3-3 3v3z"/>',
  flame: '<path d="M8.5 14.5A4.5 4.5 0 0 0 13 19a5 5 0 0 0 5-5c0-3-2-5-5-8-.2 2.8-1.8 4.2-3.5 5.5A4.2 4.2 0 0 0 8.5 14.5z"/><path d="M12 19a3 3 0 0 1-3-3c0-1.7 1.2-2.7 2.3-3.5.5 1.5 1.5 2.3 2.7 3.4A3 3 0 0 1 12 19z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/>',
  lotus: '<path d="M12 20s-6-3.5-6-8a6 6 0 0 1 6 4 6 6 0 0 1 6-4c0 4.5-6 8-6 8z"/><path d="M12 16s-3-3-3-7a5 5 0 0 1 3 3 5 5 0 0 1 3-3c0 4-3 7-3 7z"/>',
  scale: '<path d="m16 16 3-8 3 8c-.9 1.3-5.1 1.3-6 0z"/><path d="m2 16 3-8 3 8c-.9 1.3-5.1 1.3-6 0z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 8h18"/>',
  move: '<path d="M5 9l-3 3 3 3"/><path d="M9 5l3-3 3 3"/><path d="M15 19l-3 3-3-3"/><path d="M19 9l3 3-3 3"/><path d="M2 12h20"/><path d="M12 2v20"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1 .36 1.97.68 2.9a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.18-1.25a2 2 0 0 1 2.11-.45c.93.32 1.9.55 2.9.68A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/>',
  "map-pin": '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  instagram:
    '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
  whatsapp:
    '<path d="M3.4 20.6 4.7 16.2a8.6 8.6 0 1 1 3.2 3.1l-4.5 1.3z"/><path d="M9.2 8.2c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.2 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.4l-1.8-.9c-.3-.1-.5-.2-.7.2l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.1-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2.1-.4 0-.6l-.8-2z"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.5l.5-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  youtube:
    '<path d="M22.5 6.5a3 3 0 0 0-2.1-2.1C18.5 4 12 4 12 4s-6.5 0-8.4.4a3 3 0 0 0-2.1 2.1A31 31 0 0 0 1 12a31 31 0 0 0 .5 5.5 3 3 0 0 0 2.1 2.1C5.5 20 12 20 12 20s6.5 0 8.4-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23 12a31 31 0 0 0-.5-5.5z"/><path d="m10 15 5-3-5-3z"/>',
  calendar:
    '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  "message-circle":
    '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-4-.95L3 20l1.2-4.6A8.5 8.5 0 1 1 21 11.5z"/>',
  "chevron-up": '<path d="m18 15-6-6-6 6"/>',
  "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
};

const programs = [
  {
    title: "Strength Training",
    category: "Strength",
    icon: "dumbbell",
    level: "All levels",
    duration: "55 min",
    desc: "Structured lifting blocks, smart technique work, and progressive strength coaching.",
  },
  {
    title: "HIIT Workouts",
    category: "Cardio",
    icon: "flame",
    level: "High energy",
    duration: "40 min",
    desc: "Short, focused intervals with coach-led pacing, clean movement, and strong music.",
  },
  {
    title: "Cardio & Endurance",
    category: "Cardio",
    icon: "activity",
    level: "Energy",
    duration: "45 min",
    desc: "Low-impact and high-output cardio paths to build stamina with steady confidence.",
  },
  {
    title: "Personal Training",
    category: "Personal Coaching",
    icon: "target",
    level: "Custom",
    duration: "60 min",
    desc: "One-to-one coaching built around your ability, schedule, and long-term goals.",
  },
  {
    title: "Yoga & Mobility",
    category: "Wellness",
    icon: "lotus",
    level: "Mindful",
    duration: "50 min",
    desc: "Improve control, flexibility, breath, and recovery with guided mobility sessions.",
  },
  {
    title: "Functional Training",
    category: "Strength",
    icon: "move",
    level: "Dynamic",
    duration: "45 min",
    desc: "Train coordination, stability, and everyday strength through athletic patterns.",
  },
  {
    title: "Weight Management",
    category: "Personal Coaching",
    icon: "scale",
    level: "Supportive",
    duration: "50 min",
    desc: "Sustainable habits, strength-friendly routines, and simple progress tracking.",
  },
  {
    title: "Group Classes",
    category: "Group Classes",
    icon: "users",
    level: "Social",
    duration: "45 min",
    desc: "Motivating sessions for members who like structure, variety, and shared energy.",
  },
];

const features = [
  {
    title: "Premium Equipment",
    icon: "dumbbell",
    desc: "Modern machines, free weights, recovery corners, and clean training zones.",
  },
  {
    title: "Certified Coaches",
    icon: "shield",
    desc: "Technique-led coaching from trainers who keep sessions motivating and clear.",
  },
  {
    title: "Personalized Fitness Plans",
    icon: "target",
    desc: "Simple paths for strength, stamina, mobility, or general fitness goals.",
  },
  {
    title: "Smart Progress Tracking",
    icon: "activity",
    desc: "Premium tracking dashboards help you see consistency, milestones, and next steps.",
  },
];

const reasons = [
  ["Beginner-friendly training", "Clear onboarding and coach support from day one.", "heart"],
  ["Premium machines and free weights", "A polished floor for focused strength and conditioning.", "dumbbell"],
  ["Certified coaches", "Guidance that helps you train smarter and stay consistent.", "shield"],
  ["Flexible membership plans", "Choose the support level that fits your schedule.", "calendar"],
  ["Clean and modern environment", "A premium space designed for comfort and focus.", "spark"],
  ["Personal progress tracking", "Track assessments, milestones, and training habits.", "activity"],
  ["Supportive fitness community", "Positive group energy without pressure or judgment.", "users"],
  ["Smart workout guidance", "Structured choices so every visit has direction.", "target"],
];

const plans = [
  {
    name: "Basic Plan",
    price: "₹999",
    featured: false,
    benefits: [
      "Access to gym floor",
      "Standard equipment access",
      "Locker access",
      "Basic workout guidance",
    ],
  },
  {
    name: "Pro Plan",
    price: "₹1,999",
    featured: true,
    benefits: [
      "Everything in Basic",
      "Group classes",
      "Monthly fitness assessment",
      "Progress tracking",
      "Flexible workout support",
    ],
  },
  {
    name: "Elite Plan",
    price: "₹3,499",
    featured: false,
    benefits: [
      "Everything in Pro",
      "Personal trainer sessions",
      "Priority support",
      "Customized workout plan",
      "Nutrition guidance",
    ],
  },
];

const trainers = [
  {
    name: "Aarav Mehta",
    role: "Strength Coach",
    experience: "7+ Years",
    spec: "Strength Training, Muscle Conditioning, Beginner Coaching",
    availability: "Mon, Wed, Fri",
    quote: "Strength grows best when the plan is clear and the pace feels sustainable.",
    colors: ["#ff6b1a", "#2f80ff"],
  },
  {
    name: "Riya Sharma",
    role: "Yoga & Mobility Coach",
    experience: "6+ Years",
    spec: "Flexibility, Posture, Recovery, Mindful Movement",
    availability: "Tue, Thu, Sun",
    quote: "Better movement builds better confidence in every kind of training.",
    colors: ["#26c6ff", "#b8ff55"],
  },
  {
    name: "Kabir Singh",
    role: "HIIT Specialist",
    experience: "5+ Years",
    spec: "HIIT, Conditioning, Functional Training",
    availability: "Mon, Tue, Sat",
    quote: "High-energy training should still feel smart, safe, and well-paced.",
    colors: ["#f3c969", "#ff4d6d"],
  },
  {
    name: "Neha Kapoor",
    role: "Personal Trainer",
    experience: "8+ Years",
    spec: "Personalized Fitness Plans, Lifestyle Coaching, Progress Tracking",
    availability: "Wed, Fri, Sat",
    quote: "Consistency becomes easier when training fits your real life.",
    colors: ["#8a5cff", "#ff8f3d"],
  },
];

const results = [
  ["Improved strength", "Members build confidence with measured progression.", "dumbbell"],
  ["Better stamina", "Conditioning sessions help daily energy feel more reliable.", "activity"],
  ["Healthier routine", "Simple plans make regular training easier to maintain.", "calendar"],
  ["More daily energy", "Movement, coaching, and recovery support a stronger week.", "zap"],
  ["Increased confidence", "Members feel supported while building strength at their own pace.", "heart"],
  ["Better mobility", "Mobility sessions support smoother movement and recovery.", "lotus"],
  ["Consistent progress", "Milestones stay grounded in realistic, positive habits.", "target"],
];

const progressStats = [
  ["92% members improved consistency", 92],
  ["80% members reported better energy", 80],
  ["70% members reached personal fitness milestones", 70],
  ["95% members rated the gym experience positively", 95],
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const times = ["6:00 AM", "8:00 AM", "5:00 PM", "7:00 PM"];
const schedule = {
  Monday: ["Morning Strength", "Yoga Flow", "Functional Fitness", "HIIT Burn"],
  Tuesday: ["HIIT Burn", "Core Training", "Morning Strength", "Mobility Recovery"],
  Wednesday: ["Yoga Flow", "Functional Fitness", "HIIT Burn", "Core Training"],
  Thursday: ["Morning Strength", "Mobility Recovery", "Functional Fitness", "Yoga Flow"],
  Friday: ["Core Training", "HIIT Burn", "Morning Strength", "Functional Fitness"],
  Saturday: ["Weekend Bootcamp", "Yoga Flow", "HIIT Burn", "Mobility Recovery"],
  Sunday: ["Mobility Recovery", "Yoga Flow", "Weekend Bootcamp", "Core Training"],
};
let activeScheduleDay = "Monday";

const galleryItems = [
  {
    title: "Strength Zone",
    desc: "Racks, plates, and technique-focused lifting.",
    image: "assets/gallery-strength-zone.jpg",
    pos: "left center",
    gradient: "linear-gradient(135deg, rgba(255,107,26,.22), rgba(0,0,0,.18))",
  },
  {
    title: "Cardio Area",
    desc: "Bright conditioning lanes with city energy.",
    image: "assets/gallery-cardio-area.jpg",
    pos: "28% center",
    gradient: "linear-gradient(135deg, rgba(255,107,26,.32), rgba(0,0,0,.2))",
  },
  {
    title: "Group Class",
    desc: "Coach-led sessions with motivating rhythm.",
    image: "assets/gallery-group-class.jpg",
    pos: "right center",
    gradient: "linear-gradient(135deg, rgba(38,198,255,.3), rgba(0,0,0,.18))",
  },
  {
    title: "Personal Training",
    desc: "Private coaching for clear next steps.",
    image: "assets/gallery-personal-training.jpg",
    pos: "center center",
    gradient: "linear-gradient(135deg, rgba(184,255,85,.16), rgba(255,107,26,.18))",
  },
  {
    title: "Recovery Zone",
    desc: "Mobility, breath, and reset work.",
    image: "assets/gallery-recovery-zone.jpg",
    pos: "35% center",
    gradient: "linear-gradient(135deg, rgba(243,201,105,.24), rgba(0,0,0,.24))",
  },
  {
    title: "Yoga Studio",
    desc: "A calm studio for flexibility and mindful movement.",
    image: "assets/gallery-yoga-studio.jpg",
    pos: "78% center",
    gradient: "linear-gradient(135deg, rgba(38,198,255,.2), rgba(184,255,85,.12))",
  },
  {
    title: "Locker Area",
    desc: "Private, polished, and designed for comfort.",
    image: "assets/gallery-locker-area.jpg",
    pos: "center center",
    gradient: "linear-gradient(135deg, rgba(243,201,105,.2), rgba(38,198,255,.12))",
  },
  {
    title: "Premium Equipment",
    desc: "Organized machines, free weights, and smart training lanes.",
    image: "assets/gallery-workout-floor.jpg",
    pos: "left center",
    gradient: "linear-gradient(135deg, rgba(255,107,26,.2), rgba(38,198,255,.14))",
  },
  {
    title: "Member Lounge",
    desc: "A refined reset space before and after sessions.",
    image: "assets/gallery-member-lounge.jpg",
    pos: "center center",
    gradient: "linear-gradient(135deg, rgba(184,255,85,.12), rgba(243,201,105,.18))",
  },
];

const testimonials = [
  {
    name: "Arjun Malhotra",
    type: "Pro Member",
    review: "demo 3 helped me build a routine that finally feels consistent and motivating.",
  },
  {
    name: "Simran Kaur",
    type: "Personal Training Member",
    review: "The trainers are supportive, professional, and the whole environment feels premium.",
  },
  {
    name: "Rahul Verma",
    type: "Group Class Member",
    review: "Every session feels energetic. The equipment, classes, and guidance are excellent.",
  },
  {
    name: "Mehak Sharma",
    type: "Beginner Member",
    review: "I started as a beginner and felt comfortable from day one. demo 3 has a great vibe.",
  },
];

const faqs = [
  [
    "Is demo 3 beginner-friendly?",
    "Yes, demo 3 is designed for beginners, regular gym-goers, and advanced fitness lovers.",
  ],
  ["Can I book a free trial?", "Yes, you can book a free trial using the contact form or CTA buttons."],
  [
    "Do you provide personal training?",
    "Yes, demo 3 offers personal training with certified coaches.",
  ],
  [
    "Are group classes available?",
    "Yes, members can join HIIT, yoga, strength, mobility, and functional fitness classes.",
  ],
  [
    "Do you provide nutrition guidance?",
    "Basic nutrition guidance is included in selected plans.",
  ],
  [
    "Can I choose a plan later?",
    "Yes, you can book a free consultation and choose a plan that fits your routine.",
  ],
];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function icon(name) {
  const path = iconPaths[name] || iconPaths.target;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function applyIcons() {
  $$("[data-icon]").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
  });
}

function renderFeatures() {
  $("#aboutFeatures").innerHTML = features
    .map(
      (feature) => `
        <article class="feature-card">
          <span class="feature-icon">${icon(feature.icon)}</span>
          <div>
            <h3>${feature.title}</h3>
            <p>${feature.desc}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderPrograms() {
  const filters = ["All", "Strength", "Cardio", "Wellness", "Personal Coaching", "Group Classes"];
  $("#programFilters").innerHTML = filters
    .map(
      (filter, index) => `
        <button class="filter-btn ${index === 0 ? "is-active" : ""}" type="button" data-filter="${filter}">
          ${filter}
        </button>
      `,
    )
    .join("");

  $("#programGrid").innerHTML = programs
    .map(
      (program) => `
        <article class="program-card reveal" data-category="${program.category}">
          <div>
            <span class="program-icon">${icon(program.icon)}</span>
            <h3>${program.title}</h3>
            <p>${program.desc}</p>
          </div>
          <div>
            <div class="tag-row">
              <span class="tag">${program.level}</span>
              <span class="tag tag-blue">${program.duration}</span>
            </div>
            <a class="program-link" href="#contact">View Program <span>-></span></a>
          </div>
        </article>
      `,
    )
    .join("");

  $$("#programFilters .filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      $$("#programFilters .filter-btn").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      const filter = button.dataset.filter;

      $$(".program-card").forEach((card) => {
        card.classList.toggle("is-hidden", filter !== "All" && card.dataset.category !== filter);
      });
    });
  });
}

function renderReasons() {
  $("#reasonGrid").innerHTML = reasons
    .map(
      ([title, desc, iconName]) => `
        <article class="reason-card">
          <span class="reason-icon">${icon(iconName)}</span>
          <h3>${title}</h3>
          <p>${desc}</p>
        </article>
      `,
    )
    .join("");
}

function renderPlans() {
  $("#pricingGrid").innerHTML = plans
    .map(
      (plan) => `
        <article class="pricing-card reveal tilt-card ${plan.featured ? "is-featured" : ""}">
          ${plan.featured ? '<span class="popular-badge">Most Popular</span>' : ""}
          <span class="card-chip">demo 3</span>
          <h3>${plan.name}</h3>
          <div class="price">${plan.price}<span>/month</span></div>
          <ul>
            ${plan.benefits.map((benefit) => `<li>${benefit}</li>`).join("")}
          </ul>
          <a class="btn ${plan.featured ? "btn-primary" : "btn-secondary"} magnetic" href="#contact">Choose Plan</a>
        </article>
      `,
    )
    .join("");
}

function renderTrainers() {
  $("#trainerGrid").innerHTML = trainers
    .map(
      (trainer, index) => `
        <article class="trainer-card reveal tilt-card" style="--avatar-a:${trainer.colors[0]};--avatar-b:${trainer.colors[1]}">
          <div class="avatar" aria-hidden="true"></div>
          <span class="cert-badge">Certified</span>
          <div class="trainer-meta">
            <span>${trainer.role}</span>
            <h3>${trainer.name}</h3>
            <p>"${trainer.quote}"</p>
            <div class="trainer-facts">
              <span>${trainer.experience}</span>
              <span>${trainer.spec}</span>
            </div>
            <div class="social-icons">
              <a href="#trainers" aria-label="${trainer.name} Instagram">${icon("instagram")}</a>
              <a href="#trainers" aria-label="${trainer.name} Facebook">${icon("facebook")}</a>
              <a href="#trainers" aria-label="${trainer.name} YouTube">${icon("youtube")}</a>
            </div>
            <button class="btn btn-secondary btn-small trainer-more" type="button" data-trainer="${index}">
              View Profile
            </button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderResults() {
  $("#resultsGrid").innerHTML = results
    .map(
      ([title, desc, iconName]) => `
        <article class="result-card reveal tilt-card">
          <span class="result-icon">${icon(iconName)}</span>
          <h3>${title}</h3>
          <p>${desc}</p>
        </article>
      `,
    )
    .join("");

  $("#progressList").innerHTML = progressStats
    .map(
      ([label, value]) => `
        <div class="progress-item">
          <div class="progress-label">
            <span>${label}</span>
            <strong data-counter="${value}" data-suffix="%">0</strong>
          </div>
          <div class="progress-bar"><span data-progress="${value}"></span></div>
        </div>
      `,
    )
    .join("");
}

function renderSchedule() {
  const table = $("#scheduleTable");
  const tabs = $("#scheduleTabs");
  const isMobile = window.matchMedia("(max-width: 680px)").matches;
  if (tabs) {
    tabs.innerHTML = days
      .map(
        (day) => `
          <button class="day-tab ${day === activeScheduleDay ? "is-active" : ""}" type="button" data-day="${day}">
            ${day.slice(0, 3)}
          </button>
        `,
      )
      .join("");

    $$(".day-tab", tabs).forEach((button) => {
      button.addEventListener("click", () => {
        activeScheduleDay = button.dataset.day;
        renderSchedule();
      });
    });
  }

  if (isMobile) {
    table.innerHTML = `
      <article class="mobile-day-card schedule-day-card">
        <h3>${activeScheduleDay}</h3>
        ${times
          .map(
            (time, index) => `
              <div class="mobile-slot">
                <span>${time}</span>
                <span class="class-pill">${schedule[activeScheduleDay][index]}</span>
                <a class="book-class" href="#contact">Book</a>
              </div>
            `,
          )
          .join("")}
      </article>
    `;
    return;
  }

  const headers = ["Time", activeScheduleDay, "Action"]
    .map((label) => `<div class="schedule-cell schedule-head" role="columnheader">${label}</div>`)
    .join("");
  const rows = times
    .map(
      (time, timeIndex) => `
        <div class="schedule-cell time-cell" role="rowheader">${time}</div>
        <div class="schedule-cell" role="cell">
          <span class="class-pill">${schedule[activeScheduleDay][timeIndex]}</span>
        </div>
        <div class="schedule-cell" role="cell">
          <a class="book-class" href="#contact">Book class</a>
        </div>
      `,
    )
    .join("");

  table.innerHTML = headers + rows;
}

function renderGallery() {
  $("#galleryGrid").innerHTML = galleryItems
    .map(
      (item, index) => `
        <article class="gallery-card tilt-card" style="--parallax-speed:${(index % 3) * 18 - 12}px">
          <div class="gallery-visual" style="--gallery-image:url('${item.image}');--gallery-pos:${item.pos};--gallery-gradient:${item.gradient}"></div>
          <div class="gallery-overlay">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <button class="gallery-open" type="button" data-gallery="${index}">View space</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderTestimonials() {
  $("#testimonialTrack").innerHTML = testimonials
    .map(
      (testimonial) => `
        <article class="testimonial-card tilt-card">
          <span class="quote-icon">${icon("quote")}</span>
          <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>"${testimonial.review}"</blockquote>
          <div class="testimonial-person">
            <span class="member-dot">${testimonial.name.charAt(0)}</span>
            <div>
              <strong>${testimonial.name}</strong>
              <span>${testimonial.type}</span>
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  $("#testimonialDots").innerHTML = testimonials
    .map(
      (_, index) => `
        <button class="testimonial-dot ${index === 0 ? "is-active" : ""}" type="button" data-slide="${index}" aria-label="Show testimonial ${index + 1}"></button>
      `,
    )
    .join("");
}

function renderFaqs() {
  $("#faqList").innerHTML = faqs
    .map(
      ([question, answer], index) => `
        <article class="faq-item ${index === 0 ? "is-open" : ""}">
          <button class="faq-question" type="button" aria-expanded="${index === 0 ? "true" : "false"}">
            <span>${question}</span>
            <span>${icon("plus")}</span>
          </button>
          <div class="faq-answer">
            <div><p>${answer}</p></div>
          </div>
        </article>
      `,
    )
    .join("");

  $$(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const willOpen = !item.classList.contains("is-open");
      $$(".faq-item").forEach((faqItem) => {
        faqItem.classList.remove("is-open");
        faqItem.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("is-open", willOpen);
      const isOpen = item.classList.contains("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function setupNavigation() {
  const header = $("#siteHeader");
  const navToggle = $("#navToggle");
  const navPanel = $("#navPanel");
  const progress = $("#scrollProgress");
  const backTop = $("#backTop");
  const links = $$("#navPanel a");
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  let navFrame = 0;

  function syncScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${progressWidth}%`;
    header.classList.toggle("is-scrolled", window.scrollY > 20);
    backTop.classList.toggle("is-visible", window.scrollY > 720);

    const active = [...sections].reverse().find((section) => section.offsetTop - 130 <= window.scrollY);
    if (active) {
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${active.id}`);
      });
    }
  }

  function requestNavSync() {
    if (navFrame) return;
    navFrame = requestAnimationFrame(() => {
      syncScroll();
      navFrame = 0;
    });
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", isOpen);
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      navPanel.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", requestNavSync, { passive: true });
  window.addEventListener("resize", requestNavSync);
  syncScroll();
}

function setupHashScroll() {
  function scrollToHash() {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  window.addEventListener("hashchange", () => requestAnimationFrame(scrollToHash));
  requestAnimationFrame(() => setTimeout(scrollToHash, 80));
}

function setupTheme() {
  const saved = localStorage.getItem("demo3-theme");
  if (saved) {
    document.documentElement.dataset.theme = saved;
  }

  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("demo3-theme", next);
  });
}

function setupRevealAndCounters() {
  const counterElements = $$("[data-counter]");
  const progressBars = $$("[data-progress]");

  function animateCounter(element) {
    if (element.dataset.counted) return;
    element.dataset.counted = "true";
    const target = Number(element.dataset.counter || 0);
    const prefix = element.dataset.prefix || "";
    const suffix = element.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      element.textContent = `${prefix}${value}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll?.("[data-counter]").forEach(animateCounter);
        if (entry.target.matches("[data-counter]")) animateCounter(entry.target);
        entry.target.querySelectorAll?.("[data-progress]").forEach((bar) => {
          bar.style.width = `${bar.dataset.progress}%`;
        });
        if (entry.target.matches("[data-progress]")) {
          entry.target.style.width = `${entry.target.dataset.progress}%`;
        }
      });
    },
    { threshold: 0.22, rootMargin: "0px 0px -5% 0px" },
  );

  $$(".reveal").forEach((element) => observer.observe(element));
  counterElements.forEach((element) => observer.observe(element));
  progressBars.forEach((bar) => observer.observe(bar));
}

function setupTestimonials() {
  let index = 0;
  const track = $("#testimonialTrack");
  const dots = () => $$("#testimonialDots .testimonial-dot");

  function cardsPerView() {
    if (window.matchMedia("(max-width: 680px)").matches) return 1;
    if (window.matchMedia("(max-width: 920px)").matches) return 2;
    return 3;
  }

  function update() {
    const maxIndex = Math.max(testimonials.length - cardsPerView(), 0);
    index = Math.min(index, maxIndex);
    track.style.transform = `translateX(-${(100 / cardsPerView()) * index}%)`;
    dots().forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === index));
  }

  $("#nextTestimonial").addEventListener("click", () => {
    index = (index + 1) % Math.max(testimonials.length - cardsPerView() + 1, 1);
    update();
  });

  $("#prevTestimonial").addEventListener("click", () => {
    const total = Math.max(testimonials.length - cardsPerView() + 1, 1);
    index = (index - 1 + total) % total;
    update();
  });

  dots().forEach((dot) => {
    dot.addEventListener("click", () => {
      index = Number(dot.dataset.slide);
      update();
    });
  });

  setInterval(() => {
    const total = Math.max(testimonials.length - cardsPerView() + 1, 1);
    index = (index + 1) % total;
    update();
  }, 5200);

  window.addEventListener("resize", update);
  update();
}

function setupCalculator() {
  $("#bmiForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const height = Number($("#height").value);
    const weight = Number($("#weight").value);
    const goal = $("#goal").value;
    const result = $("#bmiResult");

    if (!height || !weight) {
      result.classList.add("is-visible");
      result.innerHTML = "Please add a valid height and weight.";
      return;
    }

    const bmi = weight / Math.pow(height / 100, 2);
    let category = "balanced range";
    if (bmi < 18.5) category = "light range";
    if (bmi >= 25) category = "higher range";
    if (bmi >= 30) category = "very high range";

    const suggestions = {
      Strength: "Strength Training",
      Stamina: "Cardio & Endurance",
      Flexibility: "Yoga & Mobility",
      "General Fitness": "Functional Training",
      "Personal Coaching": "Personal Training",
    };

    result.classList.add("is-visible");
    result.innerHTML = `
      <div class="result-ring" style="--ring:${Math.min(Math.max(bmi, 12), 36) * 2.2}%"><span>${bmi.toFixed(1)}</span></div>
      <strong>BMI ${bmi.toFixed(1)}</strong>
      <span>Your estimate sits in a ${category}. For your ${goal.toLowerCase()} goal, demo 3 suggests starting with <b>${suggestions[goal]}</b>. Progress at your pace with expert support.</span>
      <a class="text-link" href="#contact">Book a Free Fitness Consultation</a>
    `;
  });
}

function setupForms() {
  $("#leadForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const status = $("#formStatus");

    if (!form.checkValidity()) {
      status.textContent = "Please complete the required fields correctly.";
      status.style.color = "var(--gold)";
      form.reportValidity();
      return;
    }

    status.textContent = "Thank you! demo 3 will contact you soon.";
    status.style.color = "var(--lime)";
    form.reset();
  });

  $("#newsletterForm").addEventListener("submit", (event) => {
    event.preventDefault();
    $("#newsletterStatus").textContent = "Subscribed to demo 3 updates.";
    event.currentTarget.reset();
  });
}

function setupTrainerModal() {
  const modal = $("#trainerModal");
  const content = $("#modalContent");

  $$(".trainer-more").forEach((button) => {
    button.addEventListener("click", () => {
      const trainer = trainers[Number(button.dataset.trainer)];
      content.innerHTML = `
        <div class="modal-inner" style="--avatar-a:${trainer.colors[0]};--avatar-b:${trainer.colors[1]}">
          <div class="modal-hero" aria-hidden="true"></div>
          <p class="eyebrow">${trainer.role}</p>
          <h2 id="modalTrainerName">${trainer.name}</h2>
          <p>${trainer.quote}</p>
          <div class="trainer-facts">
            <span>${trainer.experience}</span>
            <span>${trainer.spec}</span>
            <span>Available: ${trainer.availability}</span>
          </div>
          <p><strong>Philosophy:</strong> ${trainer.quote}</p>
          <a class="btn btn-primary magnetic" href="#contact">Book with ${trainer.name.split(" ")[0]}</a>
        </div>
      `;
      if (typeof modal.showModal === "function") {
        modal.showModal();
      }
    });
  });

  $("#modalClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
}

function setupGalleryLightbox() {
  const modal = $("#galleryLightbox");
  const image = $("#lightboxImage");
  const title = $("#lightboxTitle");
  const text = $("#lightboxText");
  if (!modal) return;

  $$(".gallery-open").forEach((button) => {
    button.addEventListener("click", () => {
      const item = galleryItems[Number(button.dataset.gallery)];
      image.src = item.image;
      image.alt = item.title;
      title.textContent = item.title;
      text.textContent = item.desc;
      if (typeof modal.showModal === "function") modal.showModal();
    });
  });

  $("#lightboxClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
}

function setupWelcomePopup() {
  const popup = $("#welcomePopup");
  if (!popup) return;

  const card = $("#welcomeCard");
  const track = $("#welcomeTrack");
  const previous = $("#welcomePrev");
  const next = $("#welcomeNext");
  const close = $("#welcomeClose");
  const posterZoom = $("#popupPosterZoom");
  const focusableSelector = "a[href], button:not([disabled])";
  let currentSlide = 0;

  function setSlide(slide) {
    currentSlide = Math.min(Math.max(slide, 0), 2);
    popup.dataset.slide = String(currentSlide);
    track.style.setProperty("--welcome-slide", currentSlide);
    popup.classList.remove("is-poster-zoomed");

    $$(".welcome-slide", popup).forEach((slideElement, index) => {
      const inactive = index !== currentSlide;
      slideElement.toggleAttribute("inert", inactive);
      slideElement.setAttribute("aria-hidden", String(inactive));
    });

    previous.hidden = currentSlide === 0;
    next.hidden = currentSlide === 2;
    close.hidden = currentSlide !== 2;
    previous.disabled = currentSlide === 0;
    next.disabled = currentSlide === 2;
    close.disabled = currentSlide !== 2;

    requestAnimationFrame(() => {
      const focusTarget = currentSlide === 2 ? close : next;
      focusTarget.focus({ preventScroll: true });
    });
  }

  function openPopup() {
    popup.classList.add("is-open");
    popup.classList.remove("is-closing");
    popup.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.body.classList.add("welcome-locked");
    setSlide(0);
    requestAnimationFrame(() => next.focus({ preventScroll: true }));
  }

  function closePopup() {
    if (currentSlide !== 2) return;
    popup.classList.add("is-closing");
    document.body.style.overflow = "";
    document.body.classList.remove("welcome-locked");

    window.setTimeout(() => {
      popup.classList.remove("is-open", "is-closing", "is-poster-zoomed");
      popup.setAttribute("aria-hidden", "true");
    }, 520);
  }

  previous.addEventListener("click", () => setSlide(currentSlide - 1));
  next.addEventListener("click", () => setSlide(currentSlide + 1));
  close.addEventListener("click", closePopup);

  popup.addEventListener("click", (event) => {
    if (event.target === popup) event.preventDefault();
  });

  document.addEventListener("keydown", (event) => {
    if (!popup.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (event.key !== "Tab") return;
    const activeSlide = $$(".welcome-slide", popup)[currentSlide];
    const focusable = $$(focusableSelector, popup).filter((element) => {
      const ownerSlide = element.closest(".welcome-slide");
      return !element.hidden && element.offsetParent !== null && (!ownerSlide || ownerSlide === activeSlide);
    });
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  if (posterZoom) {
    posterZoom.addEventListener("click", () => {
      if (currentSlide === 2) popup.classList.toggle("is-poster-zoomed");
    });
  }

  if (card && window.matchMedia("(hover: hover)").matches) {
    let welcomeFrame = 0;
    let welcomePointer = null;

    card.addEventListener("pointermove", (event) => {
      welcomePointer = { x: event.clientX, y: event.clientY };
      if (welcomeFrame) return;
      welcomeFrame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (welcomePointer.x - rect.left) / rect.width - 0.5;
        const y = (welcomePointer.y - rect.top) / rect.height - 0.5;
        card.style.setProperty("--welcome-tilt-x", `${(-y * 7).toFixed(2)}deg`);
        card.style.setProperty("--welcome-tilt-y", `${(x * 9).toFixed(2)}deg`);
        card.style.setProperty("--welcome-shine-x", `${welcomePointer.x - rect.left}px`);
        card.style.setProperty("--welcome-shine-y", `${welcomePointer.y - rect.top}px`);
        welcomeFrame = 0;
      });
    });

    card.addEventListener("pointerleave", () => {
      if (welcomeFrame) cancelAnimationFrame(welcomeFrame);
      welcomeFrame = 0;
      card.style.setProperty("--welcome-tilt-x", "0deg");
      card.style.setProperty("--welcome-tilt-y", "0deg");
    });
  }

  openPopup();
}

function setupMagneticButtons() {
  const canHover = window.matchMedia("(hover: hover)").matches;
  if (!canHover) return;

  $$(".magnetic").forEach((button) => {
    let magneticFrame = 0;
    let pointer = null;

    button.addEventListener("pointermove", (event) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (magneticFrame) return;
      magneticFrame = requestAnimationFrame(() => {
        const rect = button.getBoundingClientRect();
        const x = pointer.x - rect.left - rect.width / 2;
        const y = pointer.y - rect.top - rect.height / 2;
        button.style.transform = `translate(${x * 0.12}px, ${y * 0.16}px)`;
        magneticFrame = 0;
      });
    });

    button.addEventListener("pointerleave", () => {
      if (magneticFrame) cancelAnimationFrame(magneticFrame);
      magneticFrame = 0;
      button.style.transform = "";
    });
  });
}

function setupTiltCards() {
  const canHover = window.matchMedia("(hover: hover)").matches;
  if (!canHover) return;

  $$(".tilt-card").forEach((card) => {
    let tiltFrame = 0;
    let pointer = null;

    card.addEventListener("pointermove", (event) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (tiltFrame) return;
      tiltFrame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (pointer.x - rect.left) / rect.width - 0.5;
        const y = (pointer.y - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", `${(-y * 8).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(x * 10).toFixed(2)}deg`);
        card.style.setProperty("--shine-x", `${pointer.x - rect.left}px`);
        card.style.setProperty("--shine-y", `${pointer.y - rect.top}px`);
        tiltFrame = 0;
      });
    });

    card.addEventListener("pointerleave", () => {
      if (tiltFrame) cancelAnimationFrame(tiltFrame);
      tiltFrame = 0;
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

function setupParallax() {
  const media = $(".hero-media img");
  if (!media) return;
  let parallaxFrame = 0;

  function updateParallax() {
    const offset = Math.min(window.scrollY * 0.04, 28);
    media.style.translate = `0 ${offset}px`;
    parallaxFrame = 0;
  }

  function requestParallax() {
    if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax);
  }

  window.addEventListener(
    "scroll",
    requestParallax,
    { passive: true },
  );
  requestParallax();
}

function setupScrollLinkedMotion() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const targets = [
    ...$$(".scroll-3d"),
    ...$$(".program-card"),
    ...$$(".pricing-card"),
    ...$$(".trainer-card"),
    ...$$(".result-card"),
    ...$$(".gallery-card"),
    ...$$(".testimonial-card"),
    ...$$(".faq-item"),
  ];

  let ticking = false;
  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function frame() {
    const vh = window.innerHeight || 1;
    const smallScreen = window.matchMedia("(max-width: 680px)").matches;
    targets.forEach((target, index) => {
      const rect = target.getBoundingClientRect();
      const progress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
      const centered = progress - 0.5;
      const speed = Number(target.dataset.scrollSpeed || target.style.getPropertyValue("--parallax-speed").replace("px", "") || 26) * (smallScreen ? 0.52 : 1);
      const rotate = Number(target.dataset.scrollRotate || 0) * (smallScreen ? 0.35 : 1);
      const depth = target.classList.contains("scroll-3d") ? 1 : 0.35;
      target.style.setProperty("--scroll-y", `${centered * speed}px`);
      target.style.setProperty("--scroll-rotate", `${centered * rotate}deg`);
      target.style.setProperty("--scroll-scale", `${0.965 + progress * 0.035}`);
      target.style.setProperty("--scroll-opacity", `${0.55 + progress * 0.45}`);
      target.style.setProperty("--scroll-depth", `${depth}`);
      target.style.setProperty("--scroll-delay", `${(index % 6) * 0.02}`);
    });
    document.documentElement.style.setProperty("--page-progress", `${window.scrollY / Math.max(document.documentElement.scrollHeight - vh, 1)}`);
    ticking = false;
  }

  function requestFrame() {
    if (!ticking) {
      requestAnimationFrame(frame);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener("resize", requestFrame);
  requestFrame();
}

function setupCursor() {
  const cursor = $("#cursorGlow");
  if (!cursor || !window.matchMedia("(hover: hover)").matches) return;
  let cursorFrame = 0;
  let cursorPoint = null;

  window.addEventListener("pointermove", (event) => {
    cursorPoint = { x: event.clientX, y: event.clientY };
    if (cursorFrame) return;
    cursorFrame = requestAnimationFrame(() => {
      cursor.style.translate = `${cursorPoint.x}px ${cursorPoint.y}px`;
      cursorFrame = 0;
    });
  });

  $$("a, button, .tilt-card").forEach((element) => {
    element.addEventListener("pointerenter", () => cursor.classList.add("is-active"));
    element.addEventListener("pointerleave", () => cursor.classList.remove("is-active"));
  });
}

function setupLoader() {
  const loader = $("#pageLoader");
  if (!loader) return;
  const hideLoader = () => {
    setTimeout(() => loader.classList.add("is-hidden"), 420);
  };
  if (document.readyState === "complete") hideLoader();
  else window.addEventListener("load", hideLoader, { once: true });
}

function setupFloatingCtaVisibility() {
  const zones = [$("#calculator"), $("#contact")].filter(Boolean);
  if (!zones.length) return;
  const visibleZones = new Set();

  function updateFormZone() {
    const inZone = zones.some((zone) => {
      const rect = zone.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.82 && rect.bottom > window.innerHeight * 0.18;
    });
    document.body.classList.toggle("form-zone", inZone || visibleZones.size > 0);
  }

  const zoneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleZones.add(entry.target.id);
        else visibleZones.delete(entry.target.id);
      });
      updateFormZone();
    },
    { threshold: 0.18 },
  );

  zones.forEach((zone) => zoneObserver.observe(zone));
  window.addEventListener("scroll", updateFormZone, { passive: true });
  window.addEventListener("resize", updateFormZone);
  requestAnimationFrame(updateFormZone);
}

function setupResizeRendering() {
  let lastMobile = window.matchMedia("(max-width: 680px)").matches;
  let resizeFrame = 0;

  window.addEventListener("resize", () => {
    if (resizeFrame) cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      const isMobile = window.matchMedia("(max-width: 680px)").matches;
      if (isMobile !== lastMobile) {
        renderSchedule();
        lastMobile = isMobile;
      }
      resizeFrame = 0;
    });
  });
}

function init() {
  renderFeatures();
  renderPrograms();
  renderReasons();
  renderPlans();
  renderTrainers();
  renderResults();
  renderSchedule();
  renderGallery();
  renderTestimonials();
  renderFaqs();
  applyIcons();
  setupWelcomePopup();
  setupNavigation();
  setupHashScroll();
  setupTheme();
  setupRevealAndCounters();
  setupTestimonials();
  setupCalculator();
  setupForms();
  setupTrainerModal();
  setupGalleryLightbox();
  setupMagneticButtons();
  setupTiltCards();
  setupParallax();
  setupScrollLinkedMotion();
  setupCursor();
  setupLoader();
  setupFloatingCtaVisibility();
  setupResizeRendering();
}

document.addEventListener("DOMContentLoaded", init);
