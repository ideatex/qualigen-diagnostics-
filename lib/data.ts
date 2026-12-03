
import { Activity, FileText, Heart, Bone, FlaskConical, Scan, Waves, Users, Microscope, Wind, Syringe } from 'lucide-react';

export const SITE_CONFIG = {
  name: "Qualigen Diagnostics",
  description: "Diagnostic and imaging centre on OMR, Thoraipakkam, Chennai: ultrasound, Doppler, digital X-ray, ECHO, ECG, PFT and a clinical laboratory, with home sample collection.",
  url: "https://qualigendiagnostics.in",
  parentCompany: "Kinam Medical Care Pvt. Ltd.",
  // Keep this identical to the Google Business Profile and other listings (NAP consistency).
  address: "4, Venture Park, 410, Rajiv Gandhi Salai (OMR), Chandrasekhar Avenue, Thoraipakkam, Chennai, Tamil Nadu 600097",
  addressParts: {
    streetAddress: "4, Venture Park, 410, Rajiv Gandhi Salai (OMR), Chandrasekhar Avenue, Thoraipakkam",
    locality: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600097",
    country: "IN",
  },
  geo: { latitude: 12.9341922, longitude: 80.2326784 },
  // Google Maps listing for the clinic (short link supplied by the clinic; place cid 285530357338467399).
  mapsUrl: "https://maps.app.goo.gl/ieF2rFdSMyY9tGBcA",
  phone: "+91 9962339636",
  phone2: "+91 9840498400",
  email: "info@qualigendiagnostics.in",
  workingHours: "Mon – Sat: 7:00 AM – 9:00 PM",
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "07:00", closes: "21:00" },
  whatsapp: "+919962339636",
  social: {
    instagram: "https://www.instagram.com/drdinakarankp",
    twitter: "https://x.com/Dr_Dinakaran_KP",
    facebook: "https://facebook.com/qualigendiagnostics" // Placeholder or keep as is
  }
};

/** The clinic's lead physician, used for the About page and structured data. */
export const LEAD_DOCTOR = {
  name: "Dr. K.P. Dinakaran",
  credentials: "MD (Physician)",
  description: "General physician with over 23 years of experience, MD from RSMU, Russia (2003). Leads Qualigen Diagnostics in Thoraipakkam.",
  // Personal profiles, so they belong to the doctor rather than the clinic.
  sameAs: ["https://www.instagram.com/drdinakarankp", "https://x.com/Dr_Dinakaran_KP"],
};

/**
 * Neighbourhoods within roughly 10 km of the centre, the home-collection radius.
 * Used for local copy and `areaServed`; not separate location pages.
 */
export const AREAS_SERVED = [
  "Thoraipakkam",
  "Perungudi",
  "Kandanchavadi",
  "Karapakkam",
  "Okkiyam Thuraipakkam",
  "Pallikaranai",
  "Neelankarai",
  "Sholinganallur",
  "Velachery",
];

export const PARTNERS = [
  "Star Health Insurance",
  "HDFC ERGO",
  "ICICI Lombard",
  "Religare Health",
  "Niva Bupa",
  "TATA AIG",
  "Care Health",
  "Medi Assist TPA"
];

