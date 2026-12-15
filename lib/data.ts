export const siteConfig = {
  name: "Jaipur Cardiac & Physio Centre",
  doctor: "Dr. Raghvendra Choudhary",
  tagline: "Expert Cardiac Care You Can Trust",
  description:
    "Jaipur's leading cardiologist with 25+ years of experience, 15,000+ cardiac cases, and 15,000+ successful angioplasties. DM Cardiology from SMS Medical College.",
  phone1: "+91 8107667788",
  phone2: "+91 9782018080",
  email: "jaipurcardiaccentre@gmail.com",
  address: "52 Janak Marg, Hanuman Nagar Extension, Jaipur, Rajasthan 302012",
  hours: {
    weekdays: "8:00 AM – 10:00 PM",
    saturday: "8:00 AM – 10:00 PM",
    sunday: "8:00 AM – 10:00 PM",
  },
  stats: [
    { value: "25+", label: "Years Experience" },
    { value: "15,000+", label: "Cardiac Cases" },
    { value: "15,000+", label: "Angioplasties" },
  ],
  social: {
    whatsapp: "918107667788",
  },
};

export const services = [
  {
    id: "coronary-angioplasty",
    icon: "Heart",
    title: "Coronary Angioplasty (PCI)",
    shortDesc: "Advanced balloon & stent procedures to open blocked arteries.",
    description:
      "Percutaneous Coronary Intervention (PCI) is a minimally invasive procedure to treat narrowed or blocked coronary arteries. Dr. Choudhary has performed 15,000+ angioplasties. Call the doctor to arrange angioplasty.",
    price: "Contact for Pricing",
    badge: "15,000+ Done",
  },
  {
    id: "coronary-angiography",
    icon: "Activity",
    title: "Coronary Angiography",
    shortDesc: "Precise X-ray imaging to diagnose coronary artery disease.",
    description:
      "A diagnostic procedure using contrast dye and X-rays to visualise the coronary arteries and detect blockages. Quick, safe and performed under local anaesthesia.",
    price: "Contact for Pricing",
    badge: "Gold Standard",
  },
  {
    id: "ecg",
    icon: "Activity",
    title: "ECG (Electrocardiogram)",
    shortDesc: "Quick recording of the heart's electrical activity.",
    description:
      "A quick, painless ECG records the heart's rate and rhythm and can indicate heart muscle damage, medicine or pacemaker effects, and chamber size. Done at the clinic.",
    price: "Contact for Pricing",
    badge: "Quick Test",
    link: "/services/ecg-test",
  },
  {
    id: "echocardiography",
    icon: "Waves",
    title: "Echocardiography",
    shortDesc: "Ultrasound imaging for real-time heart function assessment.",
    description:
      "2D/3D Echo and Doppler studies to assess heart valves, pumping function, and structural abnormalities. Available as routine, stress echo and transesophageal echo (TEE).",
    price: "₹1,500 – ₹4,000",
    badge: "Non-invasive",
    link: "/services/2d-echo",
  },
  {
    id: "stress-testing",
    icon: "TrendingUp",
    title: "Stress Testing (TMT)",
    shortDesc: "Treadmill test to detect hidden heart disease under exertion.",
    description:
      "Treadmill stress testing (TMT) identifies exercise-induced cardiac abnormalities, making it essential for diagnosing stable angina and evaluating treatment efficacy.",
    price: "₹1,200 – ₹2,000",
    badge: "Preventive",
    link: "/services/tmt-test",
  },
  {
    id: "holter-monitoring",
    icon: "Radio",
    title: "Holter Monitoring",
    shortDesc: "24–72 hour ambulatory ECG for arrhythmia detection.",
    description:
      "Continuous ECG recording worn by the patient for 24–72 hours to capture intermittent palpitations, arrhythmias and conduction disturbances not seen on a resting ECG.",
    price: "₹2,000 – ₹3,500",
    badge: "Ambulatory",
    link: "/services/holter-monitoring",
  },
  {
    id: "pacemaker",
    icon: "Zap",
    title: "Pacemaker Implantation",
    shortDesc: "Permanent & temporary pacemakers for bradyarrhythmias.",
    description:
      "Implantation of single, dual and biventricular pacemakers for slow heart rhythms. Dr. Choudhary performs device implantation including cardiac resynchronisation therapy (CRT).",
    price: "Contact for Pricing",
    badge: "Specialised",
  },
  {
    id: "heart-failure",
    icon: "Shield",
    title: "Heart Failure Management",
    shortDesc: "Comprehensive care for acute and chronic heart failure.",
    description:
      "Integrated management of heart failure including device therapy (ICD, CRT), medical optimisation, dietary counselling and structured follow-up programmes.",
    price: "Consultation ₹500",
    badge: "Comprehensive",
  },
  {
    id: "preventive-cardiology",
    icon: "CheckCircle",
    title: "Preventive Cardiology",
    shortDesc: "Risk assessment and lifestyle programmes to prevent heart disease.",
    description:
      "Complete cardiovascular risk profiling, lipid management, hypertension control, diabetes-cardiac interface, and personalised prevention plans for high-risk individuals and families.",
    price: "₹500 – ₹1,500",
    badge: "Wellness",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Pradeep Chaudhary",
    rating: 5,
    text: "My relative had a major heart attack, kidney failure, and very low BP. In Sikar doctors had given up hope, but Dr. Raghvendra Choudhary in Jaipur took charge, inserted a stent, managed with IABP, and saved her life. Within days her condition improved and she is now healthy. Truly grateful to him for his timely treatment and care.",
    source: "Google review",
  },
  {
    id: 2,
    name: "Shashi Jaykar",
    rating: 5,
    text: "Jaipur Cardiac and Physio Center offers excellent cardiac and physiotherapy services with well-maintained facilities and supportive staff. Dr. Raghvendra Chaudhary stands out for his calm nature, clear guidance, and genuine care for his patients - highly trustworthy and experienced in heart care.",
    source: "Google review",
  },
  {
    id: 3,
    name: "deshraj bijarniya",
    rating: 5,
    text: "Your clinic in Hanuman Nagar is very good for heart patients and your services are also very good sir.",
    source: "Google review",
  },
  {
    id: 4,
    name: "Lord' Xerxes",
    rating: 5,
    text: "One of the best cardiologist in jaipur. Well mannered staff and good atmosphere.",
    source: "Google review",
  },
  {
    id: 5,
    name: "Sandy Jat",
    rating: 5,
    text: "All services available. overall great experience.",
    source: "Google review",
  },
  {
    id: 6,
    name: "Pankaj Sharma",
    rating: 5,
    text: "Best cardiologist in jaipur.",
    source: "Google review",
  },
];


