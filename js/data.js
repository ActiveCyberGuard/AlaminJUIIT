/* =====================================================
   data.js — all editable content of the portfolio.
   Image paths are RELATIVE (e.g. "images/al.png") so the
   site works on GitHub Pages in any repo/sub-folder.
   File names are CASE-SENSITIVE on GitHub.
   ===================================================== */
/* ===================== EDIT YOUR DATA HERE ===================== */
const CV_URL = "https://drive.google.com/file/d/1b1qHgx_qk14aggQaBlq5cEwaioMDWHIJ/view?usp=sharing";
const CV_DOWNLOAD_URL = "https://drive.google.com/uc?export=download&id=1b1qHgx_qk14aggQaBlq5cEwaioMDWHIJ";
const CONTACT_EMAIL = "mdalamin7e7@gmail.com";

// OPTIONAL: paste a Formspree (or similar) endpoint, e.g. "https://formspree.io/f/xxxxxxx",
// to receive form messages directly in your inbox. Leave "" to open the visitor's mail app / Gmail instead.
const FORM_ENDPOINT = "";

const cgpa = [
  { label: "1st Year 1st Semester", val: 3.44 },
  { label: "1st Year 2nd Semester", val: 3.24 },
  { label: "2nd Year 1st Semester", val: 3.32 },
  { label: "2nd Year 2nd Semester", val: 3.72 },
  { label: "3rd Year 1st Semester", val: 3.64 },
  { label: "3rd Year 2nd Semester", val: 3.72 }
  //{ label: "4th Year 1st Semester(upcoming)",  },
  //{ label: "4th Year 2nd Semester(upcoming)", }
];

const skills = [
  { name: "Cyber Security", pct: 75 },
  { name: "Web Development", pct: 80 },
  { name: "Python / C / C++", pct: 78 },
  { name: "Networking", pct: 55 },
  { name: "Linux", pct: 80 },
  { name: "Problem Solving", pct: 55 }
];

const extraCerts = [
  { title: "JUCSU RUN-2026", event: "10KM mini marathon, 1st May (International Labour Day)", year: "2026", image: "images/jucsuruncertificate.jpeg" },
  { title: "Network Smarter with AI", event: "Grameenphone Academy", year: "2026", image: "images/NetworkSmarterwithAI.PNG" },
  { title: "JUCSU RUN-2026", event: "5KM Marathon (5th August)", year: "2026", image: "images/jucsurun36.jpeg" },
  { title: "JUCSU Run — Event Photo", event: "Jahangirnagar University Campus Run", year: "2026", image: "images/jucsurun2.jpeg" },
  { title: "JU Sports Club Run", event: "Campus Marathon & Athletics", year: "2026", image: "images/jusportsclubrun.jpeg" }
];

const courseCerts = [
  { title: "Ethical Hacking and Cyber Security (Paid)", institute: "Arena Web Security", year: "2024-2025", image: "images/arena.PNG" },
  { title: "Basic of Python", institute: "Cambridge International Qualifications, UK", year: "23 September 2026", image: "images/pythonbasic.PNG" },
  { title: "AI Fluency", institute: "The Open University", year: "24 September 2026", image: "images/aifluency.PNG" },
  { title: "AI Security & Governance", institute: "Securiti", year: "2026", image: "images/AI_governance.PNG" },
  { title: "GenAI & Prompt Engineering", institute: "Grameenphone Academy", year: "27 September 2026", image: "images/genAI.PNG" },
  { title: "Ethical Hacking & Cyber Security (Paid)", institute: "CodemanBD", year: "2025-2026", image: "images/codemanbd.png" },
  { title: "ICIP (Introduction to Critical Infrastructure Protection)", institute: "OPSWAT Academy", year: "2026", image: "images/introduction_to_cip.png" }
];

const projects = [
  {
    name: "Sar Seba",
    tools: ["HTML", "CSS", "JavaScript"],
    image: "images/sar-seba.PNG",
    desc: "Lets the Department of Agriculture calculate the country's total cultivable land and see which fertilizer is needed in what quantity in each area, helping to prevent fertilizer shortages.",
    live: "https://activecyberguard.github.io/sar-seba/",
    github: "https://github.com/ActiveCyberGuard/sar-seba"
  },
  {
    name: "Live Cart Tracking",
    tools: ["HTML", "CSS", "JavaScript"],
    image: "images/liveTrack.PNG",
    desc: "University cart vehicles can be tracked in real time. Students, faculty and staff register in the system and receive a unique QR code, which can be scanned to verify that the passenger is an authorized university user. Users can also book a cart in advance and calculate the fare.",
    live: "https://activecyberguard.github.io/Cart-Management/",
    github: "https://github.com/ActiveCyberGuard/Cart-Management"
  },
  {
    name: "ATv Live Streaming",
    tools: ["HTML", "CSS", "JavaScript"],
    image: "images/Atv.PNG",
    desc: "A live broadcasting framework for any television channel, bringing live news, talk shows, headlines, breaking-news alerts and other real-time TV content into one unified platform. It can be customized to fit the needs of different TV channels.",
    live: "https://activecyberguard.github.io/ATv_Live_streaming/",
    github: "https://github.com/ActiveCyberGuard/ATv_Live_streaming"
  }
];

