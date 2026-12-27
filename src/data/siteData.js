export const KSRCT_URL = "https://ksrct.ac.in";
export const HELP_DESK_URL = "#help-desk";

export const ksrctNav = [
  "Home", "About", "Academics", "Accreditation", "Life@KSRCT", "Admission",
  "EmpowerU", "Innovation & Startups", "Research", "Collaboration", "Outreach", "Alumni",
];

export const rptoTabs = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Training Program", path: "/training-program" },
  { label: "Enroll", path: "/enroll" },
  { label: "Student Login", path: "/student-login" },
  { label: "Infrastructure", path: "/infrastructure" },
  { label: "Organisation Chart", path: "/organisation-chart" },
  { label: "NEWS", path: "/news" },
];

export const homeSections = [
  { id: "about-us", label: "About us" },
  { id: "why-choose-us", label: "Why Choose us" },
  { id: "enroll-now", label: "Enroll now" },
  { id: "training-program", label: "About Training Program" },
  { id: "why-license", label: "Why we get license" },
  { id: "help-desk", label: "Help Desk" },
];

export const aboutUs = {
  title: "About 5 TN Air Sqn Tech NCC RPTO",
  text: [
    "The Remote Pilot Training Organisation (RPTO) established under 5 TN Air Sqn Tech NCC at K.S. Rangasamy College of Technology is India's first NCC RPTO.",
    "Authorised under the DGCA Drone Rule 2021, the organisation delivers world-class drone pilot training for NCC cadets, college students, and aspiring drone professionals.",
  ],
};

export const whyChooseUs = [
  { title: "India's First NCC RPTO", text: "Pioneering DGCA-compliant remote pilot training in an NCC and institutional environment." },
  { title: "DGCA Guidelines", text: "Training delivered strictly as per DGCA norms under the Drone Rule, 2021." },
  { title: "Certified Instructors", text: "Guidance from experienced and certified flight instructors." },
  { title: "Advanced Flight Simulators", text: "Multi-mode UAS simulator lab for safe, atmospheric condition practice." },
  { title: "Hands-on Flying Arena", text: "Extensive dedicated open flying zone equipped with small and medium category drones." },
  { title: "DGCA Remote Pilot Certificate", text: "Official 10-year validity Remote Pilot Certificate awarded upon completion." },
];

export const trainingSteps = [
  {
    "title": "Theory Classes & Ground Training",
    "text": "DGCA rules and regulations, principles of flight, fixed-wing / rotary-wing operation and basic UAS introduction. Hands-on UAS handling, assembly, maintenance and Ground Control Station (GCS) training.",
    "topics": [
      "Drone Rule, 2021 & DGCA regulations",
      "Airspace awareness & Digital Sky",
      "Principles of flight",
      "Fixed-wing & rotary-wing operations",
      "Basic meteorology",
      "Emergency procedures",
      "Drone assembly & disassembly",
      "Maintenance & battery handling",
      "Ground Control Station (GCS)",
      "Flight planning",
      "Pre-flight inspection",
      "Flight logging"
    ]
  },
  {
    "title": "Simulator Training",
    "text": "UAS flight training on simulators across multiple modes and simulated weather conditions.",
    "topics": [
      "Basic flight controls",
      "Multiple flight modes",
      "Simulated wind & weather",
      "Normal & emergency procedures"
    ]
  },
  {
    "title": "UAS Flight Training",
    "text": "Pre-flight checks, instructor-accompanied flying, flight manoeuvres, take-off and landing.",
    "topics": [
      "Pre-flight checks",
      "Instructor-accompanied flying (dual transmitter)",
      "Take-off, hover & landing",
      "Flight manoeuvres",
      "Emergency handling",
      "Final skill test"
    ]
  }
];

export const licenseReasons = [
  { no: "01", title: "Drone Rule", text: 'Remote Pilot Certificate is Mandatory with Immediate effect for flying all drones except nano under new "Drone Rule 2021".', theme: "peach" },
  { no: "02", title: "Penalty", text: "A Penalty of Rs.25,000 Shall be levied on a person flying without a remote pilot license under sub-rule (6) of rule 29 of Drone Rule.", theme: "blue" },
  { no: "03", title: "Apply Eligibility", text: "18 years of age and above & shall have passed 10th class or its equivalent examination.", theme: "pink" },
  { no: "04", title: "License Validity", text: "DGCA - approved RPL Validity (Maximum of 10 years under Drone Rule 2021).", theme: "yellow" },
];

