import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const companies = [
  {
    id: 1,
    name: "TechCorp Solutions",
    city: "Bangalore",
    domain: "Technology",
    description: "Leading software development company specializing in enterprise solutions, cloud computing, and digital transformation. We help businesses modernize their technology infrastructure and build scalable applications.",
    website: "https://techcorp.example.com",
    careerPage: "https://techcorp.example.com/careers",
    contactNumber: "+91 80 4123 4567",
    email: "careers@techcorp.example.com",
    address: "Electronic City Phase 1, Bangalore 560100",
    hiringStatus: "actively_hiring",
    employeeCount: "1000-5000",
    founded: 2010,
    logo: "TC",
    benefits: ["Health Insurance", "Stock Options", "Remote Work", "Learning Budget"],
    techStack: ["React", "Node.js", "Python", "AWS", "Kubernetes"]
  },
  {
    id: 2,
    name: "InnovateTech Labs",
    city: "Bangalore",
    domain: "Technology",
    description: "AI and Machine Learning focused startup building next-generation products for healthcare and finance sectors. Join us to work on cutting-edge technology that makes a real difference.",
    website: "https://innovatetech.example.com",
    careerPage: "https://innovatetech.example.com/jobs",
    contactNumber: "+91 80 4567 8901",
    email: "hr@innovatetech.example.com",
    address: "Whitefield, Bangalore 560066",
    hiringStatus: "actively_hiring",
    employeeCount: "50-200",
    founded: 2018,
    logo: "IT",
    benefits: ["Equity", "Flexible Hours", "Health Insurance", "Team Outings"],
    techStack: ["Python", "TensorFlow", "PyTorch", "GCP", "Docker"]
  },
  {
    id: 3,
    name: "FinanceHub India",
    city: "Mumbai",
    domain: "Finance",
    description: "Premier financial services company providing investment banking, wealth management, and corporate finance solutions to clients across India and Southeast Asia.",
    website: "https://financehub.example.com",
    careerPage: "https://financehub.example.com/careers",
    contactNumber: "+91 22 6789 0123",
    email: "recruitment@financehub.example.com",
    address: "Bandra Kurla Complex, Mumbai 400051",
    hiringStatus: "actively_hiring",
    employeeCount: "500-1000",
    founded: 2005,
    logo: "FH",
    benefits: ["Performance Bonus", "Health Insurance", "Retirement Plan", "Gym Membership"],
    techStack: ["Java", "Spring Boot", "Oracle", "Angular"]
  },
  {
    id: 4,
    name: "HealthFirst Medical",
    city: "Delhi",
    domain: "Healthcare",
    description: "Revolutionizing healthcare delivery through technology. Our platform connects patients with doctors, manages medical records, and provides telemedicine services across India.",
    website: "https://healthfirst.example.com",
    careerPage: "https://healthfirst.example.com/careers",
    contactNumber: "+91 11 2345 6789",
    email: "careers@healthfirst.example.com",
    address: "Connaught Place, New Delhi 110001",
    hiringStatus: "hiring",
    employeeCount: "200-500",
    founded: 2015,
    logo: "HF",
    benefits: ["Health Insurance", "Parental Leave", "Remote Work", "Wellness Programs"],
    techStack: ["React Native", "Node.js", "MongoDB", "AWS"]
  },
  {
    id: 5,
    name: "EduLearn Academy",
    city: "Pune",
    domain: "Education",
    description: "Online education platform offering courses in technology, business, and creative arts. Our mission is to make quality education accessible to everyone.",
    website: "https://edulearn.example.com",
    careerPage: "https://edulearn.example.com/work-with-us",
    contactNumber: "+91 20 8765 4321",
    email: "jobs@edulearn.example.com",
    address: "Hinjewadi IT Park, Pune 411057",
    hiringStatus: "actively_hiring",
    employeeCount: "100-200",
    founded: 2017,
    logo: "EL",
    benefits: ["Learning Credits", "Flexible Schedule", "Health Insurance", "Book Allowance"],
    techStack: ["Vue.js", "Django", "PostgreSQL", "Redis"]
  },
  {
    id: 6,
    name: "GreenEnergy Systems",
    city: "Chennai",
    domain: "Energy",
    description: "Sustainable energy solutions provider focusing on solar, wind, and hybrid power systems. Leading India's transition to renewable energy.",
    website: "https://greenenergy.example.com",
    careerPage: "https://greenenergy.example.com/careers",
    contactNumber: "+91 44 3456 7890",
    email: "hr@greenenergy.example.com",
    address: "Tidel Park, Chennai 600113",
    hiringStatus: "hiring",
    employeeCount: "500-1000",
    founded: 2012,
    logo: "GE",
    benefits: ["Sustainability Bonus", "Health Insurance", "Transport Allowance", "EV Subsidy"],
    techStack: ["Python", "IoT", "React", "Azure"]
  },
  {
    id: 7,
    name: "RetailMax",
    city: "Hyderabad",
    domain: "E-commerce",
    description: "India's fastest-growing e-commerce platform for electronics and lifestyle products. We're building the future of online retail with AI-powered recommendations.",
    website: "https://retailmax.example.com",
    careerPage: "https://retailmax.example.com/careers",
    contactNumber: "+91 40 9876 5432",
    email: "talent@retailmax.example.com",
    address: "HITEC City, Hyderabad 500081",
    hiringStatus: "actively_hiring",
    employeeCount: "2000-5000",
    founded: 2014,
    logo: "RM",
    benefits: ["Employee Discount", "Stock Options", "Health Insurance", "Relocation Support"],
    techStack: ["Java", "Microservices", "Kafka", "Elasticsearch", "React"]
  },
  {
    id: 8,
    name: "CloudNine Technologies",
    city: "Bangalore",
    domain: "Technology",
    description: "Cloud infrastructure and DevOps consulting firm helping enterprises migrate to the cloud and implement modern development practices.",
    website: "https://cloudnine.example.com",
    careerPage: "https://cloudnine.example.com/join-us",
    contactNumber: "+91 80 5678 9012",
    email: "careers@cloudnine.example.com",
    address: "Koramangala, Bangalore 560034",
    hiringStatus: "hiring",
    employeeCount: "100-200",
    founded: 2016,
    logo: "C9",
    benefits: ["Remote First", "Learning Budget", "Health Insurance", "Conference Sponsorship"],
    techStack: ["Terraform", "Kubernetes", "AWS", "GCP", "Go"]
  },
  {
    id: 9,
    name: "MediaWorks Studio",
    city: "Mumbai",
    domain: "Media",
    description: "Creative agency and production house specializing in digital content, advertising, and brand storytelling for top Indian and global brands.",
    website: "https://mediaworks.example.com",
    careerPage: "https://mediaworks.example.com/careers",
    contactNumber: "+91 22 1234 5678",
    email: "hr@mediaworks.example.com",
    address: "Andheri West, Mumbai 400053",
    hiringStatus: "actively_hiring",
    employeeCount: "50-100",
    founded: 2013,
    logo: "MW",
    benefits: ["Creative Freedom", "Flexible Hours", "Health Insurance", "Studio Access"],
    techStack: ["Adobe Suite", "Final Cut Pro", "After Effects", "Figma"]
  },
  {
    id: 10,
    name: "SecureBank Financial",
    city: "Mumbai",
    domain: "Finance",
    description: "Digital-first banking platform offering personal and business banking solutions with focus on security and customer experience.",
    website: "https://securebank.example.com",
    careerPage: "https://securebank.example.com/careers",
    contactNumber: "+91 22 4567 8901",
    email: "recruitment@securebank.example.com",
    address: "Lower Parel, Mumbai 400013",
    hiringStatus: "actively_hiring",
    employeeCount: "1000-2000",
    founded: 2019,
    logo: "SB",
    benefits: ["Banking Benefits", "Health Insurance", "Performance Bonus", "Stock Options"],
    techStack: ["Java", "Spring", "React", "PostgreSQL", "Kafka"]
  },
  {
    id: 11,
    name: "DataDriven Analytics",
    city: "Pune",
    domain: "Technology",
    description: "Big data and analytics company providing business intelligence solutions to enterprises. Transform your data into actionable insights.",
    website: "https://datadriven.example.com",
    careerPage: "https://datadriven.example.com/careers",
    contactNumber: "+91 20 6789 0123",
    email: "jobs@datadriven.example.com",
    address: "Magarpatta City, Pune 411028",
    hiringStatus: "hiring",
    employeeCount: "200-500",
    founded: 2015,
    logo: "DD",
    benefits: ["Learning Budget", "Remote Work", "Health Insurance", "Gym Membership"],
    techStack: ["Python", "Spark", "Hadoop", "Tableau", "Snowflake"]
  },
  {
    id: 12,
    name: "LogiTrans Solutions",
    city: "Delhi",
    domain: "Logistics",
    description: "Supply chain and logistics technology company optimizing delivery operations for businesses across India with AI-powered route planning.",
    website: "https://logitrans.example.com",
    careerPage: "https://logitrans.example.com/careers",
    contactNumber: "+91 11 8901 2345",
    email: "hr@logitrans.example.com",
    address: "Gurgaon, Haryana 122002",
    hiringStatus: "actively_hiring",
    employeeCount: "500-1000",
    founded: 2016,
    logo: "LT",
    benefits: ["Transport Allowance", "Health Insurance", "Performance Bonus", "Career Growth"],
    techStack: ["Python", "React", "PostgreSQL", "Redis", "Docker"]
  },
  {
    id: 13,
    name: "PharmaCare Research",
    city: "Hyderabad",
    domain: "Healthcare",
    description: "Pharmaceutical research and development company working on innovative drug discovery and clinical trials for rare diseases.",
    website: "https://pharmacare.example.com",
    careerPage: "https://pharmacare.example.com/careers",
    contactNumber: "+91 40 2345 6789",
    email: "careers@pharmacare.example.com",
    address: "Genome Valley, Hyderabad 500078",
    hiringStatus: "hiring",
    employeeCount: "500-1000",
    founded: 2008,
    logo: "PC",
    benefits: ["Research Grants", "Health Insurance", "Publication Bonus", "Sabbatical"],
    techStack: ["R", "Python", "SAS", "Oracle", "AWS"]
  },
  {
    id: 14,
    name: "SmartHome India",
    city: "Bangalore",
    domain: "Technology",
    description: "IoT startup building smart home automation products. Our devices and app make homes intelligent, secure, and energy-efficient.",
    website: "https://smarthome.example.com",
    careerPage: "https://smarthome.example.com/join",
    contactNumber: "+91 80 3456 7890",
    email: "talent@smarthome.example.com",
    address: "HSR Layout, Bangalore 560102",
    hiringStatus: "actively_hiring",
    employeeCount: "50-100",
    founded: 2019,
    logo: "SH",
    benefits: ["Smart Home Setup", "Equity", "Health Insurance", "Flexible Hours"],
    techStack: ["Embedded C", "React Native", "Node.js", "MQTT", "AWS IoT"]
  },
  {
    id: 15,
    name: "TravelEase",
    city: "Delhi",
    domain: "Travel",
    description: "Online travel agency and booking platform offering flights, hotels, and holiday packages at competitive prices with excellent customer service.",
    website: "https://travelease.example.com",
    careerPage: "https://travelease.example.com/careers",
    contactNumber: "+91 11 6789 0123",
    email: "hr@travelease.example.com",
    address: "Saket, New Delhi 110017",
    hiringStatus: "hiring",
    employeeCount: "200-500",
    founded: 2014,
    logo: "TE",
    benefits: ["Travel Credits", "Flexible Work", "Health Insurance", "Team Trips"],
    techStack: ["Ruby on Rails", "React", "PostgreSQL", "Redis", "AWS"]
  },
  {
    id: 16,
    name: "AgriTech Innovations",
    city: "Pune",
    domain: "Agriculture",
    description: "Agricultural technology company providing precision farming solutions, crop monitoring, and market linkage for farmers across India.",
    website: "https://agritech.example.com",
    careerPage: "https://agritech.example.com/careers",
    contactNumber: "+91 20 4567 8901",
    email: "jobs@agritech.example.com",
    address: "Baner, Pune 411045",
    hiringStatus: "actively_hiring",
    employeeCount: "100-200",
    founded: 2018,
    logo: "AT",
    benefits: ["Rural Impact", "Flexible Hours", "Health Insurance", "Learning Budget"],
    techStack: ["Python", "TensorFlow", "React Native", "PostgreSQL", "IoT"]
  },
  {
    id: 17,
    name: "CyberShield Security",
    city: "Chennai",
    domain: "Technology",
    description: "Cybersecurity firm providing threat detection, incident response, and security consulting to enterprises and government organizations.",
    website: "https://cybershield.example.com",
    careerPage: "https://cybershield.example.com/careers",
    contactNumber: "+91 44 8901 2345",
    email: "careers@cybershield.example.com",
    address: "Guindy, Chennai 600032",
    hiringStatus: "actively_hiring",
    employeeCount: "200-500",
    founded: 2014,
    logo: "CS",
    benefits: ["Certification Support", "Health Insurance", "Remote Work", "Conference Budget"],
    techStack: ["Python", "Go", "Splunk", "AWS", "Kubernetes"]
  },
  {
    id: 18,
    name: "FoodDelight",
    city: "Mumbai",
    domain: "Food & Beverage",
    description: "Cloud kitchen and food delivery startup serving healthy, chef-crafted meals to offices and homes. Combining technology with culinary excellence.",
    website: "https://fooddelight.example.com",
    careerPage: "https://fooddelight.example.com/join",
    contactNumber: "+91 22 7890 1234",
    email: "hr@fooddelight.example.com",
    address: "Powai, Mumbai 400076",
    hiringStatus: "hiring",
    employeeCount: "100-200",
    founded: 2020,
    logo: "FD",
    benefits: ["Free Meals", "Health Insurance", "Flexible Hours", "Equity"],
    techStack: ["React Native", "Node.js", "MongoDB", "Redis", "AWS"]
  },
  {
    id: 19,
    name: "InsureTech Pro",
    city: "Hyderabad",
    domain: "Insurance",
    description: "Digital insurance platform simplifying policy comparison, purchase, and claims for health, life, and motor insurance products.",
    website: "https://insuretech.example.com",
    careerPage: "https://insuretech.example.com/careers",
    contactNumber: "+91 40 5678 9012",
    email: "talent@insuretech.example.com",
    address: "Gachibowli, Hyderabad 500032",
    hiringStatus: "actively_hiring",
    employeeCount: "200-500",
    founded: 2017,
    logo: "IP",
    benefits: ["Insurance Coverage", "Health Insurance", "Performance Bonus", "Stock Options"],
    techStack: ["Java", "Spring Boot", "React", "PostgreSQL", "AWS"]
  },
  {
    id: 20,
    name: "SportsFit",
    city: "Bangalore",
    domain: "Sports",
    description: "Sports technology company building fitness apps, wearables, and training platforms for athletes and fitness enthusiasts.",
    website: "https://sportsfit.example.com",
    careerPage: "https://sportsfit.example.com/careers",
    contactNumber: "+91 80 9012 3456",
    email: "jobs@sportsfit.example.com",
    address: "Indiranagar, Bangalore 560038",
    hiringStatus: "hiring",
    employeeCount: "50-100",
    founded: 2019,
    logo: "SF",
    benefits: ["Gym Membership", "Sports Equipment", "Health Insurance", "Flexible Hours"],
    techStack: ["React Native", "Python", "Firebase", "TensorFlow Lite", "AWS"]
  },
  {
    id: 21,
    name: "LegalTech Solutions",
    city: "Delhi",
    domain: "Legal",
    description: "Legal technology platform providing contract management, compliance automation, and legal research tools for law firms and corporations.",
    website: "https://legaltech.example.com",
    careerPage: "https://legaltech.example.com/careers",
    contactNumber: "+91 11 0123 4567",
    email: "careers@legaltech.example.com",
    address: "Noida, Uttar Pradesh 201301",
    hiringStatus: "actively_hiring",
    employeeCount: "50-100",
    founded: 2018,
    logo: "LS",
    benefits: ["Learning Budget", "Remote Work", "Health Insurance", "Legal Coverage"],
    techStack: ["Python", "NLP", "React", "PostgreSQL", "ElasticSearch"]
  },
  {
    id: 22,
    name: "GreenCommute",
    city: "Pune",
    domain: "Transportation",
    description: "Electric vehicle sharing and rental platform promoting sustainable urban mobility. Making EV adoption easy and accessible.",
    website: "https://greencommute.example.com",
    careerPage: "https://greencommute.example.com/join",
    contactNumber: "+91 20 2345 6789",
    email: "hr@greencommute.example.com",
    address: "Kharadi, Pune 411014",
    hiringStatus: "hiring",
    employeeCount: "100-200",
    founded: 2020,
    logo: "GC",
    benefits: ["Free EV Rides", "Health Insurance", "Equity", "Flexible Hours"],
    techStack: ["React Native", "Go", "PostgreSQL", "Redis", "GCP"]
  },
  {
    id: 23,
    name: "PropTech India",
    city: "Mumbai",
    domain: "Real Estate",
    description: "Real estate technology platform for property search, virtual tours, and smart property management solutions for buyers and landlords.",
    website: "https://proptech.example.com",
    careerPage: "https://proptech.example.com/careers",
    contactNumber: "+91 22 3456 7890",
    email: "talent@proptech.example.com",
    address: "Worli, Mumbai 400018",
    hiringStatus: "actively_hiring",
    employeeCount: "100-200",
    founded: 2017,
    logo: "PT",
    benefits: ["Housing Allowance", "Health Insurance", "Flexible Work", "Learning Budget"],
    techStack: ["React", "Node.js", "MongoDB", "Three.js", "AWS"]
  },
  {
    id: 24,
    name: "EdTech Academy Pro",
    city: "Chennai",
    domain: "Education",
    description: "Competitive exam preparation platform offering courses for UPSC, CAT, GRE, and other standardized tests with personalized learning paths.",
    website: "https://edtechpro.example.com",
    careerPage: "https://edtechpro.example.com/careers",
    contactNumber: "+91 44 5678 9012",
    email: "jobs@edtechpro.example.com",
    address: "T Nagar, Chennai 600017",
    hiringStatus: "actively_hiring",
    employeeCount: "200-500",
    founded: 2016,
    logo: "EP",
    benefits: ["Course Access", "Learning Budget", "Health Insurance", "Performance Bonus"],
    techStack: ["React", "Python", "Django", "PostgreSQL", "AWS"]
  },
  {
    id: 25,
    name: "GameStudio Pro",
    city: "Hyderabad",
    domain: "Gaming",
    description: "Mobile and console game development studio creating engaging games played by millions. Join us to build the next gaming sensation.",
    website: "https://gamestudio.example.com",
    careerPage: "https://gamestudio.example.com/careers",
    contactNumber: "+91 40 6789 0123",
    email: "careers@gamestudio.example.com",
    address: "Madhapur, Hyderabad 500081",
    hiringStatus: "actively_hiring",
    employeeCount: "100-200",
    founded: 2015,
    logo: "GS",
    benefits: ["Gaming Setup", "Flexible Hours", "Health Insurance", "Game Room"],
    techStack: ["Unity", "Unreal Engine", "C++", "C#", "AWS"]
  }
];

