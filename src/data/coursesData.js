const coursesData = {
  "Full Stack Mastery": {
    title: "Full Stack Mastery",
    shortDescription: "Master HTML/CSS/JS, React, and Node.js for web apps.",
    longDescription: `Welcome to the Full Stack Mastery course — your ultimate guide to understanding and mastering web development, front-end, and back-end technologies.
This is the only course you need to go from beginner to full-stack proficient. Whether you're an aspiring developer, hobbyist, or career changer, this course equips you with everything you need to build modern web applications with confidence.
✔️ Learn from experts like Brendan Eich and Ryan Dahl (guest content).
✔️ Build responsive UIs, create APIs, handle databases, and deploy apps.
✔️ Explore web security, RESTful services, and full-stack project development.
By the end of the course, you’ll understand the technical fundamentals and the practical tools to thrive in the software development world.`,
    requirements: [
      "No programming experience needed — everything is taught from scratch",
      "A computer with internet access",
      "No paid software required — free tools will be used",
      "We guide you through editor setups, IDE installations, and code repositories",
    ],
    image: "/new-img/learn1.png",
    instructor: {
      name: "Brendan Eich",
      image: "/new-img/brendan.png",
      coursesCount: 3,
      rating: 4.9,
      reviews: 4200,
      students: 32000,
      bio: [
        "Brendan Eich is the creator of JavaScript and a pioneer of modern web development. With groundbreaking work in browser technologies, Brendan has inspired developers, entrepreneurs, and academics worldwide.",
        "This course compiles expert insights, practical skills, and real-world tools to help you thrive in the evolving software economy. The focus is on demystifying complex concepts and applying them to hands-on projects.",
      ],
    },
    originalPrice: 74.99,
    finalPrice: 12.99,
    studentCount: 1250,
    revenue: 24800,
    certificate: true,
    learn: [
      "Understand the basics of HTML, CSS, and JavaScript",
      "How web browsers render pages securely",
      "Why React is used for building user interfaces",
      "Set up a development environment and version control with Git",
      "Learn Node.js for server-side programming",
      "Explore Express.js for building high-performance APIs",
    ],
    finalProject: {
      title: "Launch Your Own Web App & API",
      description:
        "Combine your knowledge of front-end and back-end to create and deploy a functional web application with a RESTful API.",
      deliverables: [
        "React front-end code",
        "Node.js back-end with database integration",
        "Deployment report with hosting links and repo",
      ],
      evaluationCriteria: [
        "Code quality & security practices",
        "Functionality of the app",
        "Creativity and real-world use case",
      ],
    },
    courses: [
      {
        title: "HTML/CSS Basics",
        description: "Learn what HTML and CSS are and how they work.",
        duration: "1 hour",
        image: "/new-img/learn1.png",
        resources: ["PDF", "Discussion Group"],
        pdfs: [
          {
            label: "HTML Introduction",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "CSS Setup Guide",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Best Practices",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
        ],
        videos: [
          { label: "Course Video", src: "/new-img/video.mp4" },
          { label: "Course Video 1", src: "/new-img/video2.mp4" },
        ],
        labs: [
          {
            title: "HTML Page Setup",
            shortDescription: "Quick intro to HTML page setup",
            longDescription: "Set up a basic HTML page using VS Code and add styles with CSS step by step.",
            objectives: [
              "Install VS Code",
              "Create an HTML file",
              "Add CSS styles"
            ],
            deliverables: ["Screenshot of page", "HTML/CSS code"],
            resources: [
              { label: "VS Code Guide", url: "https://code.visualstudio.com/" }
            ]
          }
        ],
        quiz: {
          title: "HTML/CSS Basics Quiz",
          questions: [
            {
              question: "Who created JavaScript?",
              options: [
                "Tim Berners-Lee",
                "Brendan Eich",
                "Elon Musk",
                "Linus Torvalds",
              ],
              answer: "Brendan Eich",
            },
            {
              question: "What is the main purpose of CSS?",
              options: ["Logic", "Structure", "Styling", "Database"],
              answer: "Styling",
            },
            {
              question: "What does HTML stand for?",
              options: [
                "Hyper Text Markup Language",
                "High Tech Markup Language",
                "Hyper Tool Markup Language",
                "None",
              ],
              answer: "Hyper Text Markup Language",
            },
            {
              question: "Which year was HTML first proposed?",
              options: ["1989", "1991", "1993", "1995"],
              answer: "1989",
            },
            {
              question: "Smallest heading tag in HTML?",
              options: ["h1", "h2", "h3", "h6"],
              answer: "h6",
            },
          ],
        },
      },
      {
        title: "React & Front-End",
        description: "Explore React and component basics.",
        duration: "2 hours",
        image: "/new-img/learn1.png",
        resources: ["PDF Notes", "Practice Labs"],
        pdfs: [
          {
            label: "React Basics",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Component Guide",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Best Practices",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
        ],
        videos: [
          { label: "Course Video", src: "/new-img/video.mp4" },
          { label: "Course Video 1", src: "/new-img/video2.mp4" },
        ],
        labs: [
          {
            title: "Build a React Component",
            shortDescription: "Write your first React component",
            longDescription: "Hands-on practice building a React app using Create React App and deploying it to a host.",
            objectives: [
              "Set up Create React App",
              "Create a simple component",
              "Run locally",
              "Test functionality"
            ],
            deliverables: [
              "App screenshot",
              "Deployed app link"
            ],
            resources: [
              { label: "React Docs", url: "https://reactjs.org/docs/" },
              { label: "Create React App", url: "https://create-react-app.dev/" }
            ]
          }
        ],
        quiz: {
          title: "React Quiz",
          questions: [
            {
              question: "Who created React?",
              options: [
                "Facebook",
                "Google",
                "Microsoft",
                "Apple",
              ],
              answer: "Facebook",
            },
            {
              question: "What is JSX?",
              options: ["CSS", "HTML", "Syntax extension", "Database"],
              answer: "Syntax extension",
            },
            {
              question: "What is a React component?",
              options: [
                "Function or class",
                "Database table",
                "Server",
                "Browser",
              ],
              answer: "Function or class",
            },
            {
              question: "What is React's state management?",
              options: ["useState", "useEffect", "useContext", "All"],
              answer: "All",
            },
            {
              question: "Main language for React?",
              options: ["JavaScript", "Python", "Java", "C++"],
              answer: "JavaScript",
            },
          ],
        },
      },
      {
        title: "Node.js Back-End",
        description: "Explore Node.js and API basics.",
        duration: "4 hours",
        instructor: "Ryan Dahl",
        image: "/new-img/learn1.png",
        resources: ["PDF Notes", "Practice Labs"],
        pdfs: [
          {
            label: "Node.js Overview",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "API Development Guide",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Security Tips",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
        ],
        videos: [
          { label: "Course Video", src: "/new-img/video.mp4" },
          { label: "Course Video 1", src: "/new-img/video2.mp4" },
        ],
        labs: [
          {
            title: "Build a Node.js API",
            shortDescription: "Create your first Node.js API",
            longDescription: "Using Express, build a simple REST API and test it locally.",
            objectives: [
              "Install Node.js",
              "Set up Express project",
              "Create routes",
              "Test with Postman"
            ],
            deliverables: [
              "API source code",
              "Endpoint responses"
            ],
            resources: [
              { label: "Node.js Docs", url: "https://nodejs.org/en/docs/" },
              { label: "Express Guide", url: "https://expressjs.com/" }
            ]
          }
        ],
        quiz: {
          title: "Node.js Quiz",
          questions: [
            {
              question: "Which language is used for Node.js?",
              options: ["JavaScript", "Python", "Java", "Go"],
              answer: "JavaScript",
            },
            {
              question: "What is NPM?",
              options: ["Package manager", "Database", "Browser", "$0.1"],
              answer: "Package manager",
            },
            {
              question: "Node.js runtime environment?",
              options: [
                "V8 Engine",
                "JVM",
                "CLR",
                "Python Interpreter",
              ],
              answer: "V8 Engine",
            },
            {
              question: "Popular framework for Node.js?",
              options: ["Express", "React", "Angular", "Vue"],
              answer: "Express",
            },
            {
              question: "Known for asynchronous I/O?",
              options: ["Node.js", "Python", "Java", "C#"],
              answer: "Node.js",
            },
          ],
        },
      },
    ],
  },
  "Backend Development": {
    title: "Backend Development",
    shortDescription: "Learn API development with Node.js and databases.",
    longDescription: `Get hands-on with Node.js and learn how to create, test, and deploy back-end services. This is your one-stop solution for server-side development, including APIs, databases, and integrations.
Whether you're aiming to build your own web services or seeking a career as a back-end developer, this course will walk you through the real-world skills needed to succeed in the fast-paced software world.
✔️ Master Node.js with hands-on projects.
✔️ Deploy APIs using tools like Express and MongoDB.
✔️ Understand database integration with back-end services.
By the end, you’ll have deployed your own API and gained job-ready skills.`,
    requirements: [
      "Basic JavaScript knowledge recommended",
      "A laptop and internet connection",
      "No prior back-end experience needed",
      "Free tools like Node.js, Express, MongoDB will be used",
    ],
    image: "/new-img/learn2.png",
    instructor: {
      name: "Ryan Dahl",
      image: "/new-img/ryan.png",
      coursesCount: 5,
      rating: 4.7,
      reviews: 1800,
      students: 15000,
      bio: [
        "Ryan Dahl is the creator of Node.js and a full-stack engineer who has worked with multiple tech startups. His passion lies in teaching back-end development and turning front-end developers into full-stack engineers.",
        "He’s known for his clear explanations, industry-relevant demos, and practical advice for building secure server-side applications.",
      ],
    },
    originalPrice: 80.99,
    finalPrice: 14.99,
    studentCount: 890,
    revenue: 13400,
    certificate: true,
    learn: [
      "Write and deploy APIs using Node.js and Express",
      "Test and debug APIs with tools like Postman",
      "Use MongoDB for database management",
      "Interact with databases via ORMs",
      "Learn authentication and authorization",
      "Build your own RESTful service",
    ],
    finalProject: {
      title: "Create an API with Database Integration",
      description:
        "Develop a full back-end service that handles user data and integrates with a MongoDB database.",
      deliverables: [
        "Express API code",
        "MongoDB schema",
        "Documentation and deployment details",
      ],
      evaluationCriteria: [
        "API correctness",
        "Database integration",
        "Security and performance",
      ],
    },
    courses: [
      {
        title: "Node.js Programming",
        description: "Write your first back-end services using Node.js.",
        duration: "3 hours",
        image: "/new-img/learn2.png",
        resources: ["GitHub Code", "PDF Cheat Sheet"],
        videos: [
          { label: "Course Video", src: "/new-img/video.mp4" },
          { label: "Course Video 1", src: "/new-img/video2.mp4" },
        ],
        pdfs: [
          {
            label: "Node.js Basics",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Cheat Sheet",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Best Practices",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
        ],
        labs: [
          {
            title: "Create Your First API",
            shortDescription: "Hands-on REST API creation",
            longDescription: "Write and run a basic Express API on local server.",
            objectives: [
              "Set up Node.js environment",
              "Create Express routes",
              "Handle requests",
              "Test endpoints"
            ],
            deliverables: [
              "API code",
              "Local server address"
            ],
            resources: [
              { label: "Express Docs", url: "https://expressjs.com/" },
              { label: "REST Standards", url: "https://restfulapi.net/" }
            ]
          }
        ],
        quiz: {
          title: "Node.js Programming Quiz",
          questions: [
            {
              question:
                "Which runtime is primarily used for Node.js?",
              options: ["V8", "JVM", "CLR", "Python"],
              answer: "V8",
            },
            {
              question: "What does REST stand for?",
              options: [
                "Representational State Transfer",
                "Remote Execution Service Transfer",
                "Real-time State Transfer",
                "None",
              ],
              answer: "Representational State Transfer",
            },
            {
              question:
                "Which module is used to create HTTP servers in Node.js?",
              options: ["fs", "http", "path", "url"],
              answer: "http",
            },
            {
              question:
                "What data type is commonly used for JSON in Node.js?",
              options: ["Object", "Array", "String", "All"],
              answer: "All",
            },
            {
              question:
                "Which tool is commonly used with Node.js for testing APIs?",
              options: ["Postman", "Jest", "Mocha", "All of the above"],
              answer: "All of the above",
            },
          ],
        },
      },
      {
        title: "Deploy to Cloud",
        description: "Learn how to deploy back-end services to the cloud.",
        duration: "1.5 hours",
        image: "/new-img/learn2.png",
        resources: ["Infographic", "Project Template"],
        videos: [
          { label: "Course Video", src: "/new-img/video.mp4" },
          { label: "Course Video 1", src: "/new-img/video2.mp4" },
        ],
        pdfs: [
          {
            label: "Cloud Deployment",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Heroku Guide",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Verification Steps",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
        ],
        labs: [
          {
            title: "Deploy API",
            shortDescription: "Deploy and verify an API",
            longDescription: "Deploy your API to Heroku and test it online.",
            objectives: [
              "Set up Heroku account",
              "Deploy using CLI",
              "Verify endpoints",
              "Interact with API"
            ],
            deliverables: [
              "Deployed URL",
              "Verification screenshot"
            ],
            resources: [
              { label: "Heroku Guide", url: "https://devcenter.heroku.com/" },
              { label: "Node Deployment", url: "https://devcenter.heroku.com/articles/deploying-nodejs" }
            ]
          }
        ],
        quiz: {
          title: "Deploy to Cloud Quiz",
          questions: [
            {
              question:
                "Which platform can be used to deploy Node.js apps easily?",
              options: ["Heroku", "AWS", "Azure", "All"],
              answer: "All",
            },
            {
              question:
                "What is the purpose of environment variables in deployment?",
              options: [
                "To store sensitive data",
                "To speed up code",
                "To reduce fees",
                "None",
              ],
              answer: "To store sensitive data",
            },
            {
              question:
                "Which network is used for testing deployments?",
              options: ["Localhost", "Staging", "Production", "All"],
              answer: "Staging",
            },
            {
              question:
                "What is required to deploy a Node.js app?",
              options: [
                "package.json",
                "Only code",
                "Database",
                "Private key",
              ],
              answer: "package.json",
            },
            {
              question:
                "Which tool can interact with a deployed API?",
              options: [
                "Postman",
                "Browser",
                "Curl",
                "All of the above",
              ],
              answer: "All of the above",
            },
          ],
        },
      },
    ],
  },
  "Frontend Mastery": {
    title: "Frontend Mastery",
    shortDescription: "Master React, UI/UX, and modern front-end strategies.",
    longDescription: `This course is your all-in-one package for understanding front-end development, creating responsive UIs, managing state, and diving deep into user experience (UX) design.
Ideal for designers, developers, and web enthusiasts — this course helps you create engaging web interfaces and build component-based applications.
✔️ Build and deploy React apps on platforms like Vercel.
✔️ Design UI/UX strategies and components.
✔️ Learn how to turn designs into interactive experiences.
You’ll get step-by-step guidance, cheat sheets, and walkthroughs to make every complex concept easy to understand.`,
    requirements: [
      "No design or coding experience required",
      "Interest in web design, UI, or front-end",
      "A computer with browser access",
      "We'll walk you through tools like VS Code and React platforms",
    ],
    image: "/new-img/learn.png",
    instructor: {
      name: "UI Expert",
      image: "/new-img/ui.png",
      coursesCount: 4,
      rating: 4.6,
      reviews: 950,
      students: 10200,
      bio: [
        "UI Expert is a front-end developer and educator who’s helped thousands of designers turn their ideas into interactive web apps. With deep experience in frameworks like React, she makes the front-end space accessible to all.",
        "She focuses on simplifying components and guiding developers through state management, responsiveness, and user-driven designs.",
      ],
    },
    originalPrice: 84.99,
    finalPrice: 16.99,
    studentCount: 670,
    revenue: 20100,
    certificate: true,
    learn: [
      "What React is and how it functions",
      "How to build components and manage state",
      "How to create and deploy front-end apps",
      "Build and deploy UI projects",
      "Understand hooks and effects",
      "Use platforms like Vercel, Netlify, and GitHub Pages",
    ],
    finalProject: {
      title: "Responsive Web App with UI Components",
      description:
        "Build a full front-end app with responsive design and state management features.",
      deliverables: [
        "React component library",
        "Frontend interface",
        "State management integration",
      ],
      evaluationCriteria: [
        "UI features and responsiveness",
        "Integration with hooks",
        "User experience implementation",
      ],
    },
    courses: [
      {
        title: "Building UIs",
        description: "Learn how to build and style UIs.",
        duration: "2 hours",
        image: "/new-img/learn.png",
        resources: ["Design Guide", "Component Tips"],
        videos: [
          { label: "Course Video", src: "/new-img/video.mp4" },
          { label: "Course Video1", src: "/new-img/video2.mp4" },
        ],
        pdfs: [
          {
            label: "UI Basics",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Building Steps",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
        ],
        labs: [
          {
            title: "Build Your First Component",
            shortDescription: "Create a React component",
            longDescription: "Follow a step-by-step process to create and render a React component locally.",
            objectives: [
              "Set up React environment",
              "Create a component",
              "Render in browser",
              "Check functionality"
            ],
            deliverables: [
              "Component screenshot",
              "Render output"
            ],
            resources: [
              { label: "React Guide", url: "https://reactjs.org/" },
              { label: "VS Code Setup", url: "https://code.visualstudio.com/download" }
            ]
          }
        ],
        quiz: {
          title: "Building UIs Quiz",
          questions: [
            {
              question: "What does UI stand for?",
              options: [
                "User Interface",
                "Unique Identifier",
                "User Input",
                "None",
              ],
              answer: "User Interface",
            },
            {
              question:
                "Which tool is commonly used to build React UIs?",
              options: [
                "VS Code",
                "Eclipse",
                "IntelliJ",
                "Notepad",
              ],
              answer: "VS Code",
            },
            {
              question: "What is the role of components in React?",
              options: [
                "Reduce code reuse",
                "Reusable building blocks",
                "Increase complexity",
                "Prevent styling",
              ],
              answer: "Reusable building blocks",
            },
            {
              question: "Which platform is widely used for React apps?",
              options: ["Vercel", "AWS", "Azure", "Heroku"],
              answer: "Vercel",
            },
            {
              question: "Which hook is used for state in React?",
              options: [
                "useState",
                "useEffect",
                "useContext",
                "All",
              ],
              answer: "useState",
            },
          ],
        },
      },
      {
        title: "Intro to UX",
        description: "Understand user experience and responsive design.",
        duration: "2.5 hours",
        image: "/new-img/learn.png",
        resources: ["Design PDF", "Glossary"],
        videos: [
          { label: "Course Video", src: "/new-img/video.mp4" },
          { label: "Course Video1", src: "/new-img/video2.mp4" },
        ],
        pdfs: [
          {
            label: "UX Overview",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
          {
            label: "Responsive Guide",
            src: "/new-img/resources/sample-pdf-file.pdf",
          },
        ],
        labs: [
          {
            title: "Simulate Responsive Design",
            shortDescription: "Practice responsive UI",
            longDescription: "Use CSS media queries to make a page responsive on different devices.",
            objectives: [
              "Add media queries",
              "Test on browser tools",
              "Adjust layouts",
              "Record results"
            ],
            deliverables: [
              "Responsive screenshot",
              "CSS code"
            ],
            resources: [
              { label: "CSS Media Queries", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries" },
              { label: "Responsive PDF", url: "/new-img/resources/sample-pdf-file.pdf" }
            ]
          }
        ],
        quiz: {
          title: "Intro to UX Quiz",
          questions: [
            {
              question: "What does UX stand for?",
              options: [
                "User Experience",
                "Unique Experience",
                "User Extension",
                "None",
              ],
              answer: "User Experience",
            },
            {
              question: "Which is a common activity in UX?",
              options: [
                "Wireframing",
                "Prototyping",
                "User Testing",
                "All of the above",
              ],
              answer: "All of the above",
            },
            {
              question:
                "What is the main advantage of responsive design?",
              options: [
                "Works on all devices",
                "Increases load time",
                "Limits users",
                "None",
              ],
              answer: "Works on all devices",
            },
            {
              question:
                "Which CSS feature is used for responsive design?",
              options: ["Media Queries", "Flexbox", "Grid", "All"],
              answer: "All",
            },
            {
              question: "What risk is associated with poor UX?",
              options: [
                "User frustration",
                "High fees",
                "Fixed rates",
                "None",
              ],
              answer: "User frustration",
            },
          ],
        },
      },
    ],
  },
};
export default coursesData;