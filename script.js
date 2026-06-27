// ===================== DATA =====================
const transformations = [
  {
    id: 1, name: "Hammad S.", type: "Weight Loss Journey",
    achievement: "Lost 25kg & Gained Abs", beforeWt: "104 kg", afterWt: "79 kg", duration: "6 Months",
    quote: "Goals Gym completely changed my outlook on health. The imported equipment and Bilal Kamoka's accountability kept me going everyday. Best decision of my life!",
    beforeImg: "https://images.pexels.com/photos/4162475/pexels-photo-4162475.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
    afterImg: "https://images.pexels.com/photos/17898137/pexels-photo-17898137.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700"
  },
  {
    id: 2, name: "Zainab R.", type: "Fat Loss & Conditioning",
    achievement: "Lost 20kg & Reduced Waist Size", beforeWt: "82 kg", afterWt: "62 kg", duration: "5 Months",
    quote: "The environment at Goals Gym is incredibly clean, safe, and motivating for ladies. Arslan's customized routines made fat loss enjoyable and sustainable.",
    beforeImg: "https://images.pexels.com/photos/866027/pexels-photo-866027.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
    afterImg: "https://images.pexels.com/photos/7991914/pexels-photo-7991914.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700"
  },
  {
    id: 3, name: "Usman Ali", type: "Muscle Gain",
    achievement: "Gained 18kg of Lean Muscle", beforeWt: "58 kg", afterWt: "76 kg", duration: "8 Months",
    quote: "I was always self-conscious about being skinny. Bilal Kamoka helped me design a custom bulking diet and high-intensity lifting program. The results speak for themselves!",
    beforeImg: "https://images.pexels.com/photos/9152548/pexels-photo-9152548.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
    afterImg: "https://images.pexels.com/photos/18112396/pexels-photo-18112396.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700"
  }
];

const trainers = [
  {
    name: "Bilal Kamoka", role: "Elite Fitness Coach & Co-Founder",
    specialties: ["Strength Conditioning", "Powerlifting", "Extreme Muscle Hypertrophy"],
    experience: "8+ Years", certification: "REPs Level 3 Certified Specialist",
    bio: "Bilal has transformed over 300+ Faisalabad locals, teaching disciplined lifting mechanics and personalized nutritional science.",
    image: "https://images.pexels.com/photos/18060150/pexels-photo-18060150.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    whatsappMsg: "Hi Bilal Kamoka, I saw your profile on Goals Gym website and want to book a personal training consultation with you."
  },
  {
    name: "Arslan", role: "Senior Athletic Trainer",
    specialties: ["High Intensity Fat Loss", "HIIT & Cardiovascular Endurance", "Athletic Posture Correction"],
    experience: "6+ Years", certification: "Certified Personal Trainer (CPT-ISSA)",
    bio: "Known for his energetic and supportive coaching style, Arslan is the go-to specialist for accelerated fat loss and healthy body re-composition.",
    image: "https://images.pexels.com/photos/18060134/pexels-photo-18060134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    whatsappMsg: "Hi Coach Arslan, I saw your profile on Goals Gym website and want to discuss custom fat loss personal coaching."
  }
];

const membershipPlans = [
  {
    name: "BASIC", price: "3,999", period: "Month", badge: "Best for Starters", popular: false,
    features: ["Full Gym Access during operational hours","Modern Imported Machine Training","General Trainer Supervision","Locker & Shower Room Access","High-Speed Gym Wi-Fi","Motivational Workout Community"],
    whatsappMsg: "Hi Goals Gym, I want to sign up for the BASIC Membership Plan (PKR 3,999/month). Please send me registration steps!"
  },
  {
    name: "STANDARD", price: "5,999", period: "Month", badge: "MOST POPULAR", popular: true,
    features: ["Everything in BASIC plan","Customized Exercise Routine Guide","Initial Fitness Assessment & BMI tracking","Personalized Cardio & HIIT Schedule","1-on-1 Nutrition Guidance Consultation","Priority locker access"],
    whatsappMsg: "Hi Goals Gym, I want to sign up for the popular STANDARD Membership Plan (PKR 5,999/month). Please send me registration details!"
  },
  {
    name: "PREMIUM", price: "8,999", period: "Month", badge: "Ultimate Transformation", popular: false,
    features: ["Everything in STANDARD plan","Priority Coaching with Arslan or Bilal Kamoka","Highly customized Diet & Meal Planning","Weekly Progress Body Scan & Adjustments","Flexible 1-on-1 scheduling support","2 Complimentary Guest Passes per month"],
    whatsappMsg: "Hi Goals Gym, I want to sign up for the PREMIUM Membership Plan (PKR 8,999/month) with Priority Trainer Support. Please guide me!"
  }
];

