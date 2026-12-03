const createSubject = (
    code,
    title,
    category,
    year,
    period,
    status,
    credits = 15
  ) => ({
    id: code,
    code,
    title,
    slug: title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-"),
    category,
    institution: "Massey University",
    year,
    period,
    status,
    credits,
    description: "",
    topics: [],
    relatedProjects: [],
    content: [],
  });
  
  export const subjects = [
    // 2023
    createSubject(
      "159101",
      "Applied Programming",
      "Software Engineering",
      2023,
      "Semester 1",
      "completed"
    ),
    createSubject(
      "161111",
      "Applied Statistics",
      "Science & Mathematics",
      2023,
      "Summer School",
      "completed"
    ),
    createSubject(
      "162103",
      "Introductory Biology",
      "Science & Mathematics",
      2023,
      "Summer School",
      "completed"
    ),
    createSubject(
      "247112",
      "Science and Sustainability for ICT",
      "Information Technology",
      2023,
      "Semester 1",
      "completed"
    ),
  
    // 2024
    createSubject(
      "119120",
      "Plants for Agriculture and Horticulture",
      "Agriculture",
      2024,
      "Summer School",
      "completed"
    ),
    createSubject(
      "158225",
      "Systems Analysis and Modelling",
      "Information Technology",
      2024,
      "Semester 1",
      "completed"
    ),
    createSubject(
      "158258",
      "Web Development",
      "Software Engineering",
      2024,
      "Semester 2",
      "completed"
    ),
    createSubject(
      "159102",
      "Computer Science and Programming",
      "Computer Science",
      2024,
      "Semester 2",
      "completed"
    ),
    createSubject(
      "160105",
      "Methods of Mathematics",
      "Science & Mathematics",
      2024,
      "Summer School",
      "completed"
    ),
  
    // 2025
    createSubject(
      "159201",
      "Algorithms and Data Structures",
      "Computer Science",
      2025,
      "Semester 1",
      "completed"
    ),
    createSubject(
      "159234",
      "Object-Oriented Programming",
      "Software Engineering",
      2025,
      "Semester 1",
      "completed"
    ),
    createSubject(
      "159235",
      "Programming for Computer Graphics",
      "Computer Science",
      2025,
      "Semester 2",
      "completed"
    ),
    createSubject(
      "159251",
      "Software Engineering Design and Construction",
      "Software Engineering",
      2025,
      "Semester 2",
      "completed"
    ),
    createSubject(
      "159336",
      "Mobile Application Development",
      "Software Engineering",
      2025,
      "Semester 2",
      "completed"
    ),
  
    // 2026
    createSubject(
      "159342",
      "Operating Systems and Networks",
      "Computer Science",
      2026,
      "Semester 1",
      "studied",
      0
    ),
    createSubject(
      "159352",
      "Advanced Web Development",
      "Software Engineering",
      2026,
      "Semester 1",
      "completed"
    ),
    createSubject(
      "286251",
      "Equine Behaviour, Training and Welfare",
      "Animal Science",
      2026,
      "Semester 2",
      "completed"
    ),

    // Summer School 2026–2027
{
    ...createSubject(
      "15112",
      "Accounting for Business",
      "Business",
      2026,
      "Summer School",
      "in-progress"
    ),
    description:
      "Developing an understanding of accounting principles, financial information and their application to business decision-making.",
    topics: [
      "Accounting Principles",
      "Financial Reporting",
      "Business Performance",
      "Financial Decision-Making",
    ],
  },
  {
    ...createSubject(
      "117225",
      "Animal Production through to Carcass Classification",
      "Animal Science",
      2026,
      "Summer School",
      "in-progress"
    ),
    description:
      "Exploring livestock production systems and the relationship between animal management, production performance and carcass classification.",
    topics: [
      "Livestock Production",
      "Animal Management",
      "Carcass Classification",
      "Production Systems",
    ],
  },
  
    // 2027
    createSubject(
      "159341",
      "Programming Languages, Algorithms and Concurrency",
      "Computer Science",
      2027,
      "Semester 1",
      "upcoming"
    ),
    createSubject(
      "158359",
      "User Experience Design",
      "Information Technology",
      2027,
      "Semester 2",
      "upcoming"
    ),
    createSubject(
      "159356",
      "Software Engineering Capstone Project",
      "Software Engineering",
      2027,
      "Semester 2",
      "upcoming"
    ),
  ];
  
  export const subjectCategories = [
    "All subjects",
    "Software Engineering",
    "Computer Science",
    "Information Technology",
    "Science & Mathematics",
    "Business",
    "Animal Science",
    "Agriculture",
    "Agribusiness",
  ];