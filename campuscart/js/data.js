/* =========================================================
   CampusCart — Static data
   CATEGORIES and CONDITIONS are fixed lists.
   SAMPLE_LISTINGS are only used once, to seed localStorage
   on the first visit (see storage.js).
   ========================================================= */

const CATEGORIES = [
  { id: "books", name: "Textbooks", icon: "📚", desc: "Course books & notes" },
  { id: "calculators", name: "Calculators", icon: "🧮", desc: "Scientific & graphing" },
  { id: "lab", name: "Lab Equipment", icon: "🔬", desc: "Coats, kits & tools" },
  { id: "other", name: "Other Gear", icon: "🎒", desc: "Bags, stationery & more" },
];

const CONDITIONS = ["New", "Like New", "Good", "Fair"];

const SAMPLE_LISTINGS = [
  {
    title: "Introduction to Algorithms (CLRS) 3rd Ed.",
    category: "books",
    price: 2500,
    condition: "Good",
    description: "Hardcover, some highlighting in chapters 1–6. No torn pages. Great for DSA and Algorithms courses.",
    seller: "Ali Raza",
    phone: "03001234567",
    email: "ali.raza@example.com",
    location: "Main Library",
    postedDays: 2,
  },
  {
    title: "Casio fx-991ES Plus Calculator",
    category: "calculators",
    price: 3200,
    condition: "Like New",
    description: "Used for one semester only. Comes with original cover. Allowed in most exams.",
    seller: "Hamza Tariq",
    phone: "03011234567",
    email: "",
    location: "CS Block",
    postedDays: 1,
  },
  {
    title: "Lab Coat (Medium) + Safety Goggles",
    category: "lab",
    price: 1200,
    condition: "Good",
    description: "White cotton lab coat, size M, washed and clean. Goggles have no scratches.",
    seller: "Ayesha Khan",
    phone: "03021234567",
    email: "ayesha.k@example.com",
    location: "Chemistry Lab",
    postedDays: 4,
  },
  {
    title: "Calculus by Thomas & Finney",
    category: "books",
    price: 1800,
    condition: "Fair",
    description: "Older edition, cover is worn but all pages are intact. Solved notes in pencil.",
    seller: "Usman Ahmed",
    phone: "03031234567",
    email: "",
    location: "Hostel A",
    postedDays: 6,
  },
  {
    title: "Arduino Uno Starter Kit",
    category: "lab",
    price: 4500,
    condition: "New",
    description: "Sealed box. Includes Uno board, breadboard, jumper wires, LEDs, sensors and USB cable.",
    seller: "Fatima Noor",
    phone: "03041234567",
    email: "fatima.noor@example.com",
    location: "Electrical Dept.",
    postedDays: 0,
  },
  {
    title: "Engineering Drawing Set & Drafter",
    category: "other",
    price: 2200,
    condition: "Like New",
    description: "Complete drawing box with compass, set squares and mini drafter. Used for one course.",
    seller: "Bilal Hussain",
    phone: "03051234567",
    email: "",
    location: "Mechanical Block",
    postedDays: 3,
  },
  {
    title: "Casio fx-82MS Scientific Calculator",
    category: "calculators",
    price: 1500,
    condition: "Good",
    description: "Works perfectly, battery replaced last month. Minor scratches on the back.",
    seller: "Zainab Ali",
    phone: "03061234567",
    email: "zainab.ali@example.com",
    location: "Cafeteria",
    postedDays: 5,
  },
  {
    title: "Data Structures in C++ (Malik)",
    category: "books",
    price: 1400,
    condition: "Like New",
    description: "Barely used, no marks or highlights. Covers linked lists, trees, graphs and sorting.",
    seller: "Saad Iqbal",
    phone: "03071234567",
    email: "",
    location: "CS Block",
    postedDays: 1,
  },
];