const testimonials = [
  { id: 1, name: "Kashif Mahmood", memberSince: "July 2024", rating: 5, quote: "Goals Gym is easily the most professional gym in Faisalabad. The imported equipment is super smooth, and the vibe is completely premium. Bilal Kamoka is an amazing mentor who knows his science.", category: "Equipment & Coaching" },
  { id: 2, name: "Sana Fatima", memberSince: "October 2024", rating: 5, quote: "As a female fitness enthusiast, finding a clean and welcoming gym in Kohinoor City with flexible timings was hard until I found Goals Gym. Very professional trainers and highly hygienic atmosphere.", category: "Cleanliness & Safety" },
  { id: 3, name: "Muhammad Ali", memberSince: "January 2025", rating: 5, quote: "I lost 15kg in just 3 months here under Arslan's customized high-intensity programming. The environment forces you to push yourself. Highly recommended to anyone in Faisalabad looking to transform!", category: "Body Transformation" },
  { id: 4, name: "Dr. Hamza Shahid", memberSince: "September 2024", rating: 5, quote: "Friendly environment, excellent space, and no crowds because of their huge facility and layout. Great range of machines that you won't find anywhere else in Faisalabad.", category: "Facility & Vibe" }
];

const galleryImages = [
  { src: "https://images.pexels.com/photos/29224211/pexels-photo-29224211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "Sleek Modern Gym Floor with Premium Geometric Lighting", tag: "Interior" },
  { src: "https://images.pexels.com/photos/29149073/pexels-photo-29149073.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "Elite Strength Training & Plate-loaded Machine Zone", tag: "Strength" },
  { src: "https://images.pexels.com/photos/28636776/pexels-photo-28636776.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "Imported Competition Barbell Plates & Weight Racks", tag: "Equipment" },
  { src: "https://images.pexels.com/photos/6739958/pexels-photo-6739958.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "Spacious Training Area & Premium Punching Bag Stations", tag: "Functional" },
  { src: "https://images.pexels.com/photos/36777945/pexels-photo-36777945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "High-End Cardio Row with Running & Elliptical Machines", tag: "Cardio" },
  { src: "https://images.pexels.com/photos/29825216/pexels-photo-29825216.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "Dedicated Dumbbells & Heavy Weight Lifting Section", tag: "Strength" },
  { src: "https://images.pexels.com/photos/3907399/pexels-photo-3907399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "Clean, Modern Locker Room & Changing Facility", tag: "Facility" },
  { src: "https://images.pexels.com/photos/4164515/pexels-photo-4164515.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "Imported Competition Lifting Racks & Power Cages", tag: "Equipment" },
  { src: "https://images.pexels.com/photos/32695892/pexels-photo-32695892.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900", caption: "Motivational Group Workouts & Fit Community Coaching", tag: "Community" }
];

const faqs = [
  { id: 1, question: "What are the timings for ladies and gents?", answer: "Goals Gym is open daily for both ladies and gents. We have separate timing windows and designated expert coaches of both genders to ensure a highly comfortable, private, and motivating workout experience. Please contact us via WhatsApp for the detailed hour breakdown." },
  { id: 2, question: "Where exactly in Kohinoor City are you located?", answer: "We are located at 9-D, Galaxy Madina Plaza, Jaranwala Road, Faisalabad, right behind the Al-Fatah Store in Kohinoor City. There is ample secure car and bike parking available for our members." },
  { id: 3, question: "Are your machines imported or locally fabricated?", answer: "Our machines are 100% professional, commercially imported, biomechanically correct gym equipment. This ensures maximum muscle recruitment, safety, and a premium workout experience comparable to international luxury fitness clubs." },
  { id: 4, question: "Can I get a trial day pass?", answer: "Absolutely! We encourage Faisalabad residents to experience the luxury of Goals Gym firsthand. You can claim a FREE Day Pass & Fitness Assessment Consultation by filling out our quick contact form above or messaging us directly on WhatsApp." },
  { id: 5, question: "Are there personal trainers available?", answer: "Yes, our legendary trainers, Bilal Kamoka and Arslan, are available for 1-on-1 Personal Training. They provide customized macro meal planning, strength tracking, motivational support, and verified body transformation programs." }
];

const WA = "923007647602";
const starSVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="#FFCC00"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>`;
const checkSVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
const chevronSVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`;

// ===================== NAVBAR & MOBILE MENU =====================
const navbar = document.getElementById('navbar');
let navScrollTicking = false;
function updateNavbarScroll() {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  navScrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!navScrollTicking) {
    requestAnimationFrame(updateNavbarScroll);
    navScrollTicking = true;
  }
}, { passive: true });

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

menuToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuIconOpen.style.display = isOpen ? 'none' : 'block';
  menuIconClose.style.display = isOpen ? 'block' : 'none';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuIconOpen.style.display = 'block';
    menuIconClose.style.display = 'none';
  });
});

// ===================== GYM OPEN/CLOSED STATUS =====================
function updateGymStatus() {
  const now = new Date();
  const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
  const pakistanTime = new Date(utcTime + (3600000 * 5));
  const day = pakistanTime.getDay();
  const hours = pakistanTime.getHours();
  const mins = pakistanTime.getMinutes();
  const timeInDec = hours + mins / 60;

  let isOpen = false;
  if (day === 0) {
    isOpen = timeInDec >= 7 && timeInDec < 21;
  } else {
    isOpen = timeInDec >= 7 && timeInDec < 23;
  }

  const formattedTime = pakistanTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  ['Desktop', 'Mobile'].forEach(suffix => {
    const dot = document.getElementById('statusDot' + suffix);
    const text = document.getElementById('statusText' + suffix);
    if (dot) dot.classList.toggle('closed', !isOpen);
    if (text) text.textContent = isOpen ? 'OPEN NOW' : 'CLOSED';
  });
  const timeEl = document.getElementById('statusTimeDesktop');
  if (timeEl) timeEl.textContent = isOpen ? '| till ' + (day === 0 ? '9 PM' : '11 PM') : '| opens 7 AM';
  const currentTimeStr = document.getElementById('currentTimeStr');
  if (currentTimeStr) currentTimeStr.textContent = formattedTime + ' PKT — ' + (isOpen ? 'Open Now' : 'Closed Now');
}
updateGymStatus();
setInterval(updateGymStatus, 30000);

// ===================== MARQUEE =====================
const marqueeItems = ["183+ Happy Members", "4.7★ Google Rating", "Imported Equipment", "Free Day Pass Available", "Elite Personal Trainers", "Kohinoor City Faisalabad"];
const marqueeTrack = document.getElementById('marqueeTrack');
const marqueeHTML = marqueeItems.map(t => `<span>${t} <svg width="6" height="6" viewBox="0 0 6 6" fill="white"><circle cx="3" cy="3" r="3"/></svg></span>`).join('');
marqueeTrack.innerHTML = marqueeHTML + marqueeHTML;

// ===================== TRANSFORMATIONS (TABS + SLIDER) =====================
const transformTabs = document.getElementById('transformTabs');
let activeTransformId = 1;

function renderTransformTabs() {
  transformTabs.innerHTML = transformations.map(t =>
    `<button class="transform-tab ${t.id === activeTransformId ? 'active' : ''}" data-id="${t.id}">${t.name}</button>`
  ).join('');
}

function renderTransformation() {
  const t = transformations.find(x => x.id === activeTransformId);
  document.getElementById('beforeImg').src = t.beforeImg;
  document.getElementById('afterImg').src = t.afterImg;
  document.getElementById('beforeTag').textContent = 'BEFORE: ' + t.beforeWt;
  document.getElementById('afterTag').textContent = 'AFTER: ' + t.afterWt;
  document.getElementById('transformType').textContent = t.type;
  document.getElementById('transformName').textContent = t.name + "'s Transformation";
  document.getElementById('transformAchievement').textContent = t.achievement;
  document.getElementById('statBefore').textContent = t.beforeWt;
  document.getElementById('statAfter').textContent = t.afterWt;
  document.getElementById('statDuration').textContent = t.duration;
  document.getElementById('transformQuote').textContent = '"' + t.quote + '"';
  document.getElementById('transformWhatsapp').href = `https://wa.me/${WA}?text=${encodeURIComponent(`Hi Goals Gym, I saw ${t.name}'s incredible transformation and want to achieve similar results. Please guide me on getting started!`)}`;
  setSliderPosition(50);
  renderTransformTabs();
}

transformTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.transform-tab');
  if (!btn) return;
  activeTransformId = parseInt(btn.dataset.id);
  renderTransformation();
});