export const blogPosts = [
  {
    id: "warning-signs-heart-attack",
    relatedLink: { href: "/services/ecg-test", label: "ECG test at the clinic" },
    title: "10 Warning Signs of a Heart Attack You Should Never Ignore",
    excerpt:
      "Many people survive heart attacks because they recognised the signs early. Learn the classic and subtle symptoms that demand immediate medical attention.",
    category: "Heart Attack",
    date: "June 10, 2024",
    readTime: "5 min read",
    content: `A heart attack occurs when blood flow to part of the heart is blocked. Time is critical — every minute counts. Here are the key warning signs:\n\n**Classic Symptoms**\n- Chest pain, pressure, tightness or squeezing (lasting more than a few minutes)\n- Pain radiating to left arm, jaw, neck or back\n- Shortness of breath\n- Cold sweats, nausea or lightheadedness\n\n**Subtle Symptoms (often missed)**\n- Unusual fatigue, especially in women\n- Indigestion or heartburn that doesn't resolve\n- Jaw or tooth pain with no dental cause\n- Anxiety or feeling of "impending doom"\n\nIf you or someone around you experiences these symptoms, call emergency services immediately. Do not drive yourself to hospital. Chew an aspirin (325 mg) if available and not allergic. Early treatment saves lives and preserves heart muscle.`,
  },
  {
    id: "angioplasty-vs-bypass",
    relatedLink: { href: "/services", label: "Angiography and angioplasty at the clinic" },
    title: "Angioplasty vs Bypass Surgery: Which is Right for You?",
    excerpt:
      "Both procedures treat blocked coronary arteries but differ in approach, recovery and outcomes. Dr. Choudhary explains how the decision is made.",
    category: "Procedures",
    date: "May 22, 2024",
    readTime: "7 min read",
    content: `Two of the most common treatments for blocked coronary arteries are angioplasty (PCI) and coronary artery bypass graft surgery (CABG). Here's how they compare:\n\n**Angioplasty (PCI)**\n- Minimally invasive, performed via a small puncture in the wrist or groin\n- Balloon inflates to open the artery; a stent is placed to keep it open\n- Recovery: 1–2 days hospital stay, return to work in 1 week\n- Best for: 1–2 vessel disease, suitable anatomy\n\n**Bypass Surgery (CABG)**\n- Open-heart surgery using blood vessel grafts to reroute blood around blockages\n- Recovery: 5–7 days hospital, 6–8 weeks total\n- Best for: Complex 3-vessel disease, left main disease, diabetes with multi-vessel disease\n\n**How the Decision is Made**\nWe use a scoring system called the SYNTAX score to determine the complexity of blockages. Both a cardiologist and a cardiac surgeon review the angiogram together (Heart Team approach) to recommend the safest, most effective option for each patient.`,
  },
  {
    id: "cholesterol-heart-disease",
    relatedLink: { href: "/services", label: "Preventive cardiology at the clinic" },
    title: "Cholesterol and Heart Disease: What Your Numbers Actually Mean",
    excerpt:
      "Not all cholesterol is harmful. Understanding LDL, HDL and triglycerides can help you take control of your cardiac risk before it becomes a crisis.",
    category: "Prevention",
    date: "April 15, 2024",
    readTime: "6 min read",
    content: `Cholesterol is a waxy substance found in every cell of your body. It's essential for producing hormones and vitamin D — but in excess, it can cause serious heart disease.\n\n**Understanding Your Lipid Panel**\n- **LDL (Bad Cholesterol)**: Deposits in artery walls, causing plaques. Target: <100 mg/dL (or <70 for very high risk)\n- **HDL (Good Cholesterol)**: Carries cholesterol away from arteries. Target: >40 (men), >50 (women)\n- **Triglycerides**: Fat in blood. Target: <150 mg/dL\n- **Total Cholesterol**: Target: <200 mg/dL\n\n**Lifestyle Changes That Help**\n- Replace saturated fats with unsaturated fats (olive oil, nuts)\n- Increase dietary fibre (oats, vegetables, fruits)\n- Exercise 150 minutes per week\n- Quit smoking — it lowers HDL\n- Limit alcohol\n\n**When Medication is Needed**\nIf lifestyle changes aren't enough, statins are the gold standard — safe, effective and proven to reduce cardiac events by 25–35%. Don't be afraid of medication if your doctor recommends it.`,
  },
  {
    id: "hypertension-silent-killer",
    relatedLink: { href: "/services", label: "Heart tests and services at the clinic" },
    title: "Hypertension: The Silent Killer Living in Your Heart",
    excerpt:
      "High blood pressure often has no symptoms until it causes a stroke or heart attack. Here's everything you need to know about detecting and controlling it.",
    category: "Prevention",
    date: "March 5, 2024",
    readTime: "5 min read",
    content: `Hypertension (high blood pressure) affects 1 in 3 adults in India and is the leading cause of stroke, heart attack and kidney failure. Yet most people with hypertension feel perfectly fine — until a catastrophic event occurs.\n\n**What is Normal?**\n- Normal: Below 120/80 mmHg\n- Elevated: 120–129/<80\n- Stage 1 Hypertension: 130–139 / 80–89\n- Stage 2 Hypertension: ≥140 / ≥90\n- Hypertensive Crisis: ≥180/120 (emergency)\n\n**Why It Damages the Heart**\nChronic high pressure forces the heart to work harder, leading to thickening of heart muscle (LVH), weakening of the aorta, and accelerated atherosclerosis in coronary arteries.\n\n**Control Strategies**\n- Reduce salt intake to <5 g/day\n- DASH diet (fruits, vegetables, low-fat dairy)\n- Regular aerobic exercise\n- Stress management (yoga, meditation)\n- Medications as prescribed — never stop without consulting your doctor`,
  },
  {
    id: "young-heart-attacks-india",
    relatedLink: { href: "/services/tmt-test", label: "TMT (treadmill test) at the clinic" },
    title: "Why Are Young Indians Having More Heart Attacks?",
    excerpt:
      "India is seeing a surge in heart attacks among people aged 25–45. Dr. Choudhary discusses the alarming trend and what young professionals can do.",
    category: "Awareness",
    date: "February 1, 2024",
    readTime: "6 min read",
    content: `India has witnessed a troubling rise in heart attacks among young adults — a phenomenon that cardiologists across the country are deeply concerned about.\n\n**Why the Increase?**\n- **Sedentary lifestyle**: Office jobs, long commutes, minimal physical activity\n- **Unhealthy diet**: Fast food, refined carbohydrates, excess sugar and trans fats\n- **Chronic stress**: Work pressure, financial stress, sleep deprivation\n- **Smoking**: High prevalence among young Indian males\n- **Undetected risk factors**: Undiagnosed hypertension, diabetes and high cholesterol\n- **Genetic predisposition**: South Asians have a higher baseline cardiac risk\n\n**Warning Signs for Young People**\nYoung patients often dismiss symptoms as "just stress" or acidity. Any chest discomfort, unexplained breathlessness, palpitations or family history of early heart disease warrants a cardiac evaluation.\n\n**What You Can Do**\n- Get a cardiac health check-up from age 25 if you have risk factors\n- Quit smoking immediately\n- Move for at least 30 minutes every day\n- Prioritise sleep (7–8 hours)\n- Manage stress with structured relaxation techniques`,
  },
];