export const SERVICE_CATEGORIES = ['Imaging', 'Heart & Lungs', 'Laboratory', 'Consultation'] as const;
export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export const SERVICES = [
  {
    slug: "ultrasound-scan",
    category: "Imaging" as ServiceCategory,
    title: "Ultrasound Scan",
    alternateNames: ["Sonography", "USG scan"],
    summary: "An ultrasound scan (sonography) uses high-frequency sound waves to make real-time pictures of organs and soft tissues. It uses no radiation, which is why it is the routine scan in pregnancy.",
    duration: "15–30 minutes for most scans",
    metaDescription: "Ultrasound scans in Thoraipakkam, Chennai: abdomen, pelvis, pregnancy (3D/4D), thyroid and more. Radiation-free, with most reports ready on the same visit.",
    shortDesc: "High-resolution 3D/4D ultrasound imaging for pregnancy, abdominal, and pelvic health.",
    longDesc: "Our state-of-the-art ultrasound technology provides crystal-clear images for accurate diagnosis. We specialize in obstetric scans (3D/4D), abdominal scans, and pelvic imaging. Our procedures are non-invasive, safe, and performed by experienced radiologists.",
    features: [
      "3D/4D Obstetric Imaging",
      "Abdominal & Pelvic Scans",
      "Thyroid & Neck Scans",
      "Musculoskeletal Imaging",
      "Scrotal & Breast Ultrasound"
    ],
    benefits: [
      "Non-invasive and radiation-free",
      "Real-time imaging for immediate analysis",
      "Safe for pregnant women and infants",
      "High diagnostic accuracy for soft tissues"
    ],
    icon: Scan,
    image: "/images/ultrasound-scan-review.jpg", 
    prep: ["Abdominal scan: fast for 6–8 hours beforehand (plain water is usually fine)", "Pelvic or early-pregnancy scan: drink 4–5 glasses of water an hour before and do not empty your bladder", "Wear loose, comfortable clothing"],
    tat: "Immediate reports for most scans",
    faqs: [
      { question: "Is ultrasound safe during pregnancy?", answer: "Yes, ultrasound uses sound waves and is completely radiation-free, making it safe for both mother and baby." },
      { question: "Do I need an appointment?", answer: "Yes, we recommend booking an appointment to avoid waiting times." },
      { question: "How long does an ultrasound scan take?", answer: "Most scans take 15–30 minutes. Detailed pregnancy scans, such as anomaly or growth scans, can take longer." },
      { question: "Can I eat before an abdominal ultrasound?", answer: "No. Fast for 6–8 hours so the gallbladder is full and there is less gas in the bowel, which gives clearer pictures. You can usually drink plain water." },
      { question: "When will I get my ultrasound report?", answer: "For most scans the report is ready shortly after the scan, during the same visit." },
      { question: "Do you tell the sex of the baby?", answer: "No. Determining or disclosing the sex of a foetus is prohibited by law in India under the PCPNDT Act." }
    ]
  },
  {
    slug: "doppler",
    category: "Imaging" as ServiceCategory,
    title: "Doppler Scan",
    alternateNames: ["Colour Doppler", "Doppler ultrasound", "Duplex scan"],
    summary: "A Doppler scan is a type of ultrasound that shows how blood flows through arteries and veins. It helps find blood clots, narrowed arteries and poor circulation, without needles or radiation.",
    duration: "20–45 minutes, depending on the blood vessels examined",
    metaDescription: "Colour Doppler scans in Thoraipakkam, Chennai: carotid, renal, arterial, venous (DVT) and pregnancy Doppler. Painless and radiation-free, with a same-day report.",
    shortDesc: "Advanced blood flow analysis to detect clots, blockages, and circulation issues.",
    longDesc: "Doppler ultrasounds measure the amount of blood flow through your arteries and veins. This is critical for detecting blood clots, poor circulation, and vascular diseases. We offer Color Doppler and Spectral Doppler services.",
    features: [
      "Carotid Doppler",
      "Renal Doppler",
      "Arterial & Venous Doppler",
      "Obstetric Doppler",
      "Scrotal Doppler"
    ],
    benefits: [
      "Detects blood clots and blockages early",
      "Evaluates blood flow to major organs",
      "Monitors fetal health during pregnancy",
      "Painless and non-invasive"
    ],
    icon: Waves,
    image: "/images/diagnostic-technology.jpg",
    prep: ["No specific preparation required for most Doppler scans", "Wear loose clothing"],
    tat: "Same day report",
    faqs: [
      { question: "Is it painful?", answer: "No, a Doppler scan is a painless, non-invasive procedure." },
      { question: "What is a Doppler scan used for?", answer: "It checks blood flow: for example, to look for a clot in a leg vein (DVT), narrowing of the carotid arteries in the neck, faulty valves in varicose veins, or blood flow to the baby in pregnancy." },
      { question: "How long does a Doppler scan take?", answer: "Usually 20–45 minutes, depending on how many blood vessels are examined." },
      { question: "Do I need to prepare for a Doppler scan?", answer: "Usually not. For a renal or abdominal Doppler you may be asked to fast for a few hours; we will tell you when you book." }
    ]
  },
  {
    slug: "digital-xray",
    category: "Imaging" as ServiceCategory,
    title: "Digital X-Ray",
    alternateNames: ["Digital radiography", "DR X-ray"],
    summary: "A digital X-ray uses a small dose of radiation to make pictures of bones, the chest and some organs. Digital systems usually need a lower dose than film X-rays, and the images are ready within minutes.",
    duration: "About 5–10 minutes",
    metaDescription: "Digital X-ray in Thoraipakkam, Chennai: chest, spine, joints, abdomen and more. Low-dose digital imaging with reports in 15–30 minutes. Walk in or book online.",
    shortDesc: "Low-radiation digital radiography for precise bone and chest imaging.",
    longDesc: "Our digital X-Ray system reduces radiation exposure while providing high-definition images instantly. Ideal for fracture detection, chest infections, and joint issues. Reports are available digitally for easy sharing with your doctor.",
    features: [
      "Chest X-Ray",
      "Spine & Joint X-Rays",
      "Abdominal X-Ray",
      "Dental & Skull X-Rays",
      "Digital Radiography (DR)"
    ],
    benefits: [
      "Significantly lower radiation dose",
      "Instant image availability",
      "High-resolution digital quality",
      "Eco-friendly (no chemical processing)"
    ],
    icon: Bone,
    image: "/images/digital-xray.jpg",
    prep: ["Remove metal objects/jewelry", "Inform technician if you are pregnant"],
    tat: "15-30 minutes",
    faqs: [
      { question: "How long does it take?", answer: "The scan itself takes only a few minutes." },
      { question: "Is a digital X-ray safe?", answer: "The radiation dose from a single X-ray is small, and digital systems usually need less than film. Tell the technician if you are, or might be, pregnant." },
      { question: "When will I get my X-ray report?", answer: "The images are ready immediately and the report is usually ready in 15–30 minutes." }
    ]
  },
  {
    slug: "echo",
    category: "Heart & Lungs" as ServiceCategory,
    title: "ECHO Test",
    alternateNames: ["Echocardiogram", "2D Echo", "Cardiac ultrasound"],
    summary: "An ECHO (echocardiogram) is an ultrasound scan of the heart. It shows the heart's chambers, valves and pumping strength, and uses no radiation.",
    duration: "Usually 20–40 minutes",
    metaDescription: "2D ECHO and colour Doppler echocardiography in Thoraipakkam, Chennai for adults and children. Checks heart valves and pumping. No fasting, same-day report.",
    shortDesc: "Detailed heart imaging to assess valve function and cardiac health.",
    longDesc: "An Echocardiogram (ECHO) uses sound waves to create pictures of your heart. It helps check for problems with the valves or chambers of your heart. Essential for monitoring heart conditions and post-cardiac care.",
    features: [
      "2D Echocardiography",
      "Color Doppler ECHO",
      "Adult & Pediatric ECHO",
      "Valve Assessment",
      "Cardiac Function Analysis"
    ],
    benefits: [
      "Comprehensive heart health assessment",
      "Detects structural heart defects",
      "Monitors heart valve function",
      "Safe and radiation-free"
    ],
    icon: Heart,
    image: "/images/echo-test.jpg",
    prep: ["No fasting required", "Take medications as usual unless advised otherwise"],
    tat: "Same day report",
    faqs: [
      { question: "What does ECHO detect?", answer: "It detects heart valve issues, muscle thickness, and pumping strength." },
      { question: "What is the difference between an ECG and an ECHO?", answer: "An ECG records the heart's electrical activity and takes a few minutes. An ECHO is an ultrasound that shows the heart's structure, valves and pumping. Doctors often order both." },
      { question: "Do I need to fast before an ECHO?", answer: "No. Eat normally and take your usual medicines unless your doctor advises otherwise." },
      { question: "How long does an ECHO take?", answer: "Usually 20–40 minutes." }
    ]
  },
  {
    slug: "ecg-test",
    category: "Heart & Lungs" as ServiceCategory,
    title: "ECG Test",
    alternateNames: ["Electrocardiogram", "EKG", "12-lead ECG"],
    summary: "An ECG (electrocardiogram) records the electrical activity of the heart through small sticky electrodes on the chest, arms and legs. It is quick and painless, and helps detect irregular heart rhythms and signs of heart strain or a heart attack.",
    duration: "5–10 minutes",
    metaDescription: "ECG test in Thoraipakkam, Chennai: digital 12-lead electrocardiogram with immediate results. Painless, no fasting, and takes about 10 minutes. Walk in or book.",
    shortDesc: "Quick and accurate heart rhythm monitoring and analysis.",
    longDesc: "Electrocardiogram (ECG) records the electrical signal from your heart to check for different heart conditions. Our digital 12-lead ECG ensures high accuracy and immediate interpretation by cardiologists.",
    features: [
      "12-Lead Digital ECG",
      "Rhythm Strip Analysis",
      "Computerized Interpretation",
      "Immediate Cardiologist Review"
    ],
    benefits: [
      "Instant detection of arrhythmia",
      "Helps detect signs of a heart attack",
      "Monitors pacemaker function",
      "Simple, quick, and painless"
    ],
    icon: Activity,
    image: "/images/ecg-test.jpg",
    prep: ["Avoid applying lotions or oils on chest", "Wear a shirt that can be easily removed"],
    tat: "Immediate",
    faqs: [
      { question: "Does it hurt?", answer: "No, ECG is completely painless and takes about 5-10 minutes." },
      { question: "Do I need to prepare for an ECG?", answer: "No fasting is needed. Avoid oil or lotion on your chest and wear a top that is easy to remove." },
      { question: "Can an ECG detect a heart attack?", answer: "An ECG can show signs of a current or past heart attack and rhythm problems, but a normal ECG does not rule out all heart disease. If you have chest pain now, call 108 or go to the nearest emergency department." }
    ]
  },
  {
    slug: "diabetology-consultation",
    category: "Consultation" as ServiceCategory,
    title: "Diabetology Consultation",
    alternateNames: ["Diabetes consultation", "Diabetologist consultation"],
    summary: "A diabetology consultation is a doctor's visit focused on diabetes: reviewing your sugar readings and HbA1c, adjusting medicines, and planning diet, exercise and checks for complications.",
    duration: "About 15–30 minutes",
    metaDescription: "Diabetes consultation in Thoraipakkam, Chennai for type 1, type 2 and gestational diabetes, with blood sugar and HbA1c tests at the same centre. Book a visit.",
    shortDesc: "Expert medical advice for diabetes management and treatment.",
    longDesc: "Our Diabetology consultation provides comprehensive care for patients with type 1, type 2, and gestational diabetes. Our experts help you manage your blood sugar levels through personalized treatment plans, lifestyle modifications, and regular monitoring.",
    features: [
      "Type 1 & Type 2 Diabetes Management",
      "Gestational Diabetes Care",
      "Diet & Lifestyle Counseling",
      "Diabetic Foot Care",
      "Continuous Glucose Monitoring"
    ],
    benefits: [
      "Expert guidance from specialists",
      "Personalized management plans",
      "Early detection of complications",
      "Improved quality of life"
    ],
    icon: Users,
    image: "/images/diabetology-consultation.jpg",
    prep: ["Bring your recent blood reports", "List of current medications", "Record of your recent blood sugar readings"],
    tat: "Immediate consultation",
    faqs: [
      { question: "Do I need to fast before the consultation?", answer: "Not unless you are also getting a fasting blood sugar test done on the same day." },
      { question: "How often should I visit?", answer: "This depends on your sugar control, usually every 3-6 months." },
      { question: "Can I get my sugar tests done at the same centre?", answer: "Yes. Fasting and post-meal blood sugar, HbA1c, kidney function and lipid tests are done in our own laboratory, so you can have your tests and consultation in one place." }
    ]
  },
  {
    slug: "pft-test",
    category: "Heart & Lungs" as ServiceCategory,
    title: "PFT Test",
    alternateNames: ["Pulmonary function test", "Lung function test", "Spirometry"],
    summary: "A PFT (pulmonary function test) measures how much air your lungs hold and how fast you can breathe it out. Spirometry, the most common PFT, involves breathing out hard into a mouthpiece and helps diagnose asthma and COPD.",
    duration: "30–45 minutes",
    metaDescription: "PFT and spirometry in Thoraipakkam, Chennai to check lung function for asthma, COPD and pre-surgery assessment. Takes 30–45 minutes, with a same-day report.",
    shortDesc: "Assessment of lung capacity and respiratory health.",
    longDesc: "Pulmonary Function Tests (PFTs) are non-invasive tests that show how well the lungs are working. They measure lung volume, capacity, rates of flow, and gas exchange. This information can help your healthcare provider diagnose and decide the treatment for certain lung disorders.",
    features: [
      "Spirometry",
      "Lung Volume Measurement",
      "Diffusion Capacity (DLCO)",
      "Exercise Stress Test",
      "Pre-operative Lung Assessment"
    ],
    benefits: [
      "Diagnoses asthma, COPD, and fibrosis",
      "Assesses the impact of smoking on lungs",
      "Monitors effectiveness of treatments",
      "Evaluates lung function before surgery"
    ],
    icon: Wind,
    image: "/images/pft-lung-function-test.jpg",
    prep: ["Avoid smoking for at least 6 hours before the test", "Do not eat a heavy meal", "Wear loose clothing"],
    tat: "Same day report",
    faqs: [
      { question: "How long does it take?", answer: "The test usually takes between 30 to 45 minutes." },
      { question: "Should I stop my inhaler before a PFT?", answer: "Your doctor may ask you to stop some inhalers for a few hours before the test. Do not stop any medicine without checking with your doctor, and tell us what you use when you book." },
      { question: "Is a PFT painful?", answer: "No. You breathe into a mouthpiece following the technician's instructions. Some people feel briefly tired or light-headed." }
    ]
  },
  {
    slug: "biochemistry-lab-tests",
    category: "Laboratory" as ServiceCategory,
    title: "Biochemistry Lab Tests",
    alternateNames: ["Blood chemistry tests", "LFT, KFT and lipid profile"],
    summary: "Biochemistry tests measure substances in your blood, such as sugar, cholesterol, liver enzymes, creatinine and electrolytes, to show how organs like the liver and kidneys are working.",
    duration: "About 5 minutes for the blood draw",
    metaDescription: "Blood tests in Thoraipakkam, Chennai: lipid profile, LFT, KFT, blood sugar and electrolytes on automated analysers. Reports in 6–8 hours. Home collection available.",
    shortDesc: "Analysis of chemical components in blood and bodily fluids.",
    longDesc: "Our biochemistry lab provides a wide range of tests to evaluate your organ functions and metabolic health. We use automated analyzers to ensure the highest level of accuracy for blood glucose, lipid profiles, liver function, and kidney function tests.",
    features: [
      "Liver Function Test (LFT)",
      "Kidney Function Test (KFT)",
      "Lipid Profile",
      "Blood Sugar Analysis",
      "Electrolyte Testing"
    ],
    benefits: [
      "Early detection of metabolic disorders",
      "Monitoring organ health",
      "High accuracy with automated systems",
      "Comprehensive health insights"
    ],
    icon: FlaskConical,
    image: "/images/biochemistry-lab-tests.jpg",
    prep: ["10-12 hours fasting for lipid profile and fasting sugar", "Avoid alcohol 24 hours before the test"],
    tat: "6-8 hours",
    faqs: [
      { question: "Why is fasting required?", answer: "Fasting ensures that food intake doesn't temporarily alter the levels of certain chemicals like glucose and cholesterol in your blood." },
      { question: "Which blood tests need fasting?", answer: "Fasting blood sugar and the lipid profile usually need 10–12 hours of fasting; plain water is allowed. Many other tests, such as HbA1c, do not need fasting. We will confirm when you book." },
      { question: "Can you collect my blood sample at home?", answer: "Yes, within about 10 km of our centre in Thoraipakkam. Call us to book a collection slot." }
    ]
  },
  {
    slug: "hormone-assay",
    category: "Laboratory" as ServiceCategory,
    title: "Hormone Assay",
    alternateNames: ["Thyroid test", "Hormone test", "Thyroid profile (T3, T4, TSH)"],
    summary: "A hormone assay is a blood test that measures hormone levels, such as thyroid hormones (T3, T4, TSH), reproductive hormones (FSH, LH, prolactin) or cortisol, to diagnose and monitor endocrine conditions.",
    duration: "About 5 minutes for the blood draw",
    metaDescription: "Thyroid profile (T3, T4, TSH), FSH, LH, prolactin, insulin and cortisol tests in Thoraipakkam, Chennai, using chemiluminescence assays. Same or next-day reports.",
    shortDesc: "Precise measurement of hormonal levels for endocrine health.",
    longDesc: "Hormone assays are specialized tests to measure the levels of hormones in your body. These are crucial for diagnosing thyroid disorders, reproductive issues, and other endocrine-related conditions. We use advanced chemiluminescence technology for precise results.",
    features: [
      "Thyroid Profile (T3, T4, TSH)",
      "Reproductive Hormones (FSH, LH, Prolactin)",
      "Diabetes Markers (Insulin, HbA1c)",
      "Adrenal Hormones (Cortisol)",
      "Growth Hormone Testing"
    ],
    benefits: [
      "Accurate diagnosis of hormonal imbalances",
      "Monitoring treatment for endocrine disorders",
      "Insights into reproductive health",
      "High sensitivity and specificity"
    ],
    icon: Syringe,
    image: "/images/hormone-assay.jpg",
    prep: ["Inform the lab about any medications you are taking", "Some tests require specific timing during the menstrual cycle"],
    tat: "Same day or next day depending on the test",
    faqs: [
      { question: "When is the best time for thyroid tests?", answer: "Usually, early morning samples are preferred for thyroid function tests." },
      { question: "Do I need to fast for a thyroid test?", answer: "Fasting is not usually needed for a thyroid profile. If you take thyroid medicine, ask your doctor whether to take it before or after the sample." },
      { question: "Why does the timing of some hormone tests matter?", answer: "Some hormones change through the day or the menstrual cycle. Cortisol is usually tested in the morning, and FSH and LH are often tested on day 2–3 of the cycle. Follow your doctor's instructions." }
    ]
  },
  {
    slug: "microbiology-testing",
    category: "Laboratory" as ServiceCategory,
    title: "Microbiology Testing",
    alternateNames: ["Culture and sensitivity test", "Urine culture", "Blood culture"],
    summary: "Microbiology tests identify the bacteria, fungi or viruses causing an infection. A culture and sensitivity test also shows which antibiotics work against the bacteria found.",
    duration: "A few minutes to collect the sample",
    metaDescription: "Culture and sensitivity tests in Thoraipakkam, Chennai: urine, blood, sputum and swab cultures, plus serology for infections. Culture reports in 48–72 hours.",
    shortDesc: "Identification of infectious agents including bacteria, viruses, and fungi.",
    longDesc: "Our microbiology department focuses on detecting and identifying infectious microorganisms. We provide culture and sensitivity tests to determine the most effective treatment for infections, ensuring targeted and efficient healthcare.",
    features: [
      "Bacterial & Fungal Culture",
      "Antibiotic Sensitivity Testing",
      "Serology for Viral Infections",
      "Sputum & Urine Analysis",
      "Blood Culture"
    ],
    benefits: [
      "Identifies the exact cause of infection",
      "Determines the most effective antibiotic",
      "Prevents antibiotic resistance",
      "Rapid detection of infectious diseases"
    ],
    icon: Microscope,
    image: "/images/microbiology-testing.jpg",
    prep: ["Follow specific instructions for sample collection (e.g., mid-stream urine)", "Inform about any ongoing antibiotic treatment"],
    tat: "48-72 hours for cultures",
    faqs: [
      { question: "Why does it take 3 days for culture reports?", answer: "Cultures require time for the bacteria or fungi to grow in a controlled environment for accurate identification." },
      { question: "Should I give the culture sample before starting antibiotics?", answer: "If possible, yes, because antibiotics can stop bacteria growing in the culture. Do not delay treatment your doctor has advised, and tell us if you are already taking antibiotics." },
      { question: "How do I collect a urine sample for culture?", answer: "Use the sterile container we give you, clean the area, and collect the middle part of the stream (a mid-stream sample). An early-morning sample is preferred." }
    ]
  },
  {
    slug: "pathology-services",
    category: "Laboratory" as ServiceCategory,
    title: "Pathology Services",
    alternateNames: ["Histopathology", "Biopsy test", "Cytology (FNAC, Pap smear)"],
    summary: "Pathology services examine tissue (biopsy) and cell samples under a microscope to diagnose diseases, including infections, inflammation and cancer.",
    duration: "Depends on the sample; FNAC sampling takes about 15–20 minutes",
    metaDescription: "Histopathology, FNAC, Pap smear and cytology in Thoraipakkam, Chennai: microscopic diagnosis of biopsy and cell samples, with histopathology reports in 3–5 days.",
    shortDesc: "Microscopic examination of tissues and cells for disease diagnosis.",
    longDesc: "Our pathology services include the examination of tissues (biopsy) and cells (cytology) to diagnose diseases, including cancer. We use high-end microscopy and staining techniques to provide accurate pathological evaluations.",
    features: [
      "Histopathology (Biopsy)",
      "Cytopathology (FNAC, Pap Smear)",
      "Hematopathology",
      "Immunohistochemistry",
      "Fluid Analysis"
    ],
    benefits: [
      "Definitive diagnosis of diseases",
      "Early cancer detection",
      "Detailed cellular analysis",
      "Guidance for surgical and medical treatment"
    ],
    icon: FileText,
    image: "/images/pathology-lab.jpg",
    prep: ["Ensure the biopsy sample is properly preserved in formalin", "Bring previous pathology reports if any"],
    tat: "3-5 days for histopathology",
    faqs: [
      { question: "What is FNAC?", answer: "Fine Needle Aspiration Cytology (FNAC) is a quick procedure to collect cells from a lump using a thin needle for diagnosis." },
      { question: "How long does a biopsy report take?", answer: "Histopathology reports usually take 3–5 days, because the tissue has to be processed, cut and stained before it is examined. Special stains or immunohistochemistry can take longer." },
      { question: "Is a Pap smear painful?", answer: "It can feel slightly uncomfortable but is usually not painful, and it takes a few minutes. Try not to book it during your period." }
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Patient",
    content: "Excellent service! The staff was very professional and the ultrasound report was explained clearly by the doctor. Highly recommended for anyone in Chennai.",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Sundaram",
    role: "Patient",
    content: "Clean facility and timely reports. I went for a digital X-ray and was done in 15 minutes. The WhatsApp report delivery is very convenient.",
    rating: 5
  },
  {
    id: 3,
    name: "Anita George",
    role: "Mother",
    content: "Took my elderly father for an ECHO and ECG. The technicians were very patient and handled him with care. Best diagnostic center in Anna Nagar.",
    rating: 5
  }
];

export const FAQ_ITEMS = [
  {
    question: "Where is Qualigen Diagnostics located?",
    answer: "We are at 4, Venture Park, 410, Rajiv Gandhi Salai (OMR), Chandrasekhar Avenue, Thoraipakkam, Chennai 600097, on the OMR stretch between Perungudi and Sholinganallur."
  },
  {
    question: "What are your opening hours?",
    answer: "Monday to Saturday, 7:00 AM to 9:00 PM. Early-morning slots suit fasting blood tests."
  },
  {
    question: "Do I need an appointment for blood tests?",
    answer: "For most blood tests, walk-ins are welcome. However, for specialized tests or to avoid waiting, booking an appointment is recommended."
  },
  {
    question: "How soon can I get my reports?",
    answer: "Most routine blood test reports are ready within 6–8 hours. ECG results are immediate, X-ray reports take 15–30 minutes, and most ultrasound reports are ready on the same visit. Cultures take 48–72 hours and biopsies 3–5 days."
  },
  {
    question: "How will I receive my reports?",
    answer: "Reports are sent to your registered WhatsApp number or email once a doctor has verified them. If you did not receive yours, you can request a copy on our Reports page."
  },
  {
    question: "Is home sample collection available?",
    answer: "Yes, we offer home sample collection within about 10 km of our centre in Thoraipakkam, including Perungudi, Karapakkam, Pallikaranai, Sholinganallur and Velachery. Please call us to book a slot."
  },
  {
    question: "Do you accept insurance?",
    answer: "We accept most major health insurance cards. Please check with our front desk for the specific list of empaneled providers."
  }
];

/**
 * Built-in articles. `content` supports a small subset of Markdown:
 * "## " and "### " headings, "- " and "1. " lists, **bold** and [links](/path).
 * Blank lines separate blocks.
 */
export const BLOG_POSTS = [
  {
    slug: "importance-of-preventive-health-checkups",
    title: "Why Preventive Health Checkups Are Vital After 40",
    excerpt: "Learn why regular screening can save lives and what tests you should prioritize as you age.",
    metaDescription: "Which health checkup tests matter after 40: lipid profile, HbA1c, blood pressure, cancer and bone screening, and how often to test.",
    date: "October 15, 2025",
    datePublished: "2025-10-15",
    relatedServices: ["biochemistry-lab-tests", "ecg-test", "hormone-assay"],
    content: `As we cross the milestone of 40, our bodies undergo significant physiological changes. Preventive health checkups become more than just a routine; they become a vital tool for long-term wellness and early disease detection.

## Why screening matters after 40

Many chronic conditions, such as hypertension, type 2 diabetes, and certain cardiovascular issues, often develop silently without obvious symptoms. Regular screening allows for early intervention, which can significantly improve treatment outcomes and even save lives.

## Which tests should you prioritise after 40?

1. **Full Lipid Profile:** To monitor cholesterol levels and heart health. See our [biochemistry lab tests](/services/biochemistry-lab-tests).
2. **Blood Sugar Monitoring (HbA1c):** For early detection of pre-diabetes or diabetes.
3. **Blood Pressure Checks:** To manage hypertension risk. An [ECG](/services/ecg-test) is often added to check the heart.
4. **Cancer Screenings:** Depending on gender and family history (e.g., Mammograms, PSA tests).
5. **Bone Density Scans:** Especially for women to monitor osteoporosis risk.

## How often should you get a checkup?

Most adults over 40 benefit from a checkup once a year, or more often if you have diabetes, high blood pressure or a strong family history. Your doctor can tell you which tests you need and how often.

At Qualigen Diagnostics, most of these tests can be done in one visit at our centre in Thoraipakkam. [Contact us](/contact) to plan a checkup that suits your age and health history.`,
    image: "/images/doctor-stethoscope.jpg"
  },
  {
    slug: "understanding-ultrasound-scans",
    title: "Understanding Ultrasound Scans: What to Expect",
    excerpt: "A complete guide to preparing for your ultrasound scan and understanding the procedure.",
    metaDescription: "What an ultrasound scan is used for, how to prepare (fasting or a full bladder), what happens during the 15–30 minute scan and when results are ready.",
    date: "September 22, 2025",
    datePublished: "2025-09-22",
    relatedServices: ["ultrasound-scan", "doppler"],
    content: `Ultrasound imaging, also known as sonography, is a safe and painless diagnostic tool that uses high-frequency sound waves to create real-time images of the inside of your body. Unlike X-rays, it does not use ionizing radiation, making it ideal for monitoring pregnancy and examining soft tissues.

## What is an ultrasound scan used for?

- Monitoring fetal development during pregnancy (3D/4D scans).
- Examining internal organs like the liver, gallbladder, kidneys, and bladder.
- Evaluating blood flow through arteries and veins ([Doppler scan](/services/doppler)).
- Guiding needle biopsies for precise tissue sampling.

## How should I prepare for an ultrasound?

Preparation varies depending on the area being scanned. For abdominal scans, you may be asked to fast for 6-8 hours. For pelvic or pregnancy scans, you might need to drink plenty of water to ensure a full bladder, which helps provide clearer images.

## What happens during the scan?

During the procedure, a trained sonographer will apply a cool gel to your skin and move a small handheld device called a transducer over the area. The process typically takes 15-30 minutes, and results are often available shortly after.

Read more about the [ultrasound scans we offer](/services/ultrasound-scan) in Thoraipakkam.`,
    image: "/images/ultrasound-scan-review.jpg"
  },
  {
    slug: "managing-diabetes-diagnosis",
    title: "Managing Diabetes: The Role of Regular Diagnostics",
    excerpt: "How regular HbA1c and blood sugar monitoring helps in effective diabetes management.",
    metaDescription: "The tests that help manage diabetes: fasting and post-meal sugar, HbA1c, kidney function, lipid profile and urine microalbumin, and why each one matters.",
    date: "August 10, 2025",
    datePublished: "2025-08-10",
    relatedServices: ["diabetology-consultation", "biochemistry-lab-tests", "hormone-assay"],
    content: `Managing diabetes effectively requires a partnership between the patient, their doctor, and reliable diagnostic monitoring. Routine testing is the cornerstone of keeping blood sugar levels within a healthy range and preventing long-term complications like nerve damage, kidney issues, or vision loss.

## Which tests help manage diabetes?

- **Fasting & Post-Prandial Blood Sugar:** Daily or weekly checks to monitor immediate glucose levels.
- **HbA1c Test:** Provides an average of your blood sugar levels over the past 2-3 months. This is the "gold standard" for long-term control.
- **Kidney Function Tests (KFT):** To monitor for early signs of diabetic nephropathy.
- **Lipid Profile:** Diabetics are at higher risk for heart disease, making cholesterol monitoring crucial.
- **Urine Microalbumin:** An early indicator of kidney stress.

## How we can help

At Qualigen Diagnostics, we use advanced automated analyzers in our [biochemistry lab](/services/biochemistry-lab-tests) to provide highly accurate reports, helping you and your physician make informed decisions about your medication, diet, and lifestyle. You can also book a [diabetology consultation](/services/diabetology-consultation) at the same centre.`,
    image: "/images/stethoscope-closeup.jpg"
  },
  {
    slug: "thyroid-health-guide",
    title: "The Ultimate Guide to Thyroid Health and Testing",
    excerpt: "Understand the symptoms of thyroid imbalance and the importance of T3, T4, and TSH tests.",
    metaDescription: "Symptoms of an underactive or overactive thyroid, what a thyroid profile (T3, T4, TSH) measures, and how to read high or low TSH results.",
    date: "July 05, 2025",
    datePublished: "2025-07-05",
    relatedServices: ["hormone-assay", "ultrasound-scan"],
    content: `The thyroid gland, though small, plays a massive role in regulating your metabolism, energy levels, and heart rate. Thyroid disorders are incredibly common, especially among women, but they are highly manageable once diagnosed correctly.

## What are the symptoms of a thyroid imbalance?

- **Hypothyroidism (Underactive):** Fatigue, weight gain, cold sensitivity, and dry skin.
- **Hyperthyroidism (Overactive):** Rapid heart rate, unexplained weight loss, anxiety, and heat sensitivity.

## What does a thyroid profile test measure?

A Thyroid Profile test typically measures three key markers: TSH (Thyroid Stimulating Hormone), T3, and T4.

- TSH is often the first marker checked; high levels usually indicate hypothyroidism, while low levels suggest hyperthyroidism.
- T3 and T4 provide a more detailed look at how the gland itself is functioning.

## Why early testing helps

Early diagnosis through a simple blood test can help resolve symptoms that are often mistaken for stress or aging. Qualigen Diagnostics provides precise [hormone assays](/services/hormone-assay) using chemiluminescence technology for reliable results. If your doctor wants to look at the gland itself, a [thyroid ultrasound](/services/ultrasound-scan) can be done at the same centre.`,
    image: "/images/hormone-assay.jpg"
  },
  {
    slug: "early-detection-cardiology",
    title: "Why Early Detection Matters in Cardiology",
    excerpt: "How routine ECG and ECHO tests can help identify heart issues before they become critical.",
    metaDescription: "How ECG, ECHO and stress tests help find heart problems early, who should be screened, and when chest pain needs emergency care instead of a test.",
    date: "June 18, 2025",
    datePublished: "2025-06-18",
    relatedServices: ["ecg-test", "echo", "doppler"],
    content: `Heart disease remains a leading cause of health issues globally, but many cardiac conditions can be managed effectively if detected early. Routine cardiac screening is essential for individuals with risk factors like high blood pressure, diabetes, smoking, or a family history of heart disease.

## Which tests check the heart?

1. **Electrocardiogram (ECG):** A quick, non-invasive test that records the electrical activity of your heart. It can detect arrhythmias (irregular heartbeats) and signs of a past or current heart attack. [About our ECG test](/services/ecg-test).
2. **Echocardiogram (ECHO):** A specialized ultrasound of the heart that allows doctors to see the heart's structure, valve function, and pumping strength in real-time. [About our ECHO test](/services/echo).
3. **Stress Test (TMT):** Evaluates how your heart performs under physical exertion. Your doctor will advise whether you need one.

## Why early detection matters

By identifying structural or electrical issues early, patients can undergo lifestyle modifications or medical treatments that significantly reduce the risk of critical events like heart failure or stroke. Our center in Thoraipakkam is equipped with digital ECG and ECHO systems for cardiac evaluation.

If you have chest pain, breathlessness or fainting right now, do not wait for a test: call 108 or go to the nearest emergency department.`,
    image: "/images/ecg-test.jpg"
  },
  {
    slug: "pathology-test-preparation",
    title: "Preparing for Your Pathology Tests: A Checklist",
    excerpt: "Essential tips on fasting, hydration, and medication before your blood or urine tests.",
    metaDescription: "How to prepare for blood and urine tests: fasting hours, water, medicines, alcohol and smoking, test timing and clean-catch urine samples.",
    date: "May 12, 2025",
    datePublished: "2025-05-12",
    relatedServices: ["biochemistry-lab-tests", "microbiology-testing", "pathology-services"],
    content: `Accurate lab results depend not just on the technology used in the lab, but also on how you prepare for the test. Following specific instructions ensures that your biological markers are measured under standardized conditions.

## Your preparation checklist

- **Fasting:** Many tests (Lipid Profile, Fasting Blood Sugar) require 8-12 hours of fasting. This means no food or drinks except plain water.
- **Hydration:** For most tests, staying well-hydrated is beneficial as it makes blood collection easier. For pelvic ultrasounds, a full bladder is specifically required.
- **Medication:** Always inform the lab technician about any regular medications or supplements you are taking, as some can interfere with specific test results.
- **Avoid Alcohol & Smoking:** It is best to avoid alcohol for 24 hours and smoking for at least 6 hours before any diagnostic procedure.
- **Timing:** Some hormone tests (like Cortisol or Prolactin) are best done at specific times of the day.
- **Urine cultures:** Give a clean, mid-stream sample, ideally before starting antibiotics. See [microbiology testing](/services/microbiology-testing).

## Not sure what your test needs?

Proper preparation is the first step toward a precise diagnosis. If you're unsure about the requirements for your specific test, [call or message us](/contact) and our team will guide you.`,
    image: "/images/pathology-lab.jpg"
  },
  {
    slug: "doppler-ultrasound-vascular-health",
    title: "The Role of Doppler Ultrasound in Vascular Health",
    excerpt: "How Doppler imaging helps in detecting blood clots and monitoring circulation in arteries and veins.",
    metaDescription: "What a Doppler ultrasound can detect, including DVT, artery narrowing, varicose veins and fetal blood flow, and how it differs from a regular ultrasound.",
    date: "April 28, 2025",
    datePublished: "2025-04-28",
    relatedServices: ["doppler", "ultrasound-scan"],
    content: `Doppler ultrasound is a specialized imaging technique that allows us to see and hear blood flowing through your blood vessels. It is a critical tool for diagnosing conditions related to the circulatory system without the need for invasive procedures or contrast dyes.

## What can a Doppler scan detect?

- **Blood Clots (DVT):** Identifying clots in the deep veins of the legs before they can travel to the lungs.
- **Arterial Blockages:** Checking for narrowing or blockages in the arteries that could lead to a stroke or heart attack.
- **Varicose Veins:** Evaluating the function of valves in the veins.
- **Fetal Health:** Monitoring blood flow to the placenta and the baby during high-risk pregnancies.

## How is it different from a regular ultrasound?

The procedure is similar to a regular [ultrasound](/services/ultrasound-scan) but uses the Doppler effect to measure the speed and direction of blood cells. It provides immediate, actionable data for vascular surgeons and general physicians alike. We offer [Colour Doppler](/services/doppler) for carotid, renal and peripheral vascular studies.`,
    image: "/images/echo-test.jpg"
  },
  {
    slug: "understanding-blood-test-results",
    title: "Understanding Your Blood Test Results: A Beginner's Guide",
    excerpt: "A simple guide to common blood test markers like hemoglobin, cholesterol, and glucose levels.",
    metaDescription: "A plain-language guide to common blood test markers: haemoglobin, LDL and HDL cholesterol, creatinine, ALT/AST and glucose, and why reference ranges vary.",
    date: "March 15, 2025",
    datePublished: "2025-03-15",
    relatedServices: ["biochemistry-lab-tests", "pathology-services"],
    content: `Receiving a lab report can sometimes feel overwhelming with all the medical jargon and numbers. While your doctor is the best person to interpret your results, understanding some common markers can help you take a more active role in your health.

## Common blood test markers explained

- **Hemoglobin (Hb):** Part of the Complete Blood Count (CBC), it indicates the oxygen-carrying capacity of your blood. Low levels may suggest anemia.
- **LDL & HDL Cholesterol:** LDL is often called "bad" cholesterol, while HDL is "good." A healthy balance is key to preventing heart disease.
- **Creatinine & BUN:** Key indicators of how well your kidneys are filtering waste from your blood.
- **ALT & AST:** Enzymes that, when elevated, can indicate stress or damage to the liver.
- **Glucose:** Measures the amount of sugar in your blood. High levels could indicate diabetes or pre-diabetes.

## Why "normal" ranges differ between labs

"Normal" ranges can vary slightly between different labs. Always look at the reference range printed on your Qualigen report and discuss any results outside it with your doctor. Learn more about our [biochemistry lab tests](/services/biochemistry-lab-tests).`,
    image: "/images/biochemistry-lab-tests.jpg"
  },
  {
    slug: "bone-density-importance",
    title: "The Importance of Bone Density Scans for Aging Adults",
    excerpt: "Why bone health screening is vital for preventing osteoporosis and fractures as we age.",
    metaDescription: "Why bone density screening matters as you age, how osteoporosis is detected with a DEXA scan, and steps that help prevent fractures.",
    date: "February 10, 2025",
    datePublished: "2025-02-10",
    relatedServices: ["digital-xray", "biochemistry-lab-tests"],
    content: `Osteoporosis is often called a "silent disease" because bone loss happens without any symptoms until a fracture occurs. As we age, our bones naturally lose density and strength, making bone health screening an essential part of geriatric and post-menopausal care.

## Why screen for bone density?

- **Early Detection:** Identify low bone mass (osteopenia) before it progresses to osteoporosis.
- **Fracture Prevention:** By knowing your risk, you can take steps like calcium supplementation, Vitamin D, and weight-bearing exercises to strengthen your bones.
- **Monitoring Treatment:** If you are already on bone-building medication, regular scans help evaluate its effectiveness.

## Which test measures bone density?

The standard test is a DEXA (dual-energy X-ray absorptiometry) scan, which reports your bone density as a T-score. A regular [X-ray](/services/digital-xray) can show fractures but is not used to measure bone density. Your doctor may also order blood tests, such as calcium and vitamin D levels. [Call us](/contact) to check which of these tests we can arrange for you.`,
    image: "/images/clinic-reception.jpg"
  }
];
