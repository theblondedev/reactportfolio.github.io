export const projects = [
    {
      id: 1,
      category: "E-commerce",
      type: "Professional Experience",
      title: "E-commerce Platform Migration",
      slug: "ecommerce-platform-migration",
      description:
        "Transitioning an established furniture retailer from a custom Magento platform to Shopify Plus, focusing on scalability, operational efficiency, customer experience and reducing ongoing development costs.",
      image: "/public/images/projectssectionmodiva.png",
      imageCaption: "Illustrative imagery — Modiva Shopify theme.",
      featured: true,
      status: "completed",
      featured: true,
        flagship: true,
        status: "completed",
      tags: [
        "Shopify Plus",
        "Adobe Commerce",
        "ERP Integration",
        "Digital Strategy",
      ],
      architecture: {
        description:
          "Connecting commerce, business operations, product discovery and customer engagement.",
      
        previousPlatform: "Adobe Commerce",
      
        core: {
          name: "Shopify Plus",
          role: "Commerce Platform",
        },
      
        systems: [
          {
            name: "Pronto ERP",
            role: "Business Operations",
            description: "Product data, inventory and business processes.",
          },
          {
            name: "Tagalys",
            role: "Product Discovery & Merchandising",
            description:
              "Product discovery, collection merchandising and product sorting, replacing the previous Algolia solution.",
          },
          {
            name: "Klaviyo",
            role: "Customer Engagement",
            description: "Email marketing and customer automation.",
          },
          {
            name: "GA4",
            role: "Analytics",
            description: "Website performance and customer behaviour.",
          },
        ],
      },

      demoUrl: "",
      githubUrl: "",
      
      overview: `This project involved transitioning an established furniture retailer from a heavily customised Adobe Commerce (Magento) environment to Shopify Plus.

The migration presented an opportunity to rethink the existing e-commerce architecture, simplify digital operations and create a more sustainable platform for future growth.

A key strategic decision was to prioritise native Shopify functionality wherever possible, reducing unnecessary technical complexity and reliance on external development resources.

The project was delivered within an eight-week timeframe, balancing business requirements, technical integrations, customer experience and operational continuity.`,

objectives: [
  "Transition from a heavily customised Magento environment to Shopify Plus.",
  "Simplify the existing e-commerce technology stack.",
  "Reduce reliance on external developers for everyday website management.",
  "Improve internal ownership of digital operations.",
  "Maintain essential business integrations and operational workflows.",
  "Establish a scalable foundation for future e-commerce growth.",
  "Reassess third-party applications to better align the technology stack with business and merchandising requirements.",
],

responsibilities: [
  "Contributed to platform migration planning, requirements gathering and implementation coordination.",
  "Evaluated native Shopify functionality against existing business requirements.",
  "Coordinated with external development partners and internal stakeholders.",
  "Supported product catalogue management, product data structures and metafield configuration.",
  "Supported ERP integration requirements and inventory-related functionality.",
  "Conducted user acceptance testing across key customer journeys and website functionality.",
  "Identified, documented and coordinated the resolution of technical and customer experience issues.",
  "Supported launch readiness and ongoing post-launch optimisation.",
  "Supported the transition from Algolia to Tagalys as part of the wider e-commerce platform migration.",
],

challenges: [
  "Balancing existing business requirements with a more streamlined platform architecture.",
  "Determining which legacy customisations were necessary and which could be replaced with native functionality.",
  "Maintaining product data consistency across the e-commerce platform and connected business systems.",
  "Coordinating technical dependencies within a compressed delivery timeframe.",
  "Ensuring product availability, search, filtering and fulfilment information supported customer needs.",
],

outcomes: [
  "Successfully transitioned the e-commerce platform to Shopify Plus within eight weeks.",
  "Established a more streamlined platform architecture centred around native functionality.",
  "Created a foundation for greater internal ownership of website management.",
  "Established a platform intended to reduce ongoing custom development requirements.",
  "Created opportunities for continuous improvement across merchandising, analytics and customer experience.",
  "Implemented Tagalys as the new product discovery and merchandising solution, replacing Algolia.",
],

lessons: [
  "Technology decisions should be guided by business requirements rather than complexity alone.",
  "Native platform functionality can provide significant strategic value when implemented effectively.",
  "Product data quality and systems integration are fundamental to successful e-commerce operations.",
  "User acceptance testing should consider both customer journeys and internal business processes.",
  "A successful platform launch is the beginning of continuous optimisation, rather than the end of a project.",
],
duration: "8 weeks",
year: "2026",
    },
    {
      id: 2,
      category: "Software Engineering",
      type: "University Project",
      title: "Airline Booking Application",
      slug: "airline-booking-application",
      description:
        "A full-stack web application designed to manage flight schedules, passengers and bookings, combining database design, application development and user experience.",
      image: "/public/images/projectssectionairlinebookingapp.png",
      featured: true,
      status: "completed",
      tags: [
        "Next.js",
        "React",
        "MongoDB",
        "REST APIs",
      ],
      architecture: {
        description:
          "A full-stack web application combining a responsive user interface, server-side application logic, cloud-hosted data and deployment infrastructure.",
      
        core: {
          name: "Next.js",
          role: "Full-Stack Application Framework",
        },
      
        systems: [
          {
            name: "React",
            role: "Front-End Development",
            description:
              "Reusable components, interactive interfaces and the customer booking experience.",
          },
          {
            name: "REST APIs",
            role: "Application Logic",
            description:
              "Communication between the user interface and back-end application functionality.",
          },
          {
            name: "MongoDB Atlas",
            role: "Database",
            description:
              "Cloud-hosted storage for airports, flights, passenger records and booking data.",
          },
          {
            name: "Vercel",
            role: "Cloud Deployment",
            description:
              "Hosting and deployment of the Next.js web application.",
          },
        ],
      },
      highlights: [
        {
          value: "6",
          label: "Airports",
          icon: "map-pin",
        },
        {
          value: "3,855",
          label: "Passenger records",
          icon: "users",
        },
        {
          value: "3",
          label: "Aircraft types",
          icon: "plane",
        },
      ],
      demoUrl: "https://airlinebookingapp.vercel.app",
      githubUrl: "",
      overview: `Developed as part of my software engineering studies, this project involved building a full-stack airline booking application using Next.js and MongoDB.

The application was designed around a regional airline scenario, incorporating airport information, flight routes, aircraft configurations, passenger records and booking functionality.

The project provided an opportunity to explore how real-world business requirements can be translated into database structures, application logic and user-facing interfaces.

Development focused on combining front-end usability with back-end functionality to create a cohesive booking experience.`,

objectives: [
  "Develop a functional full-stack airline booking application.",
  "Design a database structure to support airports, passengers, flights and bookings.",
  "Create an intuitive interface for searching and booking flights.",
  "Integrate front-end components with back-end application functionality.",
  "Deploy the application to a cloud hosting environment.",
],

responsibilities: [
  "Designed and developed the application using Next.js and React.",
  "Structured and managed application data using MongoDB Atlas.",
  "Developed API functionality to support application operations.",
  "Created user interfaces for flight searches and booking journeys.",
  "Configured airport, route and aircraft data.",
  "Deployed the application using Vercel.",
],

challenges: [
  "Translating airline booking requirements into a practical application data model.",
  "Managing relationships between airports, flights, aircraft and passenger records.",
  "Connecting front-end interactions with back-end application logic.",
  "Maintaining consistency between application functionality and stored data.",
  "Configuring the application for cloud deployment.",
],

outcomes: [
  "Developed a full-stack airline booking application.",
  "Established a cloud-hosted MongoDB database.",
  "Created a user-facing interface for flight discovery and bookings.",
  "Deployed the application to Vercel.",
  "Developed practical experience across the full application development lifecycle.",
],

lessons: [
  "Database design has a significant influence on application functionality and scalability.",
  "Understanding business requirements is essential before implementing technical solutions.",
  "Separating application responsibilities improves maintainability.",
  "User experience should be considered alongside technical functionality.",
  "Cloud deployment introduces additional considerations beyond local development.",
],
    },
    {
      id: 3,
      category: "Software Engineering",
      type: "Personal Project",
      title: "Personal Finance & Expense Tracker",
      slug: "expense-tracker",
      description:
        "An interactive personal finance dashboard designed to track income and expenses, visualise financial data and support better financial decision-making.",
      image: "/images/reactimg.png",
      featured: true,
      status: "completed",
      tags: [
        "React",
        "CSS",
        "Data Visualisation",
      ],
      architecture: {
        description:
          "A front-end application combining interactive components, financial data and user interface design.",
      
        core: {
          name: "React",
          role: "Application Framework",
        },
      
        systems: [
          {
            name: "JavaScript",
            role: "Application Logic",
            description:
              "Financial calculations, data handling and interactive functionality.",
          },
          {
            name: "CSS",
            role: "User Interface",
            description:
              "Visual styling, layout and presentation of financial information.",
          },
          {
            name: "React State",
            role: "State Management",
            description:
              "Managing dynamic income and expense information within the application.",
          },
          {
            name: "Netlify",
            role: "Deployment",
            description:
              "Hosting and deployment of the front-end application.",
          },
        ],
      },
      demoUrl: "https://incomeandexpensesreact.netlify.app/",
      githubUrl:
        "https://github.com/theblondedev/expense-tracker-react",
        overview: `A personal finance application developed to explore how technology can simplify everyday financial management.

        The project focused on creating an interactive and accessible interface for tracking income and expenses, helping users better understand their financial position.
        
        It provided an opportunity to develop practical React skills while exploring the relationship between data, application state and user experience.`,
        
        objectives: [
          "Create a practical interface for managing income and expenses.",
          "Present financial information in an accessible and meaningful way.",
          "Develop reusable React components.",
          "Explore interactive data visualisation.",
        ],
        
        responsibilities: [
          "Designed and developed the application using React.",
          "Created the user interface and CSS styling.",
          "Implemented financial tracking functionality.",
          "Deployed the application using Netlify.",
        ],
        
        challenges: [
          "Managing dynamic financial data within the application.",
          "Presenting financial information clearly without overwhelming the user.",
          "Maintaining consistency between application state and the displayed interface.",
        ],
        
        outcomes: [
          "Developed an interactive personal finance application.",
          "Gained practical experience with React and component-based development.",
          "Deployed a publicly accessible application.",
        ],
        
        lessons: [
          "Clear data presentation is essential for effective dashboard design.",
          "Reusable components improve application maintainability.",
          "Practical applications provide valuable opportunities to develop technical skills.",
        ],
    },
    {
      id: 4,
      category: "Software Engineering",
      type: "University Project",
      title: "Psychological Profiling Application",
      slug: "psychological-profiling-application",
      description:
        "A web application exploring API development, data processing and cloud deployment using Python and FastAPI.",
      image: "/images/fastapiimg.png",
      featured: false,
      status: "completed",
      tags: [
        "Python",
        "FastAPI",
        "Docker",
        "REST APIs",
      ],
      architecture: {
        description:
          "A containerised Python application combining API development, application logic and cloud deployment.",
      
        core: {
          name: "FastAPI",
          role: "Back-End Framework",
        },
      
        systems: [
          {
            name: "Python",
            role: "Application Logic",
            description:
              "Core application functionality and data processing.",
          },
          {
            name: "REST APIs",
            role: "Application Interface",
            description:
              "Structured communication through API endpoints.",
          },
          {
            name: "Docker",
            role: "Containerisation",
            description:
              "Packaging application dependencies into a consistent runtime environment.",
          },
          {
            name: "Render",
            role: "Cloud Deployment",
            description:
              "Hosting and deployment of the containerised application.",
          },
        ],
      },
      demoUrl: "https://fastapiapp1.onrender.com",
      githubUrl:
        "https://github.com/theblondedev/fastapiapp1",
        overview: `Developed as part of my software engineering studies, this project explored back-end application development using Python and FastAPI.

        The application provided an opportunity to work with API development, data processing, containerisation and cloud deployment.
        
        Unlike my front-end projects, this assignment focused on understanding the infrastructure and application logic that support modern web services.`,
        
        objectives: [
          "Develop an application using Python and FastAPI.",
          "Explore REST API development and data processing.",
          "Containerise the application using Docker.",
          "Deploy the application to a cloud hosting environment.",
        ],
        
        responsibilities: [
          "Developed application functionality using Python.",
          "Implemented API endpoints using FastAPI.",
          "Configured the Docker environment.",
          "Troubleshot application and deployment issues.",
          "Deployed the application using Render.",
        ],
        
        challenges: [
          "Understanding API request and response structures.",
          "Configuring application dependencies.",
          "Troubleshooting Docker configuration and deployment issues.",
          "Transitioning from local development to a cloud-hosted environment.",
        ],
        
        outcomes: [
          "Developed a Python-based API application.",
          "Gained practical experience with application containerisation.",
          "Successfully deployed the application to a cloud environment.",
        ],
        
        lessons: [
          "Consistent development environments help improve deployment reliability.",
          "Clear API structures are important for maintainable applications.",
          "Deployment and infrastructure are essential parts of the software development lifecycle.",
        ],
    },
    {
      id: 5,
      category: "Software Engineering",
      type: "Learning Project",
      title: "Netflix Homepage Recreation",
      slug: "netflix-homepage",
      description:
        "An early front-end development project exploring responsive layouts, CSS styling and the recreation of a familiar digital interface.",
      image: "/images/netfliximg.png",
      featured: false,
      status: "completed",
      tags: [
        "HTML",
        "CSS",
        "Front-end Development",
      ],
      demoUrl: "",
      githubUrl:
        "https://github.com/theblondedev/netflixhomepage.git",
        overview: `One of my earlier front-end development projects, this exercise involved recreating the visual layout of the Netflix homepage using HTML and CSS.

        The project helped establish my understanding of web development fundamentals, including page structure, styling, layout and visual hierarchy.
        
        It represents an early stage in my development journey before progressing into React and full-stack application development.`,
        
        objectives: [
          "Develop foundational HTML and CSS skills.",
          "Recreate a familiar website interface.",
          "Explore page layouts, typography and visual styling.",
        ],
        
        responsibilities: [
          "Created the HTML page structure.",
          "Implemented CSS styling and layout.",
          "Recreated visual elements from the reference interface.",
        ],
        
        challenges: [
          "Translating a visual reference into HTML and CSS.",
          "Managing element positioning and spacing.",
        ],
        
        outcomes: [
          "Completed a front-end homepage recreation.",
          "Established foundational web development skills.",
        ],
        
        lessons: [
          "Strong HTML and CSS fundamentals support more advanced front-end development.",
          "Attention to spacing, typography and layout contributes to effective user interface design.",
        ],
    },
  ];
  
  export const projectCategories = [
    "All projects",
    "E-commerce",
    "Software Engineering",
    "Agriculture & AgTech",
  ];