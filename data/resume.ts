// All portfolio content lives here. Edit this file to update the site.

import {
  type SimpleIcon,
  siEthereum,
  siExpress,
  siGit,
  siJavascript,
  siMongodb,
  siMongoose,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siRazorpay,
  siReact,
  siSocketdotio,
  siStripe,
  siTypescript,
} from "simple-icons";

export const profile = {
  name: "Mahin Prajapati",
  firstName: "Mahin",
  role: "MERN Stack Developer",
  experience: "5.5+",
  location: "Naranpura, Ahmedabad, Gujarat",
  email: "prajapatimahin@gmail.com",
  phone: "+91 63525 20782",
  phoneHref: "+916352520782",
  resumeUrl: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Mahin_Prajapati_Resume.pdf`,
  linkedin: "https://www.linkedin.com/in/mahin-prajapati-8518a0187/",
  github: "https://github.com/mahin-tech",
  summary:
    "MERN Stack Developer with 5+ years of experience in designing and developing scalable, secure, and high-performance web applications using MongoDB, Express.js, React.js, and Node.js.",
  about: [
    "I'm a backend-focused full stack developer who enjoys turning complex business requirements into clean, reliable RESTful APIs and well-structured databases.",
    "Over the years I've shipped job marketplaces, event ticketing, GST billing, a news platform, and a real-time face recognition attendance system — integrating payment gateways like Stripe and Braintree, real-time chat with Socket.io, and third-party APIs along the way.",
  ],
};

export const stats = [
  { value: "5.5+", label: "Years of experience" },
  { value: "6+", label: "Projects delivered" },
  { value: "4", label: "Companies" },
  { value: "13", label: "Core technologies" },
];

export const skillGroups = [
  {
    title: "Backend",
    icon: "server",
    skills: ["Node JS", "Express", "Nest JS", "Socket.io"],
  },
  {
    title: "Frontend",
    icon: "layout",
    skills: ["React JS", "Next JS", "JavaScript", "TypeScript"],
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["MongoDB", "Mongoose", "PostgreSQL", "SQL"],
  },
  {
    title: "Tools",
    icon: "tool",
    skills: ["Git", "REST APIs", "Stripe", "Razorpay"],
  },
] as const;

export const experience = [
  {
    company: "Virtual Height IT Services Pvt. Ltd.",
    role: "MERN Stack Developer",
    start: "09/2023",
    end: "Present",
    current: true,
  },
  {
    company: "Ncode Technologies",
    role: "MERN Stack Developer",
    start: "03/2023",
    end: "08/2023",
  },
  {
    company: "Cmarix Technolabs",
    role: "MERN Stack Developer",
    start: "09/2021",
    end: "11/2022",
  },
  {
    company: "Manektech Private Limited",
    role: "MERN Stack Developer",
    start: "12/2019",
    end: "08/2021",
  },
];

// Architecture shown in a project's detail view. `links[i]` labels the
// connection between `layers[i]` and `layers[i + 1]`.
export type SystemDesign = {
  layers: { name: string; tech: string; points: string[]; store?: string }[];
  links: string[];
  flows: { title: string; steps: string[] }[];
  decisions: string[];
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  responsibilities: string[];
  teamSize?: number;
  role?: string;
  systemDesign?: SystemDesign;
  backend: string;
  frontend: string;
  database: string;
  tags: string[];
  liveUrl?: string;
};

const backendRole = (db: "MongoDB" | "PostgreSQL") =>
  db === "MongoDB"
    ? [
        "Worked as backend developer building RESTful APIs with Express.js.",
        "Designed and managed MongoDB collections.",
        "Used the Mongoose query builder for CRUD operations.",
      ]
    : [
        "Worked as backend developer building RESTful APIs with Express.js.",
        "Designed and managed PostgreSQL databases and tables.",
        "Used an SQL query builder for CRUD operations.",
      ];

export const projects: Project[] = [
  {
    name: "Camera Face Attendance System",
    tagline: "Real-time face recognition & attendance platform",
    description:
      "A distributed, real-time biometric attendance and surveillance platform that automates attendance across multiple sites using IP cameras and edge recognition servers. A central MERN-stack management portal works with Python-based AI inference and video streaming services to deliver accurate facial recognition, QR-based check-ins, live camera monitoring, and audit-ready reporting with role-based access control.",
    responsibilities: [
      "Developed a full-stack central management platform with multi-role access control (Admin, Sub-Admin) and site-scoped permissions.",
      "Implemented JWT authentication, permission-based authorization middleware, and email-based password reset workflows using Nodemailer.",
      "Built user, user-type, site, and camera management modules alongside face enrollment and QR code generation workflows.",
      "Engineered real-time edge-to-central server communication using Socket.IO for live attendance updates, camera health monitoring, and instant alerts.",
      "Integrated Python/FastAPI face recognition services powered by PyTorch (facenet-pytorch MTCNN & InceptionResnetV1), OpenCV, and pyzbar for real-time facial matching and QR code detection.",
      "Developed live video streaming pipelines supporting HLS (hls.js, FFmpeg) and MJPEG proxy feeds for multi-camera monitoring.",
      "Built attendance tracking, live recognition logs, and unknown-face monitoring modules with automated check-in/check-out logging.",
      "Created interactive admin dashboards and exportable attendance/monthly reports using Recharts and jsPDF (jspdf-autotable).",
      "Implemented real-time notifications and comprehensive activity/audit logging across administrative and system events.",
      "Designed and optimized MongoDB/Mongoose schemas for users, sites, cameras, attendance records, roles, and face recognition logs.",
      "Improved platform scalability, security, and maintainability through end-to-end TypeScript architecture across the Node.js backend and React/Vite frontend.",
    ],
    role: "MERN Stack Developer",
    systemDesign: {
      layers: [
        {
          name: "Admin Portal",
          tech: "React · Vite · TypeScript · Tailwind CSS",
          points: [
            "Role-based dashboards with Recharts",
            "Attendance & monthly reports exported with jsPDF",
            "Multi-camera live view with hls.js and MJPEG feeds",
          ],
        },
        {
          name: "Central Management Server",
          tech: "Node.js · Express · TypeScript · Socket.IO",
          points: [
            "JWT auth and permission-based middleware",
            "Admin / Sub-Admin roles scoped per site",
            "Socket.IO hub for live updates, alerts and notifications",
            "Activity & audit logging, Nodemailer password resets",
          ],
          store: "MongoDB (Mongoose): users, roles, sites, cameras, attendance, recognition logs",
        },
        {
          name: "Edge Recognition Servers (one per site)",
          tech: "Python · FastAPI · PyTorch · OpenCV · FFmpeg",
          points: [
            "Face detection with MTCNN, embeddings with InceptionResnetV1 (FaceNet)",
            "QR code detection with pyzbar",
            "Video streaming via FFmpeg (HLS) and MJPEG proxy",
          ],
        },
        {
          name: "IP Cameras",
          tech: "Multiple cameras across multiple sites",
          points: ["Continuous video feeds for recognition and live monitoring"],
        },
      ],
      links: [
        "REST API (JWT) · Socket.IO events · live video",
        "Socket.IO: attendance events, camera health, alerts",
        "Video streams",
      ],
      flows: [
        {
          title: "Face attendance",
          steps: [
            "Camera frame captured with OpenCV on the edge server",
            "MTCNN detects faces; FaceNet produces an embedding",
            "Embedding matched against enrolled faces",
            "Check-in / check-out sent to central over Socket.IO",
            "Saved to MongoDB and pushed live to dashboards",
          ],
        },
        {
          title: "QR check-in",
          steps: [
            "QR code generated for the user in the portal",
            "pyzbar decodes the QR from the camera frame",
            "Attendance event logged through the same real-time path",
          ],
        },
        {
          title: "Unknown faces",
          steps: [
            "Unmatched faces recorded in recognition logs",
            "Shown in the unknown-face monitoring module with real-time alerts",
          ],
        },
        {
          title: "Live monitoring",
          steps: [
            "FFmpeg converts camera streams to HLS",
            "Browser plays HLS with hls.js, or MJPEG proxy feeds",
            "Camera health reported to central in real time",
          ],
        },
      ],
      decisions: [
        "Edge inference: recognition runs at each site near the cameras, while the central server handles management, data and real-time fan-out.",
        "Persistent Socket.IO connections between edge and central for instant attendance updates, health checks and alerts.",
        "Site-scoped role-based access so Sub-Admins see only the sites they manage.",
        "Audit-ready by design: every administrative and system event is logged.",
        "End-to-end TypeScript across the Node.js backend and React frontend.",
      ],
    },
    backend: "Node.js, Express.js, Python (FastAPI)",
    frontend: "React.js, TypeScript, Tailwind CSS",
    database: "MongoDB",
    tags: [
      "React",
      "Node.js",
      "Socket.IO",
      "FastAPI",
      "TypeScript",
      "MongoDB",
      "PyTorch (FaceNet)",
      "OpenCV",
      "FFmpeg",
      "HLS.js",
    ],
  },
  {
    name: "NewsCapital",
    tagline: "News management platform",
    description:
      "A comprehensive news management system with a powerful Admin Panel and an interactive User Frontend, designed to streamline news creation, management, and distribution.",
    responsibilities: [
      "Built the Admin Panel to manage news articles, reporters, and news makers.",
      "Implemented the news workflow: creating, editing, scheduling, and categorizing news.",
      "Designed News Maker & Reporter modules with assignment tracking, content approval, and performance monitoring.",
      "Built a Broadcast Notification system for real-time breaking-news alerts.",
      "Developed Nomination Forms for user submissions, awards, and polls.",
      "Created an Advertise Management module for ad placements, schedules, targeting, and revenue tracking.",
      "Developed the user frontend with breaking news, top news, infinite-scroll feed, and category pages (Gujarat, world, business).",
    ],
    teamSize: 4,
    backend: "Node.js",
    frontend: "React.js, Next.js",
    database: "MongoDB",
    tags: ["Next.js", "React", "Node.js", "MongoDB", "Notifications"],
    liveUrl: "https://www.newscapital.com/",
  },
  {
    name: "Sizigi",
    tagline: "Professional hiring platform",
    description:
      "A professional networking and hiring platform for creating job posts with screening questions. Applications are managed in a drag-and-drop job swimlane, with subscription payments handled through Braintree.",
    responsibilities: [
      ...backendRole("MongoDB"),
      "Integrated the Braintree payment gateway for subscriptions.",
    ],
    teamSize: 7,
    backend: "Node.js",
    frontend: "React.js",
    database: "MongoDB",
    tags: ["Express", "MongoDB", "Braintree", "React"],
    liveUrl: "http://www.joinsizigi.com",
  },
  {
    name: "Carnivalist",
    tagline: "Event & ticketing platform",
    description:
      "An event management platform for carnivals — managing events, staff, committee members, and organizations, with a marketing module and tickets, add-ons, and coupons for online and offline events.",
    responsibilities: [
      ...backendRole("MongoDB"),
      "Integrated Stripe for payments.",
      "Built ticketing with add-ons and coupon support.",
    ],
    teamSize: 6,
    backend: "Node.js",
    frontend: "React.js",
    database: "MongoDB",
    tags: ["Express", "MongoDB", "Stripe", "Ticketing"],
  },
  {
    name: "GST Billing Software",
    tagline: "Billing & inventory management",
    description:
      "Free GST billing software to track sales, purchases, and estimates in real time — manage inventory, file GST, and handle products, customers, and vendors via Sales, Purchase, and Quotation modules.",
    responsibilities: backendRole("PostgreSQL"),
    teamSize: 4,
    backend: "Node.js",
    frontend: "React.js",
    database: "PostgreSQL",
    tags: ["Express", "PostgreSQL", "SQL", "Invoicing"],
  },
  {
    name: "PrefD",
    tagline: "Freelance job marketplace",
    description:
      "A freelance job marketplace where clients post jobs and freelancers apply, with the ability to like and share job posts.",
    responsibilities: backendRole("MongoDB"),
    teamSize: 4,
    backend: "Node.js",
    frontend: "AngularJS",
    database: "MongoDB",
    tags: ["Express", "MongoDB", "AngularJS"],
  },
];

export const education = [
  {
    institution: "GLS University",
    degree: "Master of Computer Application (MCA)",
    detail: "Score: 74",
  },
  {
    institution: "GLS University",
    degree: "Bachelor of Computer Application (BCA)",
    detail: "CGPA: 6.1",
  },
  {
    institution: "Navrang Higher Secondary School",
    degree: "HSC — 2014",
    detail: "Percentage: 68%",
  },
  {
    institution: "Navrang Higher Secondary School",
    degree: "SSC — 2012",
    detail: "Percentage: 72%",
  },
];

// Technologies shown in the scrolling strip under the hero.
export const techStack: { name: string; icon: SimpleIcon }[] = [
  { name: "Node.js", icon: siNodedotjs },
  { name: "Express.js", icon: siExpress },
  { name: "MongoDB", icon: siMongodb },
  { name: "React.js", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Nest.js", icon: siNestjs },
  { name: "TypeScript", icon: siTypescript },
  { name: "JavaScript", icon: siJavascript },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "Mongoose", icon: siMongoose },
  { name: "Socket.io", icon: siSocketdotio },
  { name: "Stripe", icon: siStripe },
  { name: "Razorpay", icon: siRazorpay },
  { name: "Ethereum", icon: siEthereum },
  { name: "Git", icon: siGit },
];

// "MM/YYYY" -> human-readable duration, e.g. "1 yr 9 mos".
export function duration(start: string, end: string) {
  const [sm, sy] = start.split("/").map(Number);
  const now = new Date();
  const [em, ey] =
    end === "Present" ? [now.getMonth() + 1, now.getFullYear()] : end.split("/").map(Number);
  const months = (ey - sy) * 12 + (em - sm) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`]
    .filter(Boolean)
    .join(" ");
}