// Before/After Slider drag logic
const sliderContainer = document.getElementById('sliderContainer');
const sliderBeforeWrap = document.getElementById('sliderBeforeWrap');
const sliderHandleLine = document.getElementById('sliderHandleLine');
const beforeImgEl = document.getElementById('beforeImg');
let isDraggingSlider = false;
let sliderMoved = false;
let sliderRectCache = null;
let sliderRafPending = false;

function setSliderPosition(percent) {
  percent = Math.max(0, Math.min(100, percent));
  sliderBeforeWrap.style.width = percent + '%';
  sliderHandleLine.style.left = percent + '%';
  const containerWidth = (sliderRectCache || sliderContainer.getBoundingClientRect()).width;
  beforeImgEl.style.width = containerWidth + 'px';
}

function handleSliderMove(clientX) {
  if (!sliderRectCache) sliderRectCache = sliderContainer.getBoundingClientRect();
  const x = clientX - sliderRectCache.left;
  const percentage = (x / sliderRectCache.width) * 100;
  if (!sliderRafPending) {
    sliderRafPending = true;
    requestAnimationFrame(() => {
      setSliderPosition(percentage);
      sliderRafPending = false;
    });
  }
}

// Drag-only interaction: position only updates while actively dragging (mouse/finger held down and moved)
sliderContainer.addEventListener('mousedown', (e) => {
  isDraggingSlider = true;
  sliderMoved = false;
  sliderRectCache = sliderContainer.getBoundingClientRect();
  sliderContainer.classList.add('dragging');
  e.preventDefault();
});
window.addEventListener('mousemove', (e) => {
  if (!isDraggingSlider) return;
  sliderMoved = true;
  handleSliderMove(e.clientX);
});
window.addEventListener('mouseup', () => {
  isDraggingSlider = false;
  sliderRectCache = null;
  sliderContainer.classList.remove('dragging');
});