const cities = [...new Set(companies.map(c => c.city))].sort();
const domains = [...new Set(companies.map(c => c.domain))].sort();

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/companies', (req, res) => {
  const { city, domain, search, hiringStatus, page = 1, limit = 12, sort = 'name', order = 'asc' } = req.query;
  
  let filtered = [...companies];
  
  if (city && city !== 'all') {
    filtered = filtered.filter(c => c.city.toLowerCase() === city.toLowerCase());
  }
  
  if (domain && domain !== 'all') {
    filtered = filtered.filter(c => c.domain.toLowerCase() === domain.toLowerCase());
  }
  
  if (hiringStatus && hiringStatus !== 'all') {
    filtered = filtered.filter(c => c.hiringStatus === hiringStatus);
  }
  
  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(c => 
      c.name.toLowerCase().includes(searchLower) ||
      c.description.toLowerCase().includes(searchLower) ||
      c.domain.toLowerCase().includes(searchLower)
    );
  }
  
  filtered.sort((a, b) => {
    const aVal = a[sort] || '';
    const bVal = b[sort] || '';
    if (order === 'asc') {
      return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    } else {
      return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
    }
  });
  
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  const endIndex = startIndex + parseInt(limit);
  const paginatedResults = filtered.slice(startIndex, endIndex);
  
  res.json({
    companies: paginatedResults,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(filtered.length / parseInt(limit)),
      totalItems: filtered.length,
      itemsPerPage: parseInt(limit)
    }
  });
});

app.get('/api/companies/featured', (req, res) => {
  const featured = companies
    .filter(c => c.hiringStatus === 'actively_hiring')
    .slice(0, 6);
  res.json({ companies: featured });
});

app.get('/api/companies/:id', (req, res) => {
  const company = companies.find(c => c.id === parseInt(req.params.id));
  if (!company) {
    return res.status(404).json({ error: 'Company not found' });
  }
  res.json(company);
});

app.get('/api/filters', (req, res) => {
  res.json({ cities, domains });
});

app.get('/api/stats', (req, res) => {
  const stats = {
    totalCompanies: companies.length,
    totalCities: cities.length,
    totalDomains: domains.length,
    activelyHiring: companies.filter(c => c.hiringStatus === 'actively_hiring').length
  };
  res.json(stats);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Server running on port ${PORT}`);
});