export const programOverview = [
  { label: "Duration", value: "5 to 7 Days" },
  { label: "Eligibility", value: "18 - 65 years, 10th pass" },
  { label: "Certification", value: "DGCA Remote Pilot Certificate" },
  { label: "Validity", value: "Up to 10 years" },
];

export const courseCategories = [
  { title: "Small Category", weight: "Up to 5 kg", text: "Complete ground, simulator, and flight training for small category multirotor and hybrid drones." },
  { title: "Medium Category", weight: "Upto 25 kg + payload", text: "Advanced training for heavy-lift agricultural, surveillance, and industrial payload drones." },
  { title: "Small & Medium Category", weight: "Combined course", text: "Dual-certification program covering comprehensive small and medium category operations." },
];

export const classOptions = [
  "Small Category Drone Pilot Training",
  "Medium Category Drone Pilot Training",
  "Small & Medium Category Drone Pilot Training",
];

export const genderOptions = ["Male", "Female", "Other"];
export const whenJoinOptions = ["Immediately", "Next Month", "Just Enquiry"];
export const qualificationOptions = ["10th / SSLC", "12th / HSC", "Diploma", "Undergraduate (UG)", "Postgraduate (PG)", "Other"];
export const hostelOptions = ["No", "Yes"];

export const enrollSteps = [
  { title: "Check Eligibility", text: "18 - 65 years and passed 10th class or equivalent." },
  { title: "Submit the Form", text: "Fill in the enrollment form with your details." },
  { title: "Verification", text: "Our team will contact you to verify documents and confirm your batch." },
  { title: "Start Training", text: "Attend theory, simulator and flying sessions to earn your certificate." },
];

export const requiredDocuments = [
  "Original Passport (Not Mandatory)",
  "Original Passport size photograph",
  "Original Aadhar ID",
  "Original ID proof (PAN Card / Voter ID / Driving License)",
  "Original 10th Pass certificate/mark sheet",
  "Original Higher Qualification certificate",
];

export const aboutPage = {
  intro: {
    title: "Who We Are",
    text: [
      "The KSRCT Remote Pilot Training Organisation (RPTO) is a landmark initiative established under the 5 TN Air Sqn Tech NCC at K.S. Rangasamy College of Technology, Tiruchengode.",
      "As India's first NCC-affiliated RPTO, it brings together military aviation discipline, certified instructors, state-of-the-art simulators, and hands-on flight arenas to nurture qualified drone pilots."
    ],
  },
  vision: "To establish a national benchmark in drone aviation education and empower youth and NCC cadets with industry-ready remote piloting capabilities.",
  mission: [
    "Provide DGCA-certified UAS flight training with strict adherence to aviation safety.",
    "Equip cadets and citizens with cutting-edge simulator practice and field expertise.",
    "Support national initiatives in drone technology across surveillance, agriculture, and industry."
  ],
  parents: [
    {
      title: "K.S.Rangasamy College of Technology",
      text: "Autonomous institution affiliated with Anna University, providing world-class infrastructure and educational support.",
      link: { label: "Visit KSRCT", href: KSRCT_URL },
    },
    {
      title: "5 TN Air Sqn Tech NCC",
      text: "Premier Air Wing NCC technical squadron committed to leadership, aviation spirit, and specialized technical training.",
    },
  ],
};