sliderContainer.addEventListener('touchstart', (e) => {
  isDraggingSlider = true;
  sliderMoved = false;
  sliderRectCache = sliderContainer.getBoundingClientRect();
  sliderContainer.classList.add('dragging');
}, { passive: true });
window.addEventListener('touchmove', (e) => {
  if (!isDraggingSlider || !e.touches[0]) return;
  sliderMoved = true;
  handleSliderMove(e.touches[0].clientX);
}, { passive: true });
window.addEventListener('touchend', () => {
  isDraggingSlider = false;
  sliderRectCache = null;
  sliderContainer.classList.remove('dragging');
});

window.addEventListener('resize', () => setSliderPosition(parseFloat(sliderBeforeWrap.style.width) || 50));

renderTransformation();

// ===================== BMI CALCULATOR (Modern v2) =====================
const bmiWeightSlider = document.getElementById('bmiWeight');
const bmiHeightSlider = document.getElementById('bmiHeight');
const bmiWeightVal = document.getElementById('bmiWeightVal');
const bmiHeightVal = document.getElementById('bmiHeightVal');

function updateSliderFill(slider) {
  const min = parseFloat(slider.min), max = parseFloat(slider.max), val = parseFloat(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(to right, var(--accent) ${pct}%, #2a2a2a ${pct}%)`;
}
bmiWeightSlider.addEventListener('input', () => { bmiWeightVal.textContent = bmiWeightSlider.value; updateSliderFill(bmiWeightSlider); });
bmiHeightSlider.addEventListener('input', () => { bmiHeightVal.textContent = bmiHeightSlider.value; updateSliderFill(bmiHeightSlider); });
updateSliderFill(bmiWeightSlider);
updateSliderFill(bmiHeightSlider);

document.getElementById('bmiForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const weight = parseFloat(bmiWeightSlider.value);
  const heightCm = parseFloat(bmiHeightSlider.value);
  const height = heightCm / 100;
  const bmi = parseFloat((weight / (height * height)).toFixed(1));

  let category = '', plan = '', color = '';
  if (bmi < 18.5) { category = 'Underweight'; plan = 'STANDARD (Includes Personal Guidance)'; color = '#3b82f6'; }
  else if (bmi < 24.9) { category = 'Normal Weight'; plan = 'BASIC or PREMIUM (Elite Conditioning)'; color = '#32D74B'; }
  else if (bmi < 29.9) { category = 'Overweight'; plan = 'STANDARD (High-Efficiency Fat Burning)'; color = '#f59e0b'; }
  else { category = 'Obese'; plan = 'PREMIUM (Custom Transformation Plan)'; color = '#FF3B30'; }

  // Animate gauge arc (max visual BMI range 15-40, circumference ~314)
  const clampedBmi = Math.max(15, Math.min(40, bmi));
  const gaugePercent = (clampedBmi - 15) / (40 - 15);
  const circumference = 314;
  const offset = circumference - (gaugePercent * circumference);
  const gaugeArc = document.getElementById('bmiGaugeArc');
  gaugeArc.style.stroke = color;
  gaugeArc.style.strokeDashoffset = offset;

  // Move scale pointer (scale range 15-40 mapped to 0-100%)
  const pointerPct = gaugePercent * 100;
  const pointer = document.getElementById('bmiScalePointer');
  pointer.style.left = pointerPct + '%';
  pointer.classList.add('visible');

  document.getElementById('bmiScore').textContent = bmi;
  document.getElementById('bmiCategory').textContent = category;
  document.getElementById('bmiCategory').style.color = color;
  document.getElementById('bmiPlan').textContent = plan;
  document.getElementById('bmiWhatsapp').href = `https://wa.me/${WA}?text=${encodeURIComponent(`Hi Goals Gym, I calculated my BMI as ${bmi} (${category}) on your website. I'd like to claim the ${plan} advice. Please guide me!`)}`;
  document.getElementById('bmiResultBox').style.display = 'block';
});

// ===================== TRAINERS =====================
const trainersGrid = document.getElementById('trainersGrid');
trainersGrid.innerHTML = trainers.map(t => `
  <div class="trainer-card">
    <div class="trainer-photo">
      <img src="${t.image}" alt="${t.name} - ${t.role} at Goals Gym Faisalabad" loading="lazy">
      <div class="trainer-photo-gradient"></div>
      <span class="trainer-badge">${t.experience} Experience</span>
    </div>
    <div class="trainer-body">
      <h3>${t.name}</h3>
      <span class="trainer-role">${t.role}</span>
      <p>${t.bio}</p>
      <div class="trainer-tags">${t.specialties.map(s => `<span class="trainer-tag">${s}</span>`).join('')}</div>
      <a href="https://wa.me/${WA}?text=${encodeURIComponent(t.whatsappMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-block">
        <span>Book Session with ${t.name.split(' ')[0]}</span>
      </a>
    </div>
  </div>
`).join('');

// ===================== MEMBERSHIP PLANS =====================
const plansGrid = document.getElementById('plansGrid');
plansGrid.innerHTML = membershipPlans.map(p => `
  <div class="plan-card ${p.popular ? 'popular' : ''}">
    <div>
      <div class="plan-header-row">
        <span class="plan-name">${p.name}</span>
        <span class="plan-badge ${p.popular ? 'popular' : ''}">${p.badge}</span>
      </div>
      <div class="plan-price-row">
        <span class="plan-currency">PKR</span>
        <span class="plan-price">${p.price}</span>
        <span class="plan-period">/ ${p.period}</span>
      </div>
      <div class="plan-features">
        ${p.features.map(f => `<div class="plan-feature">${checkSVG}<span>${f}</span></div>`).join('')}
      </div>
    </div>
    <div>
      <a href="https://wa.me/${WA}?text=${encodeURIComponent(p.whatsappMsg)}" target="_blank" rel="noopener noreferrer" class="btn ${p.popular ? 'btn-accent' : 'btn-dark'} btn-block">
        <span>Start Today</span>
      </a>
      <p class="plan-cta-note">Click to instant registration via WhatsApp</p>
    </div>
  </div>
`).join('');

// ===================== TESTIMONIALS CAROUSEL =====================
let testimonialIndex = 0;
const testimonialDotsEl = document.getElementById('testimonialDots');

function renderTestimonial() {
  const t = testimonials[testimonialIndex];
  document.getElementById('testimonialQuote').textContent = '"' + t.quote + '"';
  document.getElementById('testimonialName').textContent = t.name;
  document.getElementById('testimonialSince').textContent = 'Member since ' + t.memberSince;
  document.getElementById('testimonialCategory').textContent = t.category;
  document.getElementById('testimonialStars').innerHTML = starSVG.repeat(t.rating);
  testimonialDotsEl.innerHTML = testimonials.map((_, i) =>
    `<button class="testimonial-dot ${i === testimonialIndex ? 'active' : ''}" data-i="${i}" aria-label="Go to testimonial ${i+1}"></button>`
  ).join('');
}

testimonialDotsEl.addEventListener('click', (e) => {
  const dot = e.target.closest('.testimonial-dot');
  if (!dot) return;
  testimonialIndex = parseInt(dot.dataset.i);
  renderTestimonial();
});
document.getElementById('testimonialPrev').addEventListener('click', () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});
document.getElementById('testimonialNext').addEventListener('click', () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
});
renderTestimonial();
setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
}, 8000);

