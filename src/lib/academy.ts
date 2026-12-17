export const registrationUrl = "https://forms.gle/YENXBKPLPrHNiyF17";
export const portalUrl = "https://learnova.sparkacademy.lk/";
export const whatsappUrl = "https://wa.me/94711542734";
export const academyLocations = ["Apex, Matara", "Sathra, Tangalle"];
export const categories = ["All Courses", "STEM", "Olympiad", "Programming", "Robotics"];
export const courses = [
  {
    slug: "stem-education",
    image: "/gallery/school-workshop-circuits.jpeg",
    collage: ["/gallery/school-workshop-build.jpeg", "/gallery/school-workshop-rover.jpeg"],
    imagePosition: "50% 40%",
    imageAlt: "An instructor helps students connect electronic components at a school workshop.",
    title: "STEM Education Programme",
    category: "STEM",
    level: "Exploration",
    description:
      "Build a torch, design a lantern and invent a gadget. Young makers explore how electricity flows through circuits they assemble themselves.",
    published: false,
    modules: [
      "Light an LED and make a name card",
      "Build a mini torch with a homemade switch",
      "Test resistors and adjust lamp brightness",
      "Design a decorative lantern or desk lamp",
      "Explore smart devices and sensors",
      "Build, test and present an original invention",
    ],
    prerequisite: "No previous electronics experience needed.",
  },
  {
    slug: "mathematics-olympiad",
    image: "/student-certificates.jpg",
    collage: ["/student-certificate-presentation.jpg", "/gallery/programming-class.jpeg"],
    imagePosition: "50% 68%",
    imageAlt: "Spark Academy students display their completion certificates.",
    title: "Mathematics Olympiad Training",
    category: "Olympiad",
    level: "Problem solving",
    description:
      "Solve Sri Lankan Mathematics Competition-style problems and explain why each solution works. Progress from visual puzzles to written proofs.",
    published: false,
    modules: [
      "Foundation: number patterns, factors and fractions",
      "Geometry and spatial reasoning",
      "Intermediate: counting strategies and logical puzzles",
      "Algebra, sequences and invariants",
      "Advanced: constructing and checking proofs",
      "Timed practice and solution reviews",
    ],
    prerequisite:
      "A reasoning assessment helps identify the right track. Advanced learners should be comfortable writing proofs.",
  },
  {
    slug: "kids-programming",
    image: "/gallery/programming-class.jpeg",
    collage: ["/gallery/school-workshop-coding.jpeg", "/gallery/school-workshop-demo.jpeg"],
    imagePosition: "50% 50%",
    imageAlt: "Students pose with their instructor in the Spark Academy programming classroom.",
    title: "Kids Programming",
    category: "Programming",
    level: "Beginner",
    description:
      "Turn imagination into interactive stories, animations and games. A creative first step into the world of code.",
    status: "Enquire to join",
    published: true,
    modules: [
      "Explore computers and Scratch",
      "Animate characters and tell stories",
      "Build games with loops and variables",
      "Compare conditions in Scratch and Python",
      "Write a calculator using if, elif and else",
      "Present a final coding project",
    ],
    prerequisite: "Beginner-friendly; no prior coding experience needed.",
  },
  {
    slug: "advanced-programming",
    image: "/gallery/school-workshop-demo.jpeg",
    collage: ["/gallery/school-workshop-coding.jpeg", "/gallery/school-workshop-circuits.jpeg"],
    imagePosition: "50% 12%",
    imageAlt: "An instructor explains code on a laptop during a school workshop.",
    title: "Advanced Programming",
    category: "Programming",
    level: "Advanced",
    description:
      "Explore programming logic, algorithms, web design, databases and application development with HTML, CSS, JavaScript and SQL.",
    status: "Coming soon",
    published: false,
    modules: ["Detailed syllabus to be announced"],
    prerequisite: "Prerequisites to be confirmed.",
  },
  {
    slug: "kids-robotics",
    image: "/gallery/robotics-class.jpeg",
    collage: ["/gallery/school-workshop-rover.jpeg", "/gallery/school-workshop-build.jpeg"],
    imagePosition: "50% 50%",
    imageAlt: "Robotics students show their projects alongside their instructor.",
    title: "Kids Robotics",
    category: "Robotics",
    level: "Beginner",
    description:
      "Little builders. Big possibilities. Discover electronics, coding and the joy of bringing your first robot to life.",
    status: "Enquire to join",
    published: true,
    modules: [
      "Circuits, electronics & microcontrollers",
      "Scratch & Arduino IDE programming",
      "LEDs, motors & sensors",
      "Build an obstacle-avoiding robot",
      "Final robotics competition",
    ],
    prerequisite: "No prior experience needed.",
  },
  {
    slug: "intermediate-robotics",
    image: "/gallery/school-workshop-build.jpeg",
    collage: ["/gallery/robotics-class.jpeg", "/gallery/school-workshop-coding.jpeg"],
    imagePosition: "50% 45%",
    imageAlt: "Students work together to assemble a wheeled robot.",
    title: "Intermediate Robotics",
    category: "Robotics",
    level: "Intermediate",
    description:
      "Program Arduino inputs, tune a line-following robot and design parts and circuits for a final build.",
    published: false,
    modules: [
      "Arduino inputs and sensor logic",
      "Motor control and line tracking",
      "Tune a PID controller for smooth turns",
      "Build a line-following robot",
      "Sketch mechanical parts in Onshape",
      "Design a PCB in EasyEDA and integrate the final project",
    ],
    prerequisite: "Basic programming and circuit experience recommended.",
  },
  {
    slug: "advanced-robotics",
    image: "/gallery/school-workshop-rover.jpeg",
    collage: ["/gallery/school-workshop-build.jpeg", "/gallery/school-workshop-demo.jpeg"],
    imagePosition: "50% 52%",
    imageAlt: "A student-built rover with an ultrasonic sensor at a school workshop.",
    title: "Advanced Robotics",
    category: "Robotics",
    level: "Advanced",
    description:
      "Go beyond the basics with microcontrollers, smart systems and engineering projects that solve real-world problems.",
    status: "Enquire to join",
    published: true,
    modules: [
      "Arduino outputs, relays and motor drivers",
      "Build an obstacle-avoiding robot",
      "Serial communication and ESP32 dashboards",
      "PCB design in EasyEDA and 3D modelling in Fusion 360",
      "Automation and PID line following",
      "Introduction to Micromouse and a robotics competition",
    ],
    prerequisite: "Some prior robotics knowledge is recommended.",
  },
].map((course) => ({
  ...course,
  duration: course.category === "Olympiad" ? "36 weeks (planned)" : "4 months",
  grades: course.category === "STEM" ? "Grades 1-5" : "Grade 5 onwards",
  format: "Physical class",
}));
export type Course = (typeof courses)[number];
export function filterCourses(category: string, activeOnly = false) {
  return courses.filter(
    (c) => (!activeOnly || c.published) && (category === "All Courses" || c.category === category),
  );
}
export const faqs = [
  [
    "Do I need any prior experience to join?",
    "Not at all! We have courses for beginners, kids, and advanced learners. Our Kids Robotics and Programming courses are beginner-friendly, and our Advanced Robotics course is designed for those with some prior knowledge.",
  ],
  [
    "Do I need to buy a robotics kit?",
    "We provide all necessary kits during the course. If your child wishes to continue practicing at home, we can recommend affordable kits.",
  ],
  [
    "Will I get a certificate?",
    "Yes! Upon completing the course and final project, you’ll receive a Spark Academy Certificate of Completion.",
  ],
  [
    "Are there any competitions or exhibitions?",
    "Yes! We host internal competitions and prepare students for national and international robotics challenges.",
  ],
  [
    "Will my academic work clash with the course schedule?",
    "No. Our classes are scheduled on Weekends to ensure they do not interfere with regular school or academic commitments.",
  ],
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Spark Academy` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Spark Academy` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