export const infrastructureFacilities = [
  {
    title: "Advanced UAS Flight Simulator Lab",
    tag: "Simulation & VR",
    desc: "Equipped with DGCA-compliant flight simulators with dual transmitter controllers, realistic flight physics, multi-rotor & fixed-wing configurations, and dynamic weather/emergency condition simulation.",
    specs: ["Dedicated workstation pods", "Wind & turbulence physics modeling", "Emergency fail-safe practice", "Multi-mode transmitter setups"]
  },
  {
    title: "Dedicated Drone Airfield & Flying Arena",
    tag: "Flight Operations",
    desc: "An extensive, secure open-air flight zone within the KSRCT campus compliant with DGCA airspace radius buffers, geo-fencing, and pre-marked landing/take-off pads.",
    specs: ["Geo-fenced flight perimeters", "Clear line-of-sight flying arena", "Precision takeoff & landing pads", "Dual-pilot transmitter link area"]
  },
  {
    title: "RPAS Assembly & Maintenance Workshop",
    tag: "Technical & Hardware",
    desc: "Specialized maintenance and testing facility for drone assembly, propeller balancing, ESC calibration, avionics diagnostics, and fire-safe LiPo battery charging stations.",
    specs: ["LiPo battery safety bunker", "Hardware assembly benches", "Avionics diagnostic stations", "Ground Control Station (GCS) racks"]
  },
  {
    title: "Aviation Ground School Classrooms",
    tag: "Theory & Regulations",
    desc: "Smart multimedia classrooms dedicated to ground lectures covering DGCA UAS Rules 2021, airspace classification, meteorology, air traffic principles, and flight planning.",
    specs: ["Smart interactive projection", "Airspace & Digital Sky terminals", "Pre-flight briefing room", "Capacity for 40+ trainees"]
  },
  {
    title: "Type-Certified Training RPAS Fleet",
    tag: "Aircraft Fleet",
    desc: "A fleet of DGCA type-certified small and medium category drones equipped with fail-safe return-to-home (RTH), obstacle avoidance, and telemetry monitoring.",
    specs: ["Small category multirotors (<25kg)", "Medium category utility platforms", "Dual-camera & payload sensors", "Real-time telemetry link"]
  },
  {
    title: "Weather & Flight Monitoring Station",
    tag: "Safety & Meteorology",
    desc: "On-site meteorological monitoring equipment including anemometers, barometers, and Digital Sky live airspace clearance terminal for safe flight authorization.",
    specs: ["Live wind-speed monitoring", "Barometric & weather station", "Digital Sky flight logging", "First-aid & safety stations"]
  }
];

export const officialOrgData = {
  header: {
    institution: "K.S.RANGASAMY COLLEGE OF TECHNOLOGY",
    sub: "Autonomous | Tiruchengode",
    unit: "5 TN AIR SQN NCC  (RPTO202600136)",
    org: "Remote Pilot Training Organisation (RPTO)",
    tag: "(India's First NCC RPTO)"
  },
  hoo: {
    role: "HEAD OF ORGANISATION (HOO) / DIRECTOR",
    name: "Wg Cdr Kalaiselvan M R",
    image: "/images/org-hoo.jpg",
    initials: "KM"
  },
  accountableManager: {
    role: "ACCOUNTABLE MANAGER",
    name: "Hari Prasadh Sekar",
    image: "/images/org-am.jpg",
    initials: "HP"
  },
  adminStaff: {
    role: "ADMIN STAFF",
    name: "Sqn Ldr Sadasivam V R",
    image: "/images/org-admin.jpg",
    initials: "SS"
  },
  rpisHeader: {
    title: "RPIs",
    sub: "REMOTE PILOT INSTRUCTORS"
  },
  rpis: [
    {
      role: "REMOTE PILOT INSTRUCTOR",
      name: "Gp Capt Anil Kumar Tiwari",
      image: "/images/org-rpi-1.jpg",
      initials: "AT"
    },
    {
      role: "REMOTE PILOT INSTRUCTOR",
      name: "Fg Offr Sacithraa R",
      image: "/images/org-rpi-2.jpg",
      initials: "SR"
    },
    {
      role: "REMOTE PILOT INSTRUCTOR",
      name: "Aditi Gupta",
      image: "/images/org-rpi-3.jpg",
      initials: "AG"
    }
  ]
};

export const portalFeatures = [
  "View your training schedule",
  "Track your training progress",
  "Access study materials",
  "Download certificates & announcements",
];

export const footerContact = {
  emails: ["office@ksrct.ac.in", "info@ksrct.ac.in"],
  phone: "+91 98949 53153",
  phoneHref: "+91 98949 53153",
  fax: "04288 - 274745",
  address: "K.S.Rangasamy College of Technology, KSR Kalvi Nagar, Tiruchengode - 637 215, Tamil Nadu, India.",
};

export const footerColumns = [
  {
    title: "Quick Links",
    links: rptoTabs.map((t) => ({ label: t.label === "NEWS" ? "News" : t.label, to: t.path })),
  },
  {
    title: "Courses",
    links: courseCategories.map((c) => ({ label: c.title, to: "/training-program" })),
  },
  {
    title: "Resources",
    links: [
      { label: "Civil Aviation Requirements", href: "#" },
      { label: "DGCA RPAS Guidance Manual", href: "#" },
      { label: "UAS Rules, 2021", href: "#" },
      { label: "Do's & Don'ts", href: "#" },
      { label: "Help Desk", href: "#help-desk" },
    ],
  },
];