// ===================== GALLERY & LIGHTBOX =====================
const galleryGrid = document.getElementById('galleryGrid');
galleryGrid.innerHTML = galleryImages.map((img, i) => `
  <div class="gallery-item" data-i="${i}">
    <img src="${img.src}" alt="${img.caption}" loading="lazy">
    <div class="gallery-overlay"><span>${img.tag}</span></div>
  </div>
`).join('');

const lightbox = document.getElementById('lightbox');
let lightboxIndex = 0;

function openLightbox(i) {
  lightboxIndex = i;
  renderLightbox();
  lightbox.classList.add('open');
}
function renderLightbox() {
  const img = galleryImages[lightboxIndex];
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightboxImg').alt = img.caption;
  document.getElementById('lightboxCaption').textContent = img.caption;
  document.getElementById('lightboxTag').textContent = img.tag;
  document.getElementById('lightboxCounter').textContent = `IMAGE ${lightboxIndex + 1} OF ${galleryImages.length}`;
}
galleryGrid.addEventListener('click', (e) => {
  const item = e.target.closest('.gallery-item');
  if (!item) return;
  openLightbox(parseInt(item.dataset.i));
});
document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('open'));
document.getElementById('lightboxPrev').addEventListener('click', () => {
  lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
  renderLightbox();
});
document.getElementById('lightboxNext').addEventListener('click', () => {
  lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
  renderLightbox();
});
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') lightbox.classList.remove('open');
  if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
});