/* ---- Internship supervisors ---- */
const supervisors = [
  {
    role: "Official Supervisor",
    name: "Md. Hasan Monsur",
    designation: "Asst. General Manager (IT), Business IT Division, Sonali Bank PLC",
    note: "Primary supervisor on record — signed and approved my internship paperwork and official evaluation.",
    image: "images/hasan_sir.jpg"
  },
  {
    role: "Technical Mentor",
    name: "Partha Pratim Bose",
    designation: "Senior Engineer (IT), Business IT Division, Sonali Bank PLC",
    note: "Taught me hands-on throughout the internship and reviewed my daily learning and lessons.",
    image: "images/partho_sir.jpg"
  } 
];

/* ---- Internship project ---- */
const internshipProject = {
  title: "Final Production-Style Capstone",
  subtitle: "Sonali Bank PLC — Business IT Division internship",
  image: "",
  desc: "The capstone project of my internship, bringing together everything learned during the program in one production-style DevSecOps workflow.",
  stack: ["Linux", "Git", "Docker", "CI/CD", "Kubernetes", "Helm", "IaC", "DevSecOps", "Monitoring"],
  highlights: [
    "Containerized the application with Docker",
    "Automated build, test and deployment with a CI/CD pipeline",
    "Deployed and managed workloads on Kubernetes using Helm",
    "Integrated security checks into the pipeline (DevSecOps)",
    "Set up monitoring, logging and an incident-response workflow"
  ],
  github: "https://github.com/ActiveCyberGuard/DevSecOps-Internship-Learning-Journey",
  live: ""
};

/* ---- Tour posts ---- */
const blogPosts = [
  {
    title: "Sajek Tour",
    date: "December 2025",
    images: ["images/sajek.jpeg"],
    excerpt: "An unforgettable journey to the hills of Sajek with friends...",
    text: "Spending time with my department friends and seniors on the enchanting hill roads of Sajek was truly unforgettable. Cloud-covered hills, lush greenery, winding mountain roads and beautiful sunrise moments made our trip even more special. We had a lot of fun together, gained new experiences and spent time very close to nature's boundless beauty. I might never have known how beautiful our country is if I hadn't gone to Sajek. Standing on top of Konglak Hill and gazing at the breathtaking hills below, my eyes were truly soothed. SubhanAllah."
  },
  {
    title: "Cox's Bazar Tour",
    date: "December 2025",
    images: ["images/coxsview.jpeg"],
    excerpt: "A wonderfully memorable day in Cox's Bazar with friends...",
    text: "Some joyful moments spent on the sea beach of Cox's Bazar. The huge waves, strolling along the shore, enjoying the sunset and hanging out with friends — everything together made the trip a real delight. The time spent amid the vastness of the sea and the beauty of nature will always remain special in our memories."
  },
  {
    title: "Saint Martin's Island Trip",
    date: "January 2024",
    images: ["images/group p boys.jpeg"],
    excerpt: "A dreamy day among blue sea and white coral...",
    text: "An amazing experience enjoying the blue sea, white coral and charming beauty of Saint Martin's Island with friends. The waves, the boat ride, walks along the beach and the wonderful sunset — everything made the trip truly memorable. These moments spent so close to nature will stay in my mind for a long time."
  },
  {
    title: "Chera Island Adventure",
    date: "January 2024",
    images: ["images/cheraselfie.jpeg"],
    excerpt: "A dreamy day on Chera Island amid the blue sea...",
    text: "A wonderful day spent amid the blue sea, crystal-clear water and calm surroundings of Chera Island. The boat ride, the waves, the corals and joyful moments with friends made the trip truly memorable. These moments, spent so close to nature's boundless beauty, will be remembered for a long time."
  },
  {
    title: "Ratargul Swamp Forest Tour",
    date: "June 2026",
    images: ["images/soumpforest.jpeg"],
    excerpt: "A peaceful journey through a kingdom of green on water...",
    text: "An amazing experience of travelling by boat along the water paths of Sylhet's Ratargul Swamp Forest. The dense green forest all around, the calm water and the silent beauty of nature made the trip truly enchanting. The joyful moments spent with friends during the boat ride made it even more special."
  },
  {
    title: "Sylhet Sadapathor Tour",
    date: "June 2026",
    images: ["images/sadapathor.jpeg"],
    excerpt: "An enchanting day among clear streams and white stones...",
    text: "A wonderful day spent among the crystal-clear streams, white stones and green hills around Sylhet's Sadapathor. The boat ride, the clarity of the water, chatting while sitting on the stones and joyful moments with friends made the trip truly unforgettable. These moments in the midst of nature's boundless beauty will be remembered for a long time."
  },
  {
    title: "Padma Bridge Boat Trip",
    date: "April 2026",
    images: ["images/padmatour.jpeg"],
    excerpt: "A boat ride on the Padma, the great bridge ahead and the taste of hilsa...",
    text: "A boat trip on the Padma River, the magnificent view of the Padma Bridge right in front of us and the taste of fresh hilsa — together they made the day extraordinary. The river waves, the calm atmosphere of the boat, and the chatting and laughter with friends made the trip even more special. This day spent amid the beauty of the Padma will stay in our memories for a long time."
  }
];

// Internship certificate (leave image empty to hide the card)
const expCert = { title: "Internship Certificate — Sonali Bank PLC", image: "images/sonali.PNG", year: "09 Aug 2026 – 09 Nov 2026" };
/* ================================================================ */