export const doctorProfile = {
  name: "Dr. Raghvendra Choudhary",
  title: "Senior Interventional Cardiologist",
  qualifications: ["MBBS", "MD (Medicine)", "DM Cardiology"],
  institution: "SMS Medical College, Jaipur",
  experience: "25+ Years",
  bio: "Dr. Raghvendra Choudhary is one of Rajasthan's most experienced interventional cardiologists, with over 25 years of dedicated practice in cardiac care. Having trained at the prestigious SMS Medical College, Jaipur, he has built a reputation for clinical excellence, patient-centred care, and outstanding procedural outcomes.",
  bio2:
    "Over his illustrious career, Dr. Choudhary has treated more than 15,000 cardiac cases and performed over 15,000 coronary angioplasties — a testament to his skill and the trust patients across Rajasthan place in him. He is known for his calm demeanour, clear communication, and commitment to making advanced cardiac care accessible.",
  expertise: [
    "Interventional Cardiology",
    "Complex PCI & Angioplasty",
    "Heart Failure Management",
    "Pacemaker & Device Implantation",
    "Preventive Cardiology",
    "Echocardiography",
  ],
  achievements: [
    "15,000+ Coronary Angioplasties Performed",
    "25+ Years of Continuous Practice",
    "DM Cardiology – SMS Medical College",
    "15,000+ Cardiac Cases Managed",
    "Pioneer of Advanced PCI in Rajasthan",
  ],
  timeline: [
    { year: "1999", event: "MBBS – SMS Medical College, Jaipur" },
    { year: "2002", event: "MD Medicine – SMS Medical College, Jaipur" },
    { year: "2005", event: "DM Cardiology – SMS Medical College, Jaipur" },
    { year: "2005", event: "Founded Jaipur Cardiac & Physio Centre" },
    { year: "Milestone", event: "15,000+ Angioplasties Performed" },
  ],
};