// ===================== FAQ ACCORDION =====================
const faqList = document.getElementById('faqList');
faqList.innerHTML = faqs.map(f => `
  <div class="faq-item ${f.id === 1 ? 'open' : ''}" data-id="${f.id}">
    <button class="faq-question">
      <span>${f.question}</span>
      ${chevronSVG}
    </button>
    <div class="faq-answer" style="${f.id === 1 ? '' : 'max-height:0'}">
      <div class="faq-answer-inner">${f.answer}</div>
    </div>
  </div>
`).join('');

function setupFaqHeights() {
  document.querySelectorAll('.faq-item.open .faq-answer').forEach(el => {
    el.style.maxHeight = el.scrollHeight + 'px';
  });
}
setTimeout(setupFaqHeights, 50);

faqList.addEventListener('click', (e) => {
  const question = e.target.closest('.faq-question');
  if (!question) return;
  const item = question.closest('.faq-item');
  const answer = item.querySelector('.faq-answer');
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item').forEach(other => {
    other.classList.remove('open');
    other.querySelector('.faq-answer').style.maxHeight = '0';
  });

  if (!isOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
});

// ===================== CONTACT FORM =====================
const contactForm = document.getElementById('contactForm');
const contactFormCard = contactForm;
const contactSuccess = document.getElementById('contactSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('formName').value.trim();
  const phone = document.getElementById('formPhone').value.trim();
  const goal = document.getElementById('formGoal').value;

  if (!name || !phone) {
    alert('Please enter both your Name and Phone Number.');
    return;
  }

  document.getElementById('successName').textContent = name;
  document.getElementById('successWhatsapp').href = `https://wa.me/${WA}?text=${encodeURIComponent(`Hi Goals Gym! My name is ${name} (${phone}). I just submitted your website consultation form. My goal is ${goal}. Please secure my spot!`)}`;

  contactForm.style.display = 'none';
  contactSuccess.style.display = 'block';
});

document.getElementById('resetForm').addEventListener('click', () => {
  contactForm.reset();
  contactForm.style.display = 'flex';
  contactSuccess.style.display = 'none';
});

// ===================== FOOTER YEAR =====================
document.getElementById('footerYear').textContent = `© ${new Date().getFullYear()} GOALS GYM. ALL RIGHTS RESERVED.`;

// ===================== SMOOTH SCROLL FOR NAV LINKS =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});
