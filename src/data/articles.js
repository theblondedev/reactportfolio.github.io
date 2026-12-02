export const articles = [
  {
    id: 1,
    category: "E-commerce",
    title: "Behind the scenes of an e-commerce platform migration",
    slug: "ecommerce-platform-migration",
    description:
      "Exploring the complexities, challenges and lessons involved in moving from Magento to Shopify.",
    image: "/public/journal/shopifymigration.png",
    featured: true,
    status: "published",
    publishedAt: "2026-12-02",
    tags: [
      "Shopify",
      "Magento",
      "Digital Transformation",
    ],
    content: [
      {
        heading: "More than a website migration",
        paragraphs: [
          "An e-commerce platform migration is more than moving products and content from one system to another. It's an opportunity to rethink how a digital business operates.",

          "From platform architecture and systems integration to customer experience and operational efficiency, every decision has a broader business impact.",
        ],
      },
      {
        heading: "Simplifying the technology stack",
        paragraphs: [
          "One of the key considerations when transitioning from a custom Magento environment to Shopify is understanding where complexity adds value and where it creates unnecessary operational overhead.",

          "A more streamlined platform can give internal teams greater ownership of their digital operations while reducing reliance on external development resources.",
        ],
      },
      {
        heading: "Looking ahead",
        paragraphs: [
          "This experience has strengthened my interest in the intersection of technology, business strategy and digital customer experience.",
        ],
      },
    ],
  },
  {
    id: 2,
    category: "Software Engineering",
    title: "Building an airline booking application",
    slug: "airline-booking-application",
    description:
      "Lessons from developing a booking application using Next.js, MongoDB and modern web technologies.",
    image: "/public/journal/airlinebookingapp.png",
    featured: true,
    status: "draft",
    publishedAt: null,
    tags: [
      "Next.js",
      "MongoDB",
      "Application Development",
    ],
    content: [],
  },
  {
    id: 3,
    category: "Agriculture",
    title: "Understanding Australian beef production systems",
    slug: "australian-beef-production",
    description:
      "Exploring breeding, backgrounding, finishing and cattle trading within the Australian beef industry.",
    image: "/public/journal/cattleproduction.png",
    featured: true,
    status: "published",
    publishedAt: "2026-12-02",
    tags: [
      "Beef Cattle",
      "Livestock",
      "Agribusiness",
    ],
    content: [],
  },
];

export const categories = [
  "All articles",
  "E-commerce",
  "Software Engineering",
  "Agriculture",
  "AgTech",
];