// ── Heart Conditions We Treat (icon grid) ──
export const conditionsTreated = [
  { icon: "HeartPulse", title: "Coronary Artery Disease (CAD)" },
  { icon: "HeartCrack", title: "Heart Failure" },
  { icon: "Activity", title: "Arrhythmias" },
  { icon: "Gauge", title: "Hypertension" },
  { icon: "Heart", title: "Valvular Heart Disease" },
  { icon: "Droplet", title: "High Cholesterol & Lipids" },
];

// ── Diagnostics & Tests ──
export const diagnosticsList = [
  "ECG (Electrocardiogram)",
  "Echocardiography (2D Echo & Doppler)",
  "Treadmill Test (TMT / Stress Test)",
  "Holter Monitoring (24–72 hr ECG)",
  "Stress Echocardiography",
  "Coronary Angiography",
  "CT Angiography",
  "Cardiac MRI",
];

// ── Treatment Options ──
export const treatmentsList = [
  "Medications & Cardiac Care Plans",
  "Angioplasty & Stenting (PCI)",
  "Pacemaker Implantation",
  "CRT (Cardiac Resynchronization Therapy)",
  "CRT-D (CRT with Defibrillator)",
  "ICD (Implantable Cardioverter Defibrillator)",
  "Pacemaker Follow-up & Device Clinic",
  "Minimally Invasive Procedures",
];

