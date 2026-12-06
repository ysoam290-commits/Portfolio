// src/data/portfolioData.js

export const personalInfo = {
  name: 'Y Soam',
  title: 'Full-Stack Web Developer',
  location: 'Cambodia',
  email: 'ysoam290@gmail.com',
  github: 'https://github.com/ysoam290-commits',
  bio: "I'm a passionate Full-Stack Web Developer from Cambodia who loves building modern, responsive, and user-friendly web applications with powerful backend systems. I enjoy solving real-world problems, learning new technologies, and transforming ideas into impactful digital solutions. My focus spans the full development stack — from crafting polished user interfaces to designing robust backend APIs and scalable database architectures.",
  interests: [
    'Frontend Development',
    'Backend API Development',
    'Database Design',
    'API Integration',
    'Learning New Technologies',
    'Building Real-World Applications',
  ],
  specialties: [
    'React.js Developer',
    'Spring Boot Engineer',
    'API Integration Expert',
    'Database Architect',
    'UI/UX Enthusiast',
    'Full-Stack Developer',
  ],
};

export const skills = [
  {
    category: 'Programming & Networking',
    icon: 'Network',
    color: 'from-indigo-500 to-cyan-500',
    items: [
      { name: 'C', icon: '©️' },
      { name: 'C++', icon: '⚙️' },
      { name: 'Java', icon: '☕' },
      { name: 'Basic Networking', icon: '🌐' },
    ],
  },
  {
    category: 'Frontend',
    icon: 'Monitor',
    color: 'from-blue-500 to-cyan-500',
    items: [
      { name: 'HTML5', icon: '🌐' },
      { name: 'CSS3', icon: '🎨' },
      { name: 'JavaScript (ES6+)', icon: '⚡' },
      { name: 'React.js', icon: '⚛️' },
      { name: 'Vue.js', icon: '💚' },
      { name: 'Tailwind CSS', icon: '🎯' },
      { name: 'Bootstrap', icon: '🅱️' },
      { name: 'Responsive Design', icon: '📱' },
    ],
  },
  {
    category: 'Backend',
    icon: 'Server',
    color: 'from-violet-500 to-purple-600',
    items: [
      { name: 'Java', icon: '☕' },
      { name: 'Spring Boot', icon: '🍃' },
      { name: 'RESTful APIs', icon: '🔗' },
      { name: 'CRUD Operations', icon: '⚙️' },
      { name: 'Authentication & Authorization', icon: '🔐' },
      { name: 'Role-Based Access Control', icon: '👥' },
    ],
  },
  {
    category: 'Database',
    icon: 'Database',
    color: 'from-emerald-500 to-teal-600',
    items: [
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MySQL', icon: '🗄️' },
      { name: 'Database Design', icon: '📐' },
      { name: 'Database Relationships', icon: '🔀' },
    ],
  },
  {
    category: 'Tools',
    icon: 'Wrench',
    color: 'from-orange-500 to-amber-500',
    items: [
      { name: 'Git', icon: '📦' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'VS Code', icon: '💻' },
      { name: 'IntelliJ IDEA', icon: '🧠' },
      { name: 'Postman', icon: '📮' },
      { name: 'Figma', icon: '🎨' },
    ],
  },
  {
    category: 'API & Payment',
    icon: 'Zap',
    color: 'from-rose-500 to-pink-600',
    items: [
      { name: 'RESTful API Integration', icon: '🔌' },
      { name: 'ABA PayWay', icon: '💳' },
      { name: 'KHQR Payment', icon: '📲' },
      { name: 'Payment Verification', icon: '✅' },
      { name: 'API Testing (Postman)', icon: '🧪' },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Edu Management System',
    description:
      'A comprehensive full-stack store management solution featuring a React.js frontend and Java Spring Boot backend. Includes product management, role-based authentication, admin dashboard, RESTful APIs, and image upload capabilities.',
    image: null,
    tags: ['React.js', 'Spring Boot', 'PostgreSQL', 'REST API', 'JWT Auth'],
    features: [
      'Product Management',
      'Admin Dashboard',
      'Authentication & Authorization',
      'RESTful APIs',
      'Image Uploads',
    ],
    github: null,
    demo: 'https://edu-management-system-gules.vercel.app/',
    color: 'from-blue-600 to-violet-600',
  },
  {
    id: 2,
    title: 'E-Commerce Website',
    description:
      'A modern e-commerce platform with complete product listing, shopping cart, user authentication, and a fully responsive UI. Built for seamless online shopping experiences across all devices.',
    image: null,
    tags: ['Product Catalog', 'Shopping Cart', 'Authentication', 'Responsive UI'],
    features: [
      'Product Listing',
      'Shopping Cart',
      'User Authentication',
      'Responsive UI',
      'Product Management',
    ],
    github: null,
    demo: 'https://store-sellproducts.vercel.app/',
    color: 'from-emerald-600 to-cyan-600',
  },
  {
    id: 3,
    title: 'ABA PayWay Integration',
    description:
      'A complete payment gateway integration project implementing ABA PayWay and KHQR payment solutions. Features QR code payments, transaction verification, callback handling, and comprehensive API testing.',
    image: null,
    tags: ['ABA PayWay', 'KHQR', 'REST API', 'Postman', 'Payment Gateway'],
    features: [
      'ABA PayWay Sandbox',
      'KHQR / QR Payments',
      'Transaction API',
      'Payment Callback',
      'Status Verification',
    ],
    github: null,
    demo: null,
    color: 'from-rose-600 to-pink-600',
  },
];

export const services = [
  {
    icon: 'Layout',
    title: 'Frontend Web Development',
    description:
      'Crafting responsive, pixel-perfect user interfaces using React.js, Vue.js, Tailwind CSS, and Bootstrap. I focus on performance, accessibility, and excellent user experience across all devices.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: 'Server',
    title: 'Backend API Development',
    description:
      'Building scalable, secure RESTful APIs using Java and Spring Boot. Implementing authentication, authorization, role-based access control, and clean architecture patterns.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: 'Layers',
    title: 'Full-Stack Development',
    description:
      'Delivering end-to-end web application solutions — from database schema design to polished user interfaces. I handle both client-side and server-side development seamlessly.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: 'Database',
    title: 'Database Design',
    description:
      'Designing efficient, well-structured relational databases using PostgreSQL and MySQL. I create normalized schemas, define proper relationships, and optimize queries for performance.',
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: 'Zap',
    title: 'API & Payment Integration',
    description:
      'Integrating third-party APIs and payment gateways including ABA PayWay and KHQR. I handle payment flows, transaction verification, callback handling, and sandbox testing.',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: 'Smartphone',
    title: 'Responsive Website Development',
    description:
      'Building websites that look and work beautifully on every screen size — from mobile phones to large desktop monitors. Mobile-first design is always my approach.',
    color: 'from-indigo-500 to-blue-600',
  },
];

