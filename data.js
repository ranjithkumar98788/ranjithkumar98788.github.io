/* =====================================================================
   PORTFOLIO CONTENT  —  this is the ONLY file you need to edit.
   ---------------------------------------------------------------------
   Rules for safe editing:
   • Keep the quotes "..." around every piece of text.
   • Keep the comma , after every item in a list.
   • If your text needs a double quote, use ' instead.
   • To hide a field, set it to "" (empty quotes). Empty fields are hidden.
   • Save, then refresh the page (or commit on GitHub) to see changes.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- Who you are ---------- */
  name: "Ranjith Kumar Patil",
  role: "Senior Full Stack Developer",
  headline: "I build software that moves money.",
  tagline:
    "6+ years shipping banking, payments and insurance platforms end to end, from Angular screens to Java and Spring Boot microservices on AWS.",
  location: "Walker, Michigan",
  availability: "Open to Senior Full Stack and Java roles",
  photo: "assets/ranjith-photo.jpg",

  /* ---------- Links (leave "" to hide) ---------- */
  email: "patilranjithkumar49@gmail.com",
  phone: "",   // kept off the public site on purpose
  linkedin: "https://www.linkedin.com/in/patil-ranjith-kumar/",
  github: "https://github.com/ranjithkumar98788",
  credly: "https://www.credly.com/users/ranjith-kumar-patil",
  resumeFile: "assets/Ranjith_Kumar_Patil_Resume.pdf",

  /* ---------- Scrolling strip under the hero ---------- */
  marquee: ["Capital One", "ICICI", "Amazon", "AIG", "Microsoft Certified", "Java 21", "Spring Boot", "Angular", "AWS", "Kafka"],

  /* ---------- The big statement (words light up as you scroll) ---------- */
  statement:
    "Banking at Capital One. Payments at ICICI. Scale at Amazon. Insurance at AIG. Six years of writing code where every bug costs real money, so I build it to be fast, secure and tested.",

  /* ---------- Headline numbers (number + text after it) ---------- */
  stats: [
    { value: 6,   suffix: "+",  label: "years building enterprise software" },
    { value: 1.5, suffix: "M+", label: "payment transactions a day at ICICI" },
    { value: 500, suffix: "K+", label: "order events a day at Amazon" },
    { value: 40,  suffix: "%",  label: "fewer production defects at Capital One" }
  ],

  /* ---------- Why hire me ---------- */
  why: [
    { title: "End to end, for real",
      text: "I own a feature from the Angular screen to the Spring Boot service, the Kafka event, the database and the AWS deployment. No hand-off gaps." },
    { title: "Built for money and scale",
      text: "1.5M+ payments a day, SWIFT and ISO 20022 formats, 99.9% uptime through peak sales. I design for production pressure from day one." },
    { title: "Quality you can measure",
      text: "Test coverage from 62% to 88%, 40% fewer defects, deployments from 2 hours to 20 minutes. I leave codebases better than I found them." }
  ],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    {
      company: "Capital One",
      title: "Senior Java Full Stack Developer",
      dates: "Apr 2025 – Present",
      domain: "Banking · Credit card servicing",
      points: [
        "Led design and delivery of full-stack banking applications with Angular, TypeScript, Java 17 and Spring Boot across 3 credit card servicing modules.",
        "Cut initial page load time by 35% with lazy loading, route guards, HTTP interceptors and RxJS.",
        "Integrated 12+ downstream banking systems through REST and SOAP services built with Spring MVC, WebFlux and JAX-WS.",
        "Shrank deployments from 2 hours to 20 minutes with Jenkins pipelines, and ran code reviews for a 9-member team.",
        "Raised test coverage from 62% to 88% with JUnit, Mockito, Jasmine, Karma and Playwright."
      ],
      tech: ["Angular", "TypeScript", "Java 17", "Spring Boot", "AWS EKS", "Lambda", "Kafka", "Docker", "OAuth 2.0"]
    },
    {
      company: "ICICI",
      title: "Senior Java Full Stack Developer",
      dates: "Mar 2023 – Jul 2024",
      domain: "Banking · Payments",
      points: [
        "Built Java 17 and Spring Boot microservices handling 1.5M+ payment transactions a day.",
        "Extended Spring Batch workflows for SWIFT MT and ISO 20022 formats, connecting 4 partner banks.",
        "Reduced transaction processing latency by 25% using CompletableFuture and ExecutorService.",
        "Shortened the end-of-day batch window by 3 hours by tuning Oracle SQL and PL/SQL.",
        "Built Angular 15 dashboards with NgRx that halved manual status checks for operations teams."
      ],
      tech: ["Java 17", "Spring Batch", "Angular 15", "NgRx", "Kafka", "RabbitMQ", "Oracle", "AWS"]
    },
    {
      company: "Amazon",
      title: "Senior Java Full Stack Developer",
      dates: "Dec 2021 – Mar 2023",
      domain: "E-commerce",
      points: [
        "Developed customer-facing applications with Java, Spring Boot and MongoDB at 99.9% availability through peak sales.",
        "Designed Kafka event-driven microservices processing 500K+ order events a day.",
        "Built reusable React and Redux components that removed 30% of duplicate front-end code.",
        "Cut mean time to resolution by 40% with Splunk, Kibana and CloudWatch monitoring."
      ],
      tech: ["Java", "Spring Boot", "React", "Redux", "Node.js", "GraphQL", "Kafka", "MongoDB"]
    },
    {
      company: "AIG Life Insurance",
      title: "Java Developer",
      dates: "Aug 2019 – Dec 2021",
      domain: "Insurance · Policy and claims",
      points: [
        "Developed life insurance policy modules with Java/J2EE, Struts, JSP, Servlets and Hibernate.",
        "Scheduled Spring Batch jobs that processed 50K+ client requests nightly.",
        "Saved about 6 hours of manual work a week with Korn and Bourne shell automation.",
        "Configured IBM WebSphere, Message Broker and IBM MQ across environments."
      ],
      tech: ["Java/J2EE", "Struts", "Hibernate", "Spring Batch", "Oracle", "IBM MQ", "WebSphere"]
    }
  ],

  /* ---------- Skills (group name + list) ---------- */
  skills: [
    { group: "Languages",        items: ["Java 8–21", "TypeScript", "JavaScript", "SQL", "PL/SQL", "Python"] },
    { group: "Front end",        items: ["Angular", "RxJS", "NgRx", "React", "Redux", "HTML5", "CSS3", "SCSS", "Bootstrap"] },
    { group: "Back end",         items: ["Spring Boot", "Spring MVC", "Spring Cloud", "Spring Security", "Spring Batch", "WebFlux", "Hibernate", "JPA", "Node.js"] },
    { group: "APIs & messaging", items: ["REST", "SOAP", "GraphQL", "Swagger/OpenAPI", "Kafka", "RabbitMQ", "IBM MQ"] },
    { group: "Cloud & DevOps",   items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Jenkins", "GitLab CI/CD", "Maven", "SonarQube"] },
    { group: "Databases",        items: ["Oracle", "PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Cassandra", "DynamoDB"] },
    { group: "Testing",          items: ["JUnit", "Mockito", "Jasmine", "Karma", "Jest", "Cypress", "Playwright", "Selenium"] },
    { group: "Security & ops",   items: ["OAuth 2.0", "JWT", "AWS Cognito", "ELK Stack", "Splunk", "Datadog", "Grafana"] }
  ],

  /* ---------- Certifications (big cards) ----------
     Copy a { ... } block to add one. link can be "" if you have none. */
  certifications: [
    {
      name: "Microsoft Certified: Power Platform Developer Associate",
      issuer: "Microsoft",
      date: "Earned Sep 2026 · Valid to Sep 2027",
      id: "Credential ID F55AE9EFD9300A03",
      image: "assets/badge-ms-associate.png",
      link: ""   // paste your Microsoft Learn credential link here
    }
  ],

  /* ---------- Badges (small tiles) ---------- */
  badges: [
    { name: "AI Skills Fest 2026",                     issuer: "Microsoft",                     date: "Jun 2026", image: "assets/badge-ai-skills-fest.png" },
    { name: "Data Analytics",                          issuer: "Grand Valley State University", date: "May 2026", image: "assets/badge-data-analytics.png" },
    { name: "Database Management",                     issuer: "Grand Valley State University", date: "May 2026", image: "assets/badge-database-management.png" },
    { name: "Data Mining Fundamentals",                issuer: "Grand Valley State University", date: "May 2026", image: "assets/badge-data-mining.png" },
    { name: "Information Visualization Fundamentals",  issuer: "Grand Valley State University", date: "May 2026", image: "assets/badge-info-visualization.png" }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "Master of Science in Computer Science",
      school: "Grand Valley State University · Allendale, MI",
      dates: "Aug 2024 – Aug 2026"
    }
  ]
};