// ── Procedure Gallery — click to view larger photo ──
// To add real photos: place images in /public/procedures/ and update the `image` field
// e.g. image: "/procedures/angioplasty.jpg"
export const procedureGallery = [
  {
    id: "cath-lab",
    title: "State-of-the-Art Cath Lab",
    category: "Facility",
    image: "/procedures/cath-lab.jpg",
    description:
      "Our advanced catheterisation laboratory is equipped with the latest imaging technology for precise diagnosis and intervention — the same standard found in major metro hospitals, now in Jaipur.",
  },
  {
    id: "angioplasty",
    title: "Coronary Angioplasty (PCI)",
    category: "Procedure",
    image: "/procedures/angioplasty.jpg",
    description:
      "A minimally invasive procedure where a balloon catheter is used to open blocked arteries, followed by stent placement to restore healthy blood flow to the heart.",
  },
  {
    id: "echocardiography",
    title: "Echocardiography",
    category: "Diagnostic",
    image: "/procedures/echocardiography.jpg",
    description:
      "Real-time ultrasound imaging of the heart's chambers, valves and pumping function — completely non-invasive and essential for most cardiac evaluations.",
  },
  {
    id: "pacemaker",
    title: "Pacemaker Implantation",
    category: "Procedure",
    image: "/procedures/pacemaker.jpg",
    description:
      "Small device implantation under local anaesthesia to regulate slow or irregular heart rhythms, restoring normal activity levels within days.",
  },
  {
    id: "tmt",
    title: "Treadmill Stress Test (TMT)",
    category: "Diagnostic",
    image: "/procedures/tmt.jpg",
    description:
      "A supervised exercise test that reveals how your heart performs under exertion — used to detect hidden coronary artery disease.",
  },
  {
    id: "holter",
    title: "Holter Monitoring",
    category: "Diagnostic",
    image: "/procedures/holter.jpg",
    description:
      "A portable ECG device worn for 24–72 hours to capture intermittent palpitations and arrhythmias that a resting ECG might miss.",
  },
];

// ── Educational Videos ──
// To add a video: place your video file in /public/videos/ (e.g. heart-attack-signs.mp4)
// and an optional thumbnail/poster image in /public/videos/thumbnails/ (e.g. heart-attack-signs.jpg)
// Then set `src` (and optionally `poster`) below. Leave `src` empty for a "coming soon" card.
export const videos = [
  {
    id: "heart-attack-signs",
    title: "When Should You Get Your Heart Checked?",
    description: "Dr. Choudhary explains the right time to see a cardiologist — before it's an emergency.",
    src: "https://youtu.be/6DTWBxE8-2k",
    poster: "",
  },
  {
    id: "chest-pain-vs-gas",
    title: "Chest Pain or Gas? How to Tell the Difference",
    description: "Most heart attack survivors thought it was just gas. Dr. Choudhary explains the critical signs that separate cardiac pain from indigestion.",
    src: "https://youtu.be/FNRacn5I3sE",
    poster: "",
  },
];

// ── Lifestyle & Prevention (3-column section) ──
export const lifestyleCategories = [
  {
    title: "Preventive Cardiology",
    icon: "ShieldCheck",
    color: "green",
    description: "Prevention is better than cure. Take control of your heart health.",
    items: [
      "Regular Health Checkups",
      "Manage Blood Pressure",
      "Control Cholesterol",
      "Diabetes Management",
      "Quit Smoking",
      "Stress Management",
    ],
  },
  {
    title: "Healthy Lifestyle",
    icon: "Footprints",
    color: "blue",
    description: "Simple lifestyle changes for a stronger heart.",
    items: [
      "Regular Exercise",
      "Maintain Healthy Weight",
      "Adequate Sleep",
      "Stay Hydrated",
      "Limit Alcohol",
      "Reduce Stress",
    ],
  },
  {
    title: "Dietary Advice",
    icon: "Apple",
    color: "orange",
    description: "Eat right for a healthy heart. Balanced diet, better life.",
    items: [
      "Eat More Fruits & Vegetables",
      "Whole Grains & Nuts",
      "Healthy Fats (Omega-3)",
      "Limit Salt & Sugar",
      "Avoid Trans Fats",
      "Stay Hydrated",
    ],
  },
];
