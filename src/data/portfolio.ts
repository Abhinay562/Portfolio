import type { SculpturePreset } from './types';

export interface SnapshotItem {
  label: string;
  value: string;
}

export interface SkillItem {
  name: string;
  focus: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  impact: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  visualTheme: 'vision' | 'lipvoice' | 'cropcare' | 'custom';
  demoMode: SculpturePreset;
  liveUrl: string;
  githubUrl: string;
  metrics: { label: string; value: string }[];
}

export interface PortfolioConfig {
  name: string;
  role: string;
  location: string;
  avatarUrl: string;
  resumeUrl: string;
  bio: string;
  snapshot: SnapshotItem[];
  skillGroups: SkillCategory[];
  projects: ProjectItem[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
    instagram: string;
  };
}

/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION
 * Edit your personal details, resumeUrl, snapshot KPIs, categorized skills,
 * projects, and links here — or use the interactive "Edit Mode" button.
 * ============================================================================
 */
export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  name: 'Cheekati Abhinay',
  role: 'Aspiring Data Analyst | Python Developer | Turning Data into Insights',
  location: 'Hyderabad / Karimnagar, India',
  avatarUrl: '/assets/aistudio/IMG20260527185541_dbcdcc96.jpg',
  // Set an external PDF / Google Drive link here, or leave empty to use the built-in Resume Viewer & Print PDF
  resumeUrl: '',
  bio: "I'm a Computer Science graduate from Hyderabad, passionate about transforming raw data into meaningful insights and solving real-world problems through technology. I enjoy exploring data, building practical projects and continuously learning new tools in Data Analytics, Python and AI.",
  snapshot: [
    {
      label: 'Applied Builds',
      value: '3+ Applied AI & Data Projects',
    },
    {
      label: 'Core Stack',
      value: 'Python · SQL · Excel · Power BI',
    },
    {
      label: 'Location',
      value: 'Hyderabad / Karimnagar, India',
    },
    {
      label: 'Status',
      value: 'Open to Data Analyst Roles',
    },
  ],
  skillGroups: [
    {
      id: 'data-bi',
      title: 'Data Analysis & BI',
      subtitle: 'Exploratory analysis, structured querying, and KPI storytelling',
      items: [
        { name: 'SQL', focus: 'Joins & Aggregations' },
        { name: 'Microsoft Excel', focus: 'Pivot Tables & Formulas' },
        { name: 'Data Analysis', focus: 'Cleaning & EDA' },
        { name: 'Data Visualization', focus: 'Trend Reporting' },
        { name: 'Power BI', focus: 'Learning' },
      ],
    },
    {
      id: 'programming-ml',
      title: 'Programming & ML',
      subtitle: 'Practical automation, modeling fundamentals, and computer vision',
      items: [
        { name: 'Python', focus: 'Primary Language' },
        { name: 'Machine Learning Fundamentals', focus: 'Supervised Models' },
        { name: 'OpenCV', focus: 'Real-Time Vision' },
        { name: 'Random Forest', focus: 'Classification' },
      ],
    },
    {
      id: 'tools-db',
      title: 'Tools & Databases',
      subtitle: 'Version control, mobile integration, and hardware telemetry',
      items: [
        { name: 'Git & GitHub', focus: 'Version Control' },
        { name: 'Kotlin & Android Studio', focus: 'Mobile Apps' },
        { name: 'ESP32 / ESP8266', focus: 'IoT Telemetry' },
        { name: 'Twilio API', focus: 'SMS Automation' },
      ],
    },
  ],
  projects: [
    {
      id: 'forgotten-item-reminder',
      index: '01',
      title: 'Forgotten Item Reminder System',
      category: 'Computer Vision · Automation',
      year: 'Academic Project',
      summary:
        'An intelligent reminder system that uses computer vision to detect important everyday objects and sends SMS alerts when items are potentially forgotten. Developed as an academic project to make everyday routines more convenient.',
      impact:
        'Automated departure verification with real-time YOLO inference and instant Twilio SMS alerts to prevent leaving essentials behind.',
      architecture:
        'Runs real-time YOLO object inference over OpenCV video streams, tracks key personal items across departure zones, and triggers automated SMS notifications via Twilio when an expected item is missing.',
      highlights: [
        'Real-time everyday object detection powered by YOLO and OpenCV',
        'Automated Twilio SMS alert pipeline triggered on departure checks',
        'Designed for low-friction daily routine tracking and reliability',
      ],
      stack: ['Python', 'OpenCV', 'YOLO', 'Object Detection', 'Twilio'],
      visualTheme: 'vision',
      demoMode: 'analytics-cluster',
      liveUrl: 'Coming Soon',
      githubUrl: 'https://github.com/Abhinay562/Forgotten-Item-Remainder',
      metrics: [
        { label: 'Pipeline', value: 'YOLO + OpenCV' },
        { label: 'Alert Channel', value: 'Twilio SMS' },
        { label: 'Status', value: 'Completed' },
      ],
    },
    {
      id: 'lipvoice',
      index: '02',
      title: 'LIPVOICE – Real-Time Lip Reading to Speech',
      category: 'Deep Learning · Accessibility',
      year: 'Academic Project',
      summary:
        'An accessibility-focused Android application that aims to convert lip movements into text and speech, helping people with speech difficulties communicate more easily.',
      impact:
        'Bridges silent lip-movement capture to live on-screen text and synthesized speech on Android for assistive communication.',
      architecture:
        'Captures facial lip landmarks on mobile camera frames, processes spatiotemporal sequences through a deep learning model, and synthesizes clear spoken audio output alongside live on-screen captions.',
      highlights: [
        'Focused on accessible, real-time assistive communication on Android',
        'Combines computer vision lip-region extraction with sequence modeling',
        'End-to-end lip movement to text transcription and speech synthesis',
      ],
      stack: [
        'Python',
        'Kotlin',
        'Android Studio',
        'Computer Vision',
        'Deep Learning',
      ],
      visualTheme: 'lipvoice',
      demoMode: 'node-mesh',
      liveUrl: 'Coming Soon',
      githubUrl: 'https://github.com/Abhinay562/LIPVOICE',
      metrics: [
        { label: 'Platform', value: 'Android' },
        { label: 'Output', value: 'Text + Speech' },
        { label: 'Domain', value: 'Accessibility' },
      ],
    },
    {
      id: 'cropcare-plus',
      index: '03',
      title: 'CropCare+ – Smart Automatic Irrigation System',
      category: 'IoT · Machine Learning',
      year: 'Academic Project',
      summary:
        'An academic agriculture technology project combining IoT and machine learning concepts to monitor soil conditions and support smarter irrigation and crop-related recommendations.',
      impact:
        'Pairs live ESP32/ESP8266 soil telemetry with Random Forest classification to optimize irrigation timing and reduce water waste.',
      architecture:
        'Streams live soil moisture and environmental sensor readings from ESP32/ESP8266 microcontrollers into a Random Forest model to guide irrigation scheduling and crop suitability decisions.',
      highlights: [
        'Continuous soil condition monitoring via ESP32/ESP8266 IoT sensors',
        'Random Forest classification for irrigation and crop recommendations',
        'Built to reduce water waste while supporting informed farming decisions',
      ],
      stack: [
        'Python',
        'Machine Learning',
        'ESP32/ESP8266',
        'IoT Sensors',
        'Random Forest',
      ],
      visualTheme: 'cropcare',
      demoMode: 'bar-matrix',
      liveUrl: 'Coming Soon',
      githubUrl: 'Coming Soon',
      metrics: [
        { label: 'Model', value: 'Random Forest' },
        { label: 'Hardware', value: 'ESP32 / ESP8266' },
        { label: 'Focus', value: 'AgriTech' },
      ],
    },
  ],
  contact: {
    email: 'cheekatiabhinay63@gmail.com',
    github: 'https://github.com/Abhinay562',
    linkedin: 'https://www.linkedin.com/in/abhinaycheekati63',
    instagram: '',
  },
};

export type { SculpturePreset };
