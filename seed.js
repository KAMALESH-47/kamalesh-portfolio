require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const projects = [
  {
    title: "AI-Based Smart Tourism Platform",
    description: "An AI-powered tourism platform providing personalized travel recommendations, smart itinerary planning, route optimization, and real-time location-based guidance to enhance travel experiences.",
    imageUrl: "assets/project-tourism.png",
    techStack: ["Java", "Python", "HTML", "CSS", "MySQL", "AI/ML"],
    features: [
      "Personalized AI Recommendations",
      "Route Optimization Engine",
      "Smart Trip Planning",
      "Real-time Location Guidance",
      "Multi-destination Support"
    ],
    liveLink: "https://github.com/KAMALESH-47",
    repoLink: "https://github.com/KAMALESH-47",
    isFeatured: true,
    order: 1
  },
  {
    title: "Men's Fashion E-Commerce",
    description: "A responsive men's fashion e-commerce website with user authentication, product catalog, shopping cart, search and filtering, and complete order management.",
    imageUrl: "assets/project-ecommerce.png",
    techStack: ["HTML", "CSS", "Java", "MySQL"],
    features: [
      "User Authentication",
      "Shopping Cart & Checkout",
      "Product Search & Filter",
      "Order Management"
    ],
    liveLink: "https://github.com/KAMALESH-47",
    repoLink: "https://github.com/KAMALESH-47",
    isFeatured: false,
    order: 2
  },
  {
    title: "Personal Portfolio Website",
    description: "Apple-inspired premium portfolio with dark/light mode, glassmorphism, particle animations, 3D tilt effects, and full responsiveness. Built with HTML, CSS & JS.",
    imageUrl: "assets/project-portfolio.png",
    techStack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Dark / Light Mode",
      "Glassmorphism + Bento Grid",
      "Wave Particle Canvas Animation",
      "Fully Responsive"
    ],
    liveLink: "#",
    repoLink: "https://github.com/KAMALESH-47",
    isFeatured: false,
    order: 3
  }
];

const seedDB = async () => {
  try {
    const connString = process.env.MONGODB_URI;
    if (!connString) {
      console.error('❌ MONGODB_URI env variable is not set. Cannot seed database.');
      process.exit(1);
    }

    console.log('Connecting to database...');
    await mongoose.connect(connString);
    console.log('Connected.');

    console.log('Clearing existing projects...');
    await Project.deleteMany({});
    console.log('Cleared.');

    console.log('Inserting seed projects...');
    await Project.insertMany(projects);
    console.log('✅ Projects seeded successfully!');

    await mongoose.disconnect();
    console.log('Disconnected.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
