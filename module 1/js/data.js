/* =========================================================
   CampusCart — Sample data (Module 1)
   Static demo listings used to build and test the UI.
   In Module 2 these will be stored in localStorage.
   ========================================================= */

const CATEGORIES = [
  { id: "books", name: "Textbooks", icon: "📚", desc: "Course books & notes" },
  { id: "calculators", name: "Calculators", icon: "🧮", desc: "Scientific & graphing" },
  { id: "lab", name: "Lab Equipment", icon: "🔬", desc: "Coats, kits & tools" },
  { id: "other", name: "Other Gear", icon: "🎒", desc: "Bags, stationery & more" },
];

const SAMPLE_LISTINGS = [
  {
    id: 1,
    title: "Introduction to Algorithms (CLRS) 3rd Ed.",
    category: "books",
    price: 2500,
    condition: "Good",
    seller: "Ali Raza",
    location: "Main Library",
    postedDays: 2,
  },
  {
    id: 2,
    title: "Casio fx-991ES Plus Calculator",
    category: "calculators",
    price: 3200,
    condition: "Like New",
    seller: "Hamza Tariq",
    location: "CS Block",
    postedDays: 1,
  },
  {
    id: 3,
    title: "Lab Coat (Medium) + Safety Goggles",
    category: "lab",
    price: 1200,
    condition: "Good",
    seller: "Ayesha Khan",
    location: "Chemistry Lab",
    postedDays: 4,
  },
  {
    id: 4,
    title: "Calculus by Thomas & Finney",
    category: "books",
    price: 1800,
    condition: "Fair",
    seller: "Usman Ahmed",
    location: "Hostel A",
    postedDays: 6,
  },
  {
    id: 5,
    title: "Arduino Uno Starter Kit",
    category: "lab",
    price: 4500,
    condition: "New",
    seller: "Fatima Noor",
    location: "Electrical Dept.",
    postedDays: 0,
  },
  {
    id: 6,
    title: "Engineering Drawing Set & Drafter",
    category: "other",
    price: 2200,
    condition: "Like New",
    seller: "Bilal Hussain",
    location: "Mechanical Block",
    postedDays: 3,
  },
  {
    id: 7,
    title: "Casio fx-82MS Scientific Calculator",
    category: "calculators",
    price: 1500,
    condition: "Good",
    seller: "Zainab Ali",
    location: "Cafeteria",
    postedDays: 5,
  },
  {
    id: 8,
    title: "Data Structures in C++ (Malik)",
    category: "books",
    price: 1400,
    condition: "Like New",
    seller: "Saad Iqbal",
    location: "CS Block",
    postedDays: 1,
  },
];
