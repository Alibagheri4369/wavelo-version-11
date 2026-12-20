import { Language } from '../i18n/translations';

export type CareerSlug =
  | 'master-graduation-internship'
  | 'senior-embedded-engineer'
  | 'electrical-engineering-assistant';

export type CareerCategory = 'all' | 'robotics' | 'embedded' | 'electronics';

export const CAREERS_EMAIL = 'carrier@waveiot.tech';

export const CAREER_SLUGS: CareerSlug[] = [
  'master-graduation-internship',
  'senior-embedded-engineer',
  'electrical-engineering-assistant',
];

export function isCareerSlug(value: string): value is CareerSlug {
  return (CAREER_SLUGS as string[]).includes(value);
}

export function buildCareerMailto(subjectTitle: string): string {
  const subject = encodeURIComponent(`Application - ${subjectTitle}`);
  return `mailto:${CAREERS_EMAIL}?subject=${subject}`;
}

export function buildGeneralCareerMailto(language: Language): string {
  const subjectText =
    language === 'nl'
      ? 'Open sollicitatie — WaveIoT.tech'
      : 'Open Application — WaveIoT.tech';
  return `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subjectText)}`;
}

export interface CareerMetadataField {
  label: string;
  value: string;
  ltr?: boolean;
}

export interface CareerResponsibilityGroup {
  title: string;
  bullets: string[];
}

export interface CareerQualificationGroup {
  title: string;
  body: string;
}

export interface CareerBenefitItem {
  label: string;
  description: string;
}

export interface CareerJobContent {
  slug: CareerSlug;
  index: string;
  category: Exclude<CareerCategory, 'all'>;
  accentLabel: string;
  title: string;
  englishSubjectTitle: string;
  employmentType: string;
  levelOrDuration: string;
  location: string;
  workingHours?: string;
  shortDescription: string;
  tags: string[];
  metadataFields: CareerMetadataField[];
  aboutTitle: string;
  aboutParagraphs: string[];
  overviewTitle: string;
  overviewParagraphs: string[];
  responsibilitiesTitle: string;
  responsibilities: CareerResponsibilityGroup[];
  profileTitle: string;
  profileBullets?: string[];
  qualificationGroups?: CareerQualificationGroup[];
  niceToHaveTitle?: string;
  niceToHaveBullets?: string[];
  offerTitle: string;
  offers: CareerBenefitItem[];
  howToApplyTitle: string;
  howToApplyText: string;
  howToApplyEmailLabel: string;
  howToApplyLocationLabel: string;
  howToApplyLocationValue: string;
  howToApplyWebLabel?: string;
  howToApplyWebValue?: string;
  applyButtonLabel: string;
}

export interface CareersPillarItem {
  index: string;
  title: string;
  description: string;
}

export interface CareersCopy {
  seoTitle: string;
  seoDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    supportingMessage: string;
    primaryCta: string;
    secondaryCta: string;
    metaLocation: string;
    metaCount: string;
    metaFocus: string;
    imageAlt: string;
  };
  culture: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    pillars: CareersPillarItem[];
  };
  positions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewPositionCta: string;
    filters: Record<CareerCategory, string>;
    emptyFilterText: string;
    resetFilterLabel: string;
  };
  detail: {
    backToCareers: string;
    summaryHeading: string;
    applySectionTitle: string;
    applyPrimaryCta: string;
    applyNote: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    otherPositionsHeading: string;
  };
  spontaneous: {
    eyebrow: string;
    title: string;
    body: string;
    ctaLabel: string;
    locationLabel: string;
  };
  jobs: CareerJobContent[];
}

export const CAREERS_COPY: Record<Language, CareersCopy> = {
  en: {
    seoTitle:
      'Careers at WaveIoT.tech | Engineering the Future of Human-Centered AI',
    seoDescription:
      'Explore engineering, robotics, embedded systems, and Edge-AI career opportunities at WaveIoT.tech in Eindhoven, Netherlands.',
    hero: {
      eyebrow: 'Careers · High Tech Campus 5, Eindhoven',
      title: 'Build the Future of Human-Centered AI',
      description:
        'Join WaveIoT.tech and help shape the next generation of privacy-first Edge-AI, computer vision, and intelligent human-machine interaction.',
      supportingMessage:
        'We are bringing together engineering, robotics, artificial intelligence, and human behavior to develop technology that makes a real difference.',
      primaryCta: 'Explore Open Positions',
      secondaryCta: 'Discover WaveIoT.tech',
      metaLocation: 'High Tech Campus 5, Eindhoven',
      metaCount: '3 Open Positions',
      metaFocus: 'Fontys Spin-off · Edge-AI & Optomechatronics',
      imageAlt:
        'Precision optical bench lenses and glass prism inside a dark European research laboratory.',
    },
    culture: {
      eyebrow: 'Working at WaveIoT.tech',
      title: 'Where Engineering Meets Human Intelligence',
      paragraphs: [
        'At WaveIoT.tech, we develop privacy-first, contactless eye- and head-tracking systems powered by Edge-AI. Our work combines optomechatronics, real-time computer vision, embedded systems, and human-centered technology.',
        'Working with us means contributing to challenging engineering problems, experimenting with emerging technologies, and transforming research concepts into practical systems.',
      ],
      pillars: [
        {
          index: '01.',
          title: 'Deep-Tech Innovation',
          description:
            'Work on advanced technologies combining computer vision, AI, robotics, and precision hardware.',
        },
        {
          index: '02.',
          title: 'Real-World Engineering',
          description:
            'Participate in practical R&D projects and contribute to real hardware and software systems.',
        },
        {
          index: '03.',
          title: 'Collaborative Environment',
          description:
            'Work closely with experienced engineers, researchers, and technical leaders.',
        },
        {
          index: '04.',
          title: 'Continuous Growth',
          description:
            'Develop your technical expertise through challenging projects, experimentation, and knowledge sharing.',
        },
      ],
    },
    positions: {
      eyebrow: 'Open Roles',
      title: 'Explore Our Open Positions',
      subtitle:
        'Find the opportunity that matches your expertise, interests, and ambitions.',
      viewPositionCta: 'View Position',
      filters: {
        all: 'All Positions',
        robotics: 'Robotics & HRI',
        embedded: 'Embedded & Edge-AI',
        electronics: 'Electrical & Test',
      },
      emptyFilterText: 'No roles match this discipline filter right now.',
      resetFilterLabel: 'Show All Positions',
    },
    detail: {
      backToCareers: 'Back to Open Positions',
      summaryHeading: 'Position Overview',
      applySectionTitle: 'Send Your Application',
      applyPrimaryCta: 'Apply for This Position',
      applyNote:
        'Clicking apply opens your email client pre-addressed to carrier@waveiot.tech with the position title in the subject line. No files are uploaded or stored on this website.',
      copyEmailLabel: 'Copy Email',
      copiedEmailLabel: 'Email Copied',
      otherPositionsHeading: 'Other Open Positions at WaveIoT.tech',
    },
    spontaneous: {
      eyebrow: 'Recruitment Team',
      title: 'Do not see your exact role listed?',
      body: 'If you work across optomechatronics, embedded Linux, computer vision, or human-factors research and want to build privacy-first Edge-AI hardware in Eindhoven, reach out to our recruitment team directly.',
      ctaLabel: 'Contact Our Recruitment Team',
      locationLabel: 'High Tech Campus 5, 5656 AE Eindhoven, The Netherlands',
    },
    jobs: [
      {
        slug: 'master-graduation-internship',
        index: '01',
        category: 'robotics',
        accentLabel: 'Master Thesis · 9 Months',
        title:
          'Master Graduation Internship (9 Months): Empirical Eye- & Head-Movement Modeling for Humanoid Robotics',
        englishSubjectTitle:
          'Master Graduation Internship (9 Months): Empirical Eye- & Head-Movement Modeling for Humanoid Robotics',
        employmentType: 'Full-time Master Graduation Internship',
        levelOrDuration: '9 Months',
        location: 'Eindhoven, Netherlands',
        shortDescription:
          'Develop and validate an empirical model of coupled human eye- and head-movement dynamics, then implement natural human-like gaze behavior on an existing humanoid robot platform.',
        tags: [
          'Robotics',
          'Human-Robot Interaction',
          'Eye Tracking',
          'Python',
          'C++',
          'Kinematic Modeling',
          'ROS / ROS2',
        ],
        metadataFields: [
          { label: 'Company', value: 'WaveIoT.tech (Fontys Spin-off)' },
          {
            label: 'Location',
            value: 'High Tech Campus 5, 5656 AE Eindhoven, The Netherlands',
          },
          {
            label: 'Duration',
            value: '9 Months (Full-time Master Thesis / Graduation Project)',
          },
          {
            label: 'Focus Area',
            value:
              'System Design, Human-Robot Interaction (HRI), Eye-Tracking & Biomechanical/Empirical Modeling',
          },
          {
            label: 'Start Date',
            value:
              'Q1 / Q2 2027 (Flexible in consultation with your university supervisor)',
          },
        ],
        aboutTitle: 'About WaveIoT.tech',
        aboutParagraphs: [
          'At WaveIoT.tech, we build privacy-first, contactless Edge-AI eye- and head-tracking systems that understand natural human gaze, posture, and visual attention without wearables. Operating from the heart of Brainport at High Tech Campus Eindhoven, we bridge optomechatronics, real-time computer vision, and cognitive robotics.',
        ],
        overviewTitle: 'The Graduation Challenge',
        overviewParagraphs: [
          'Humanoid robots often feel mechanical and unnatural because their eye and head movements rely on rigid, pre-programmed trajectories rather than true human sensorimotor coordination. In natural human behavior, eye saccades, fixations, and head rotations follow tight biomechanical coupling rules (such as the Vestibulo-Ocular Reflex and gaze-shift kinematics).',
          'Your mission is to design and validate an empirical model of coupled human eye- and head-movement dynamics and implement it onto an existing humanoid robot platform—giving the robot genuinely human-like gaze behavior.',
        ],
        responsibilitiesTitle: 'Key Responsibilities & Project Phases',
        responsibilities: [
          {
            title: '1. Human Gaze & Head Data Acquisition (Empirical Recording)',
            bullets: [
              'Use WaveIoT.tech’s contactless, high-precision eye- and head-tracking setup to record natural human eye-head coordination across realistic interaction scenarios (e.g., reading, object tracking, conversational turn-taking, and wide-angle visual shifts).',
            ],
          },
          {
            title: '2. Empirical & Mathematical Modeling',
            bullets: [
              'Analyze temporal and spatial relationships between ocular rotation (saccades/fixations) and head kinematics (yaw, pitch, roll velocity profiles).',
              'Formulate an empirical, real-time kinematic model that predicts natural eye-head coordination and micro-behaviors.',
            ],
          },
          {
            title:
              '3. System Design & Integration on an Existing Humanoid Robot',
            bullets: [
              'Translate the empirical model into a modular system design and control architecture tailored to the actuator constraints (degrees of freedom, latency, velocity limits) of an existing humanoid robot head/eye mechanism.',
              'Implement and validate the human-like gaze controller on the physical robot hardware.',
            ],
          },
          {
            title: '4. Validation & Benchmarking',
            bullets: [
              'Evaluate the "human-likeness," smoothness, and responsiveness of the robot\'s gaze behavior through quantitative trajectory metrics and human-robot interaction user studies.',
            ],
          },
        ],
        profileTitle: 'Your Profile',
        profileBullets: [
          'Currently enrolled in a Master’s program in Robotics, Systems & Control, Mechatronics, Biomedical Engineering, Human-Technology Interaction (HTI), or Computer Science / AI.',
          'Strong affinity with system design, kinematic modeling, and sensorimotor control.',
          'Hands-on experience with Python and/or C++ (experience with ROS/ROS2, OpenCV, or real-time control systems is a strong plus).',
          'Analytical mindset with the drive to turn experimental human tracking data into working robotic hardware behavior.',
          'Fluent in English (Dutch is a plus, not required).',
        ],
        offerTitle: 'What We Offer',
        offers: [
          {
            label: 'High-Tech R&D Environment',
            description:
              'Work directly at High Tech Campus 5 (Eindhoven) alongside experienced deep-tech engineers and researchers.',
          },
          {
            label: 'Cutting-Edge Hardware Access',
            description:
              'Full access to WaveIoT.tech’s contactless eye-tracking hardware, Edge-AI compute stack, and humanoid robotic test platform.',
          },
          {
            label: 'Close Supervision & Academic Alignment',
            description:
              'Structured guidance from WaveIoT.tech’s founder and technical leads, fully aligned with your university’s Master thesis requirements.',
          },
          {
            label: 'Internship Allowance & Future Growth',
            description:
              'Competitive monthly graduation allowance, travel reimbursement (if applicable), and strong potential for a full-time engineering role after graduation.',
          },
        ],
        howToApplyTitle: 'How to Apply',
        howToApplyText:
          'Send your CV, a brief motivation (highlighting your experience with robotics, system design, or modeling), and your preferred start date to:',
        howToApplyEmailLabel: 'Email',
        howToApplyLocationLabel: 'Location',
        howToApplyLocationValue: 'High Tech Campus 5, 5656 AE Eindhoven',
        applyButtonLabel: 'Apply for This Position',
      },
      {
        slug: 'senior-embedded-engineer',
        index: '02',
        category: 'embedded',
        accentLabel: 'Full-time · Senior (5+ Years)',
        title: 'Senior Embedded Systems & Edge-AI Engineer',
        englishSubjectTitle: 'Senior Embedded Systems & Edge-AI Engineer',
        employmentType: 'Full-time',
        levelOrDuration: 'Senior — 5+ Years',
        location: 'Eindhoven, Netherlands',
        workingHours: '36–40 hours/week',
        shortDescription:
          'Take ownership of the embedded software and neural inference pipeline powering our next-generation, fully integrated, 100% offline AI camera platform.',
        tags: [
          'Embedded Systems',
          'Edge-AI',
          'C++17/20',
          'Computer Vision',
          'Embedded Linux',
          'OpenCV',
          'Model Quantization',
          'NVIDIA Jetson',
          'ONNX Runtime',
        ],
        metadataFields: [
          { label: 'Company', value: 'WaveIoT.tech (Fontys Spin-off)' },
          {
            label: 'Location',
            value: 'High Tech Campus 5, 5656 AE Eindhoven, The Netherlands',
          },
          { label: 'Employment Type', value: 'Full-time (36–40 hours/week)' },
          {
            label: 'Experience Level',
            value:
              'Senior (5+ years in Embedded Systems, Computer Vision & Edge-AI Deployment)',
          },
        ],
        aboutTitle: 'About WaveIoT.tech',
        aboutParagraphs: [
          'At WaveIoT.tech, we are building the next generation of privacy-first, contactless Edge-AI eye- and head-tracking hardware. Operating from High Tech Campus Eindhoven, we combine precision optomechatronics, hardware-level display-signal processing, and 100% offline Edge-AI to power real-time cognitive coaching, enterprise R&D productivity, and non-invasive clinical diagnostics—without wearables or cloud dependencies.',
        ],
        overviewTitle: 'The Role',
        overviewParagraphs: [
          'As our Senior Embedded Systems & Edge-AI Engineer, you will own the core embedded software and neural inference pipeline running directly on our edge hardware—taking our platform from a modular TRL 6 system to a fully integrated, self-contained All-in-One 100% Offline AI Camera.',
          'You will bridge low-level hardware control (motors, encoders, optical sensors, volatile memory buffers) with optimized real-time computer vision and on-device language/vision models.',
        ],
        responsibilitiesTitle: 'Key Responsibilities',
        responsibilities: [
          {
            title: '1. Real-Time Embedded & Hardware Control',
            bullets: [
              'Architect deterministic embedded firmware/Linux drivers in C/C++ for closed-loop motorized X-rail actuation, position-encoder feedback, optical sensor synchronization, and inline HDMI/DisplayPort frame-buffer capture.',
              'Enforce strict volatile RAM memory management so raw image frames are processed in real time and immediately wiped (zero persistent storage / GDPR-by-design).',
            ],
          },
          {
            title: '2. Embedded Image Processing & Computer Vision Pipeline',
            bullets: [
              'Optimize high-speed image processing pipelines (OpenCV, GStreamer, V4L2, CUDA/NPU acceleration) for 3D FaceMesh landmark extraction, pupil/iris tracking, and real-time background pixel/parallax correction.',
            ],
          },
          {
            title: '3. On-Device LLM / SLM / VLM & Model Quantization (PTQ / QAT)',
            bullets: [
              'Deploy and optimize compact Large/Small Language Models (LLMs/SLMs), Vision-Language Models (VLMs), and local speech-to-text (STT) models on embedded NPUs/GPUs (e.g., NVIDIA Jetson, Qualcomm, Hailo, or Rockchip) for 100% offline voice commands and Socratic coaching.',
              'Execute model compression—including Post-Training Quantization (PTQ), Quantization-Aware Training (QAT) (INT8/INT4), and pruning—using TensorRT, ONNX Runtime, or LiteRT to meet tight latency, memory bandwidth, and thermal budgets.',
            ],
          },
          {
            title: '4. System Architecture & Quality Standards',
            bullets: [
              'Drive hardware-software co-design toward our integrated single-camera product, maintaining rigorous engineering documentation aligned with Quality Management System (QMS) practices and CE/MDR readiness.',
            ],
          },
        ],
        profileTitle: 'Required Qualifications',
        qualificationGroups: [
          {
            title: 'Education',
            body: 'MSc or BSc in Embedded Systems, Electrical Engineering, Computer Science, Robotics, or a related technical discipline.',
          },
          {
            title: 'Embedded Engineering (5+ years)',
            body: 'Deep proficiency in modern C++ (C++17/20) and Python, Embedded Linux (Yocto/Buildroot), multithreading, DMA/zero-copy video pipelines, and real-time peripheral interfaces (MIPI CSI-2, USB3, SPI, I2C, CAN/UART).',
          },
          {
            title: 'Image Processing & Computer Vision',
            body: 'Proven production experience with real-time camera pipelines, camera calibration/homography, OpenCV, and hardware-accelerated video inference.',
          },
          {
            title: 'Edge-AI & Model Optimization',
            body: 'Hands-on experience deploying neural networks onto resource-constrained edge accelerators (NPUs/GPUs), including practical mastery of quantization (PTQ/QAT, FP16/INT8/INT4), KV-cache/memory optimization, and running quantized LLMs / SLMs / VLMs or local voice models offline.',
          },
          {
            title: 'Problem-Solving Mindset',
            body: 'Comfort working in a fast-paced deep-tech startup environment where hardware, optics, and AI models evolve together.',
          },
        ],
        niceToHaveTitle: 'Nice-to-Have Skills',
        niceToHaveBullets: [
          'Experience with FPGA / SoC video pass-through (HDMI/DisplayPort RX/TX) or EDID emulation.',
          'Familiarity with Quality Management Systems (QMS — ISO 9001 / ISO 13485), CE certification, or the EU Cyber Resilience Act / EU AI Act.',
          'Experience with local OCR / mathematical formula recognition or acoustic/voice-activity detection (VAD) on edge devices.',
        ],
        offerTitle: 'What We Offer',
        offers: [
          {
            label: 'Core Technical Ownership',
            description:
              'Shape the foundational embedded & Edge-AI architecture of a patented Brainport deep-tech startup from the ground up.',
          },
          {
            label: 'Prime Innovation Hub',
            description:
              'Work at High Tech Campus 5 (Eindhoven) with direct access to top R&D partners, clinical pilots, and hardware labs.',
          },
          {
            label: 'Competitive Package',
            description:
              'Competitive salary, flexible working conditions, and the opportunity to participate in our early-stage employee equity/ESOP pool as we scale through 2027.',
          },
        ],
        howToApplyTitle: 'How to Apply',
        howToApplyText:
          'Send your CV and a short overview of an embedded vision or quantized Edge-AI system you have built to:',
        howToApplyEmailLabel: 'Email',
        howToApplyLocationLabel: 'Location',
        howToApplyLocationValue: 'High Tech Campus 5, 5656 AE Eindhoven',
        howToApplyWebLabel: 'Web',
        howToApplyWebValue: 'www.waveiot.tech',
        applyButtonLabel: 'Apply for This Position',
      },
      {
        slug: 'electrical-engineering-assistant',
        index: '03',
        category: 'electronics',
        accentLabel: 'Part-Time · 12–20 h/wk',
        title:
          'Part-Time Electrical Engineering Student Assistant (Prototyping, HIL & Test Automation)',
        englishSubjectTitle:
          'Part-Time Electrical Engineering Student Assistant (Prototyping, HIL & Test Automation)',
        employmentType: 'Part-Time Student Assistant',
        levelOrDuration: 'BSc / MSc Students',
        location: 'Eindhoven, Netherlands',
        workingHours: '12–20 hours/week',
        shortDescription:
          'Work directly with our engineering team to build, test, and validate advanced optomechatronic prototypes, automated testing environments, and Edge-AI hardware systems.',
        tags: [
          'Electrical Engineering',
          'Electronics',
          'Prototyping',
          'Hardware-in-the-Loop',
          'Software-in-the-Loop',
          'Python',
          'Test Automation',
          'Embedded Systems',
        ],
        metadataFields: [
          { label: 'Company', value: 'WaveIoT.tech (Fontys Spin-off)' },
          {
            label: 'Location',
            value: 'High Tech Campus 5, 5656 AE Eindhoven, The Netherlands',
          },
          {
            label: 'Employment Type',
            value:
              'Part-time Student Assistant (12–20 hours/week, flexible around classes and exams)',
          },
          {
            label: 'Target Group',
            value:
              'BSc or MSc Student in Electrical Engineering, Mechatronics, Embedded Systems, or Automotive/Robotics Engineering',
          },
        ],
        aboutTitle: 'About WaveIoT.tech',
        aboutParagraphs: [
          'At WaveIoT.tech, we are developing a next-generation, privacy-first Edge-AI eye- and head-tracking hardware platform. Operating from High Tech Campus Eindhoven, we combine motorized precision mechanics, hardware-level display-signal interfaces, and 100% offline Edge-AI to power real-time cognitive assistance and non-invasive diagnostics—without wearables or cloud dependencies.',
        ],
        overviewTitle: 'The Role',
        overviewParagraphs: [
          'As our Part-Time Electrical Engineering Student Assistant, you will work directly alongside our founder and senior engineers to build, wire, test, and validate cutting-edge prototypes.',
          'You will play a hands-on role in Hardware-in-the-Loop (HIL) testing, Software-in-the-Loop (SIL) simulation, test automation, and benchmarking our real-time Edge-AI models on physical hardware.',
        ],
        responsibilitiesTitle: 'Key Responsibilities',
        responsibilities: [
          {
            title: '1. Cutting-Edge Hardware Prototyping',
            bullets: [
              'Assemble, wire, solder, and debug electro-mechanical prototypes—including stepper/BLDC motor drivers, position encoders, optical sensor modules, power distribution boards, and inline HDMI/DisplayPort hardware interfaces.',
              'Assist with PCB bring-up, signal integrity checks (oscilloscope, logic analyzer, multimeter), and thermal/power profiling of embedded Edge-AI compute boards.',
            ],
          },
          {
            title:
              '2. Hardware-in-the-Loop (HIL) & Software-in-the-Loop (SIL) Setup',
            bullets: [
              'Build and maintain HIL/SIL test benches that feed synchronized synthetic and recorded sensor/video streams into our embedded hardware to verify closed-loop motor response, latency, and gaze-tracking accuracy.',
            ],
          },
          {
            title: '3. Test Automation & AI Model Validation',
            bullets: [
              'Write automated test scripts in Python (and C/C++ where needed) to run repeatable regression tests on firmware updates and quantized Edge-AI models.',
              'Collect, log, and analyze validation metrics (frame-to-photon latency, encoder positioning error, power consumption, and gaze coordinate precision across multi-screen setups).',
            ],
          },
          {
            title: '4. Lab Organization & Documentation',
            bullets: [
              'Maintain clean schematic/wiring documentation, BOM updates, and structured test reports to support our 2027 R&D milestones.',
            ],
          },
        ],
        profileTitle: 'Your Profile',
        profileBullets: [
          'Currently enrolled as a BSc (3rd/4th year) or MSc student in Electrical Engineering, Mechatronics, Embedded Systems, or a closely related field (e.g., at TU/e or Fontys).',
          'Practical hands-on experience with electronics prototyping (microcontrollers/SoCs, motor control, sensors, soldering, and lab measurement tools).',
          'Solid programming skills in Python for data logging and test automation; familiarity with C/C++, Git, or Linux is a strong plus.',
          'Enthusiastic about AI/computer vision on embedded hardware, HIL/SIL verification, and turning lab prototypes into reliable engineering systems.',
          'Available for 12 to 20 hours per week on-site at High Tech Campus Eindhoven, with fluency in English.',
        ],
        offerTitle: 'What We Offer',
        offers: [
          {
            label: 'Real Deep-Tech Experience',
            description:
              'Build tangible Edge-AI and optomechatronic hardware at High Tech Campus 5 (Eindhoven)—far beyond standard student jobs.',
          },
          {
            label: 'Flexible Schedule',
            description:
              'Working hours tailored around your university lectures, project deadlines, and exam periods.',
          },
          {
            label: 'Competitive Student Compensation',
            description:
              'Attractive hourly student rate plus travel reimbursement (if applicable), with strong potential to grow into a Bachelor/Master graduation thesis or full-time engineering role.',
          },
        ],
        howToApplyTitle: 'How to Apply',
        howToApplyText:
          'Send your CV and a brief note about a hardware, electronics, or automation project you enjoyed building to:',
        howToApplyEmailLabel: 'Email',
        howToApplyLocationLabel: 'Location',
        howToApplyLocationValue: 'High Tech Campus 5, 5656 AE Eindhoven',
        applyButtonLabel: 'Apply for This Position',
      },
    ],
  },

  nl: {
    seoTitle:
      'Vacatures bij WaveIoT.tech | Bouwen aan de toekomst van mensgerichte AI',
    seoDescription:
      'Ontdek vacatures voor engineering, robotica, embedded systems en Edge-AI bij WaveIoT.tech op High Tech Campus Eindhoven.',
    hero: {
      eyebrow: 'Vacatures · High Tech Campus 5, Eindhoven',
      title: 'Bouw aan de toekomst van mensgerichte AI',
      description:
        'Sluit je aan bij WaveIoT.tech en help de volgende generatie privacy-first Edge-AI, computer vision en intelligente mens-machine-interactie vormgeven.',
      supportingMessage:
        'Wij brengen engineering, robotica, kunstmatige intelligentie en menselijk gedrag samen om technologie te ontwikkelen die daadwerkelijk het verschil maakt.',
      primaryCta: 'Bekijk openstaande vacatures',
      secondaryCta: 'Ontdek WaveIoT.tech',
      metaLocation: 'High Tech Campus 5, Eindhoven',
      metaCount: '3 openstaande vacatures',
      metaFocus: 'Fontys Spin-off · Edge-AI & Optomechatronica',
      imageAlt:
        'Precisielenzen en glazen prisma op een optische bank in een Europees onderzoekslaboratorium.',
    },
    culture: {
      eyebrow: 'Werken bij WaveIoT.tech',
      title: 'Waar engineering en menselijke intelligentie samenkomen',
      paragraphs: [
        'Bij WaveIoT.tech ontwikkelen we privacy-first, contactloze eye- en head-tracking systemen op basis van Edge-AI. Ons werk combineert optomechatronica, real-time computer vision, embedded systems en mensgerichte technologie.',
        'Werken bij ons betekent bijdragen aan uitdagende engineeringvraagstukken, experimenteren met opkomende technologieën en onderzoeksconcepten omzetten in praktische systemen.',
      ],
      pillars: [
        {
          index: '01.',
          title: 'Deep-Tech Innovatie',
          description:
            'Werk aan geavanceerde technologieën waarin computer vision, AI, robotica en precisiehardware samenkomen.',
        },
        {
          index: '02.',
          title: 'Praktische Engineering',
          description:
            'Neem deel aan concrete R&D-projecten en draag direct bij aan echte hardware- en softwaresystemen.',
        },
        {
          index: '03.',
          title: 'Samenwerkende Omgeving',
          description:
            'Werk nauw samen met ervaren engineers, onderzoekers en technisch leiders.',
        },
        {
          index: '04.',
          title: 'Continue Groei',
          description:
            'Ontwikkel je technische expertise door uitdagende projecten, experimenten en kennisdeling.',
        },
      ],
    },
    positions: {
      eyebrow: 'Openstaande Functies',
      title: 'Ontdek onze openstaande vacatures',
      subtitle:
        'Vind de kans die aansluit bij jouw expertise, interesses en ambities.',
      viewPositionCta: 'Bekijk functie',
      filters: {
        all: 'Alle vacatures',
        robotics: 'Robotica & HRI',
        embedded: 'Embedded & Edge-AI',
        electronics: 'Elektrotechniek & Test',
      },
      emptyFilterText:
        'Er zijn momenteel geen vacatures binnen deze filtercategorie.',
      resetFilterLabel: 'Toon alle vacatures',
    },
    detail: {
      backToCareers: 'Terug naar alle vacatures',
      summaryHeading: 'Functieoverzicht',
      applySectionTitle: 'Verstuur je sollicitatie',
      applyPrimaryCta: 'Solliciteer op deze functie',
      applyNote:
        'Via de knop opent je e-mailprogramma automatisch met carrier@waveiot.tech als ontvanger en de functietitel in het onderwerp. Er worden geen bestanden op deze website geüpload of opgeslagen.',
      copyEmailLabel: 'Kopieer e-mailadres',
      copiedEmailLabel: 'E-mailadres gekopieerd',
      otherPositionsHeading: 'Andere openstaande vacatures bij WaveIoT.tech',
    },
    spontaneous: {
      eyebrow: 'Recruitmentteam',
      title: 'Staat jouw specifieke functie er niet tussen?',
      body: 'Werk je binnen optomechatronica, embedded Linux, computer vision of human-factors onderzoek en wil je in Eindhoven bouwen aan privacy-first Edge-AI hardware? Neem rechtstreeks contact op met ons recruitmentteam.',
      ctaLabel: 'Neem contact op met recruitment',
      locationLabel: 'High Tech Campus 5, 5656 AE Eindhoven, Nederland',
    },
    jobs: [
      {
        slug: 'master-graduation-internship',
        index: '01',
        category: 'robotics',
        accentLabel: 'Masterscriptie · 9 maanden',
        title:
          'Master afstudeerstage (9 maanden): Empirische oog- en hoofdbewegingsmodellering voor humanoïde robotica',
        englishSubjectTitle:
          'Master Graduation Internship (9 Months): Empirical Eye- & Head-Movement Modeling for Humanoid Robotics',
        employmentType: 'Voltijd master afstudeerstage',
        levelOrDuration: '9 maanden',
        location: 'Eindhoven, Nederland',
        shortDescription:
          'Ontwikkel en valideer een empirisch model van gekoppelde menselijke oog- en hoofdbewegingsdynamiek en implementeer natuurlijk, mensachtig kijkgedrag op een bestaand humanoïde robotplatform.',
        tags: [
          'Robotica',
          'Human-Robot Interaction',
          'Eye Tracking',
          'Python',
          'C++',
          'Kinematische modellering',
          'ROS / ROS2',
        ],
        metadataFields: [
          { label: 'Bedrijf', value: 'WaveIoT.tech (Fontys Spin-off)' },
          {
            label: 'Locatie',
            value: 'High Tech Campus 5, 5656 AE Eindhoven, Nederland',
          },
          {
            label: 'Duur',
            value: '9 maanden (voltijd masterscriptie / afstudeerproject)',
          },
          {
            label: 'Focusgebied',
            value:
              'Systeemontwerp, Human-Robot Interaction (HRI), eye-tracking en biomechanische/empirische modellering',
          },
          {
            label: 'Startdatum',
            value:
              'Q1 / Q2 2027 (flexibel in overleg met je universiteitsbegeleider)',
          },
        ],
        aboutTitle: 'Over WaveIoT.tech',
        aboutParagraphs: [
          'Bij WaveIoT.tech bouwen we privacy-first, contactloze Edge-AI eye- en head-tracking systemen die de natuurlijke menselijke blik, houding en visuele aandacht begrijpen zonder wearables. Vanuit het hart van Brainport op High Tech Campus Eindhoven verbinden we optomechatronica, real-time computer vision en cognitieve robotica.',
        ],
        overviewTitle: 'De afstudeeruitdaging',
        overviewParagraphs: [
          'Humanoïde robots voelen vaak mechanisch en onnatuurlijk aan omdat hun oog- en hoofdbewegingen steunen op stijve, voorgeprogrammeerde trajecten in plaats van echte menselijke sensomotorische coördinatie. In natuurlijk menselijk gedrag volgen oogsaccades, fixaties en hoofdrotaties strakke biomechanische koppelingsregels (zoals de vestibulo-oculaire reflex en blikverschuivingskinematica).',
          'Jouw missie is om een empirisch model van gekoppelde menselijke oog- en hoofdbewegingsdynamiek te ontwerpen en te valideren en dit te implementeren op een bestaand humanoïde robotplatform—zodat de robot echt mensachtig kijkgedrag vertoont.',
        ],
        responsibilitiesTitle: 'Belangrijkste verantwoordelijkheden & projectfasen',
        responsibilities: [
          {
            title: '1. Dataverzameling menselijke blik & hoofd (empirische registratie)',
            bullets: [
              'Gebruik de contactloze, uiterst nauwkeurige eye- en head-tracking opstelling van WaveIoT.tech om natuurlijke menselijke oog-hoofdcoördinatie vast te leggen in realistische interactiescenario’s (zoals lezen, objecttracking, gespreksbeurtwisseling en brede visuele verschuivingen).',
            ],
          },
          {
            title: '2. Empirische & wiskundige modellering',
            bullets: [
              'Analyseer temporele en ruimtelijke relaties tussen oogrotatie (saccades/fixaties) en hoofdkinematica (yaw-, pitch- en roll-snelheidsprofielen).',
              'Formuleer een empirisch, real-time kinematisch model dat natuurlijke oog-hoofdcoördinatie en microgedrag voorspelt.',
            ],
          },
          {
            title: '3. Systeemontwerp & integratie op een bestaande humanoïde robot',
            bullets: [
              'Vertaal het empirische model naar een modulair systeemontwerp en regelarchitectuur afgestemd op de actuatorbeperkingen (vrijheidsgraden, latentie, snelheidslimieten) van een bestaand humanoïde robot hoofd-/oogmechanisme.',
              'Implementeer en valideer de mensachtige blikregelaar op de fysieke robothardware.',
            ],
          },
          {
            title: '4. Validatie & benchmarking',
            bullets: [
              'Evalueer de "menselijkheid", vloeiendheid en responsiviteit van het kijkgedrag van de robot met kwantitatieve trajectmetrieken en gebruikersstudies rond mens-robot-interactie.',
            ],
          },
        ],
        profileTitle: 'Jouw profiel',
        profileBullets: [
          'Momenteel ingeschreven bij een masteropleiding in Robotics, Systems & Control, Mechatronics, Biomedical Engineering, Human-Technology Interaction (HTI) of Computer Science / AI.',
          'Sterke affiniteit met systeemontwerp, kinematische modellering en sensomotorische aansturing.',
          'Praktische ervaring met Python en/of C++ (ervaring met ROS/ROS2, OpenCV of real-time regelsystemen is een grote pré).',
          'Analytische instelling met de drive om experimentele menselijke trackingdata om te zetten in werkend robothardwaregedrag.',
          'Vloeiend in Engels (Nederlands is een pré, niet vereist).',
        ],
        offerTitle: 'Wat wij bieden',
        offers: [
          {
            label: 'High-tech R&D-omgeving',
            description:
              'Werk direct op High Tech Campus 5 (Eindhoven) naast ervaren deep-tech engineers en onderzoekers.',
          },
          {
            label: 'Toegang tot geavanceerde hardware',
            description:
              'Volledige toegang tot de contactloze eye-tracking hardware, Edge-AI compute stack en het humanoïde robottestplatform van WaveIoT.tech.',
          },
          {
            label: 'Nauwe begeleiding & academische aansluiting',
            description:
              'Gestructureerde begeleiding door de oprichter en technische leiders van WaveIoT.tech, volledig afgestemd op de masterscriptie-eisen van jouw universiteit.',
          },
          {
            label: 'Stagevergoeding & doorgroeiperspectief',
            description:
              'Concurrerende maandelijkse afstudeervergoeding, reiskostenvergoeding (indien van toepassing) en sterke kans op een voltijd engineeringfunctie na afstuderen.',
          },
        ],
        howToApplyTitle: 'Hoe te solliciteren',
        howToApplyText:
          'Stuur je cv, een korte motivatie (met nadruk op je ervaring met robotica, systeemontwerp of modellering) en je gewenste startdatum naar:',
        howToApplyEmailLabel: 'E-mail',
        howToApplyLocationLabel: 'Locatie',
        howToApplyLocationValue: 'High Tech Campus 5, 5656 AE Eindhoven',
        applyButtonLabel: 'Solliciteer op deze functie',
      },
      {
        slug: 'senior-embedded-engineer',
        index: '02',
        category: 'embedded',
        accentLabel: 'Voltijd · Senior (5+ jaar)',
        title: 'Senior Embedded Systems & Edge-AI Engineer',
        englishSubjectTitle: 'Senior Embedded Systems & Edge-AI Engineer',
        employmentType: 'Voltijd',
        levelOrDuration: 'Senior — 5+ jaar',
        location: 'Eindhoven, Nederland',
        workingHours: '36–40 uur/week',
        shortDescription:
          'Neem eigenaarschap over de embedded software en neurale inferentiepipeline die ons volgende-generatie, volledig geïntegreerde, 100% offline AI-cameraplatform aandrijft.',
        tags: [
          'Embedded Systems',
          'Edge-AI',
          'C++17/20',
          'Computer Vision',
          'Embedded Linux',
          'OpenCV',
          'Model Quantization',
          'NVIDIA Jetson',
          'ONNX Runtime',
        ],
        metadataFields: [
          { label: 'Bedrijf', value: 'WaveIoT.tech (Fontys Spin-off)' },
          {
            label: 'Locatie',
            value: 'High Tech Campus 5, 5656 AE Eindhoven, Nederland',
          },
          { label: 'Dienstverband', value: 'Voltijd (36–40 uur/week)' },
          {
            label: 'Ervaringsniveau',
            value:
              'Senior (5+ jaar in Embedded Systems, Computer Vision & Edge-AI deployment)',
          },
        ],
        aboutTitle: 'Over WaveIoT.tech',
        aboutParagraphs: [
          'Bij WaveIoT.tech bouwen we de volgende generatie privacy-first, contactloze Edge-AI eye- en head-tracking hardware. Vanuit High Tech Campus Eindhoven combineren we precisie-optomechatronica, beeldsignaalverwerking op hardwareniveau en 100% offline Edge-AI voor real-time cognitieve coaching, enterprise R&D-productiviteit en niet-invasieve klinische diagnostiek—zonder wearables of cloudafhankelijkheden.',
        ],
        overviewTitle: 'De rol',
        overviewParagraphs: [
          'Als onze Senior Embedded Systems & Edge-AI Engineer ben je eigenaar van de kern van de embedded software en neurale inferentiepipeline die rechtstreeks op onze edge-hardware draait—en breng je ons platform van een modulair TRL 6-systeem naar een volledig geïntegreerde, zelfstandige All-in-One 100% Offline AI-camera.',
          'Je slaat de brug tussen low-level hardwareaansturing (motoren, encoders, optische sensoren, vluchtige geheugenbuffers) en geoptimaliseerde real-time computer vision en lokale taal-/visiemodellen.',
        ],
        responsibilitiesTitle: 'Belangrijkste verantwoordelijkheden',
        responsibilities: [
          {
            title: '1. Real-time embedded & hardwareaansturing',
            bullets: [
              'Ontwerp deterministische embedded firmware/Linux-drivers in C/C++ voor closed-loop gemotoriseerde X-rail-actuatie, positie-encoderfeedback, synchronisatie van optische sensoren en inline HDMI/DisplayPort-framebuffer-capture.',
              'Dwing strikt vluchtig RAM-geheugenbeheer af zodat ruwe beeldframes in real time worden verwerkt en direct worden gewist (geen permanente opslag / GDPR-by-design).',
            ],
          },
          {
            title: '2. Embedded beeldverwerking & computer vision-pipeline',
            bullets: [
              'Optimaliseer snelle beeldverwerkingspipelines (OpenCV, GStreamer, V4L2, CUDA/NPU-versnelling) voor 3D FaceMesh-landmarkextractie, pupil-/iristracking en real-time achtergrondpixel-/parallaxcorrectie.',
            ],
          },
          {
            title: '3. On-device LLM / SLM / VLM & modelkwantisatie (PTQ / QAT)',
            bullets: [
              'Implementeer en optimaliseer compacte Large/Small Language Models (LLM’s/SLM’s), Vision-Language Models (VLM’s) en lokale spraak-naar-tekst (STT) modellen op embedded NPU’s/GPU’s (zoals NVIDIA Jetson, Qualcomm, Hailo of Rockchip) voor 100% offline spraakopdrachten en socratische coaching.',
              'Voer modelcompressie uit—waaronder Post-Training Quantization (PTQ), Quantization-Aware Training (QAT) (INT8/INT4) en pruning—met TensorRT, ONNX Runtime of LiteRT om te voldoen aan strakke budgetten voor latentie, geheugenbandbreedte en thermiek.',
            ],
          },
          {
            title: '4. Systeemarchitectuur & kwaliteitsstandaarden',
            bullets: [
              'Stuur hardware-software co-design aan richting ons geïntegreerde enkelvoudige cameraproduct, met grondige technische documentatie in lijn met Quality Management System (QMS)-praktijken en CE/MDR-gereedheid.',
            ],
          },
        ],
        profileTitle: 'Vereiste kwalificaties',
        qualificationGroups: [
          {
            title: 'Opleiding',
            body: 'MSc of BSc in Embedded Systems, Electrical Engineering, Computer Science, Robotics of een verwante technische discipline.',
          },
          {
            title: 'Embedded Engineering (5+ jaar)',
            body: 'Diepgaande beheersing van modern C++ (C++17/20) en Python, Embedded Linux (Yocto/Buildroot), multithreading, DMA/zero-copy videopipelines en real-time perifere interfaces (MIPI CSI-2, USB3, SPI, I2C, CAN/UART).',
          },
          {
            title: 'Beeldverwerking & Computer Vision',
            body: 'Aantoonbare productie-ervaring met real-time camerapipelines, camerakalibratie/homografie, OpenCV en hardwareversnelde video-inferentie.',
          },
          {
            title: 'Edge-AI & Modeloptimalisatie',
            body: 'Praktische ervaring met het uitrollen van neurale netwerken op energie- en geheugenbeperkte edge-accelerators (NPU’s/GPU’s), waaronder beheersing van kwantisatie (PTQ/QAT, FP16/INT8/INT4), KV-cache-/geheugenoptimalisatie en het offline draaien van gekwantiseerde LLM’s / SLM’s / VLM’s of lokale spraakmodellen.',
          },
          {
            title: 'Probleemoplossend vermogen',
            body: 'Comfortabel in een snelbewegende deep-tech startup-omgeving waar hardware, optiek en AI-modellen samen evolueren.',
          },
        ],
        niceToHaveTitle: 'Pré vaardigheden',
        niceToHaveBullets: [
          'Ervaring met FPGA / SoC video pass-through (HDMI/DisplayPort RX/TX) of EDID-emulatie.',
          'Bekendheid met kwaliteitsmanagementsystemen (QMS — ISO 9001 / ISO 13485), CE-certificering of de EU Cyber Resilience Act / EU AI Act.',
          'Ervaring met lokale OCR / herkenning van wiskundige formules of akoestische / spraakactiviteitsdetectie (VAD) op edge-apparaten.',
        ],
        offerTitle: 'Wat wij bieden',
        offers: [
          {
            label: 'Technisch kerneigenaarschap',
            description:
              'Vorm de fundamentele embedded- en Edge-AI-architectuur van een gepatenteerde Brainport deep-tech startup vanaf de basis.',
          },
          {
            label: 'Toonaangevende innovatiehub',
            description:
              'Werk op High Tech Campus 5 (Eindhoven) met directe toegang tot top R&D-partners, klinische pilots en hardwarelabs.',
          },
          {
            label: 'Concurrerend pakket',
            description:
              'Concurrerend salaris, flexibele werkomstandigheden en de mogelijkheid om deel te nemen aan onze vroegefase aandelen-/ESOP-regeling terwijl we in 2027 opschalen.',
          },
        ],
        howToApplyTitle: 'Hoe te solliciteren',
        howToApplyText:
          'Stuur je cv en een kort overzicht van een embedded vision- of gekwantiseerd Edge-AI-systeem dat je hebt gebouwd naar:',
        howToApplyEmailLabel: 'E-mail',
        howToApplyLocationLabel: 'Locatie',
        howToApplyLocationValue: 'High Tech Campus 5, 5656 AE Eindhoven',
        howToApplyWebLabel: 'Web',
        howToApplyWebValue: 'www.waveiot.tech',
        applyButtonLabel: 'Solliciteer op deze functie',
      },
      {
        slug: 'electrical-engineering-assistant',
        index: '03',
        category: 'electronics',
        accentLabel: 'Deeltijd · 12–20 uur/week',
        title:
          'Deeltijd student-assistent elektrotechniek (prototyping, HIL & testautomatisering)',
        englishSubjectTitle:
          'Part-Time Electrical Engineering Student Assistant (Prototyping, HIL & Test Automation)',
        employmentType: 'Deeltijd student-assistent',
        levelOrDuration: 'BSc / MSc studenten',
        location: 'Eindhoven, Nederland',
        workingHours: '12–20 uur/week',
        shortDescription:
          'Werk direct samen met ons engineeringteam om geavanceerde optomechatronische prototypes, geautomatiseerde testomgevingen en Edge-AI hardwaresystemen te bouwen, te testen en te valideren.',
        tags: [
          'Elektrotechniek',
          'Elektronica',
          'Prototyping',
          'Hardware-in-the-Loop',
          'Software-in-the-Loop',
          'Python',
          'Testautomatisering',
          'Embedded Systems',
        ],
        metadataFields: [
          { label: 'Bedrijf', value: 'WaveIoT.tech (Fontys Spin-off)' },
          {
            label: 'Locatie',
            value: 'High Tech Campus 5, 5656 AE Eindhoven, Nederland',
          },
          {
            label: 'Dienstverband',
            value:
              'Deeltijd student-assistent (12–20 uur/week, flexibel rond colleges en tentamens)',
          },
          {
            label: 'Doelgroep',
            value:
              'BSc- of MSc-student in Electrical Engineering, Mechatronics, Embedded Systems of Automotive/Robotics Engineering',
          },
        ],
        aboutTitle: 'Over WaveIoT.tech',
        aboutParagraphs: [
          'Bij WaveIoT.tech ontwikkelen we een volgende-generatie, privacy-first Edge-AI eye- en head-tracking hardwareplatform. Vanuit High Tech Campus Eindhoven combineren we gemotoriseerde precisiemechanica, beeldsignaalinterfaces op hardwareniveau en 100% offline Edge-AI voor real-time cognitieve ondersteuning en niet-invasieve diagnostiek—zonder wearables of cloudafhankelijkheden.',
        ],
        overviewTitle: 'De rol',
        overviewParagraphs: [
          'Als onze deeltijd student-assistent elektrotechniek werk je direct naast onze oprichter en senior engineers aan het bouwen, bedraden, testen en valideren van geavanceerde prototypes.',
          'Je speelt een praktische rol in Hardware-in-the-Loop (HIL)-testen, Software-in-the-Loop (SIL)-simulatie, testautomatisering en het benchmarken van onze real-time Edge-AI-modellen op fysieke hardware.',
        ],
        responsibilitiesTitle: 'Belangrijkste verantwoordelijkheden',
        responsibilities: [
          {
            title: '1. Geavanceerde hardware-prototyping',
            bullets: [
              'Assembleer, bedraad, soldeer en debug elektromechanische prototypes—waaronder stappen-/BLDC-motordrivers, positie-encoders, optische sensormodules, voedingsdistributieborden en inline HDMI/DisplayPort-hardware-interfaces.',
              'Ondersteun bij PCB bring-up, signaalintegriteitscontroles (oscilloscoop, logic analyzer, multimeter) en thermische/vermogensprofilering van embedded Edge-AI compute boards.',
            ],
          },
          {
            title:
              '2. Hardware-in-the-Loop (HIL) & Software-in-the-Loop (SIL) opstelling',
            bullets: [
              'Bouw en onderhoud HIL/SIL-testopstellingen die gesynchroniseerde synthetische en opgenomen sensor-/videostreams naar onze embedded hardware sturen om closed-loop motorrespons, latentie en bliknauwkeurigheid te verifiëren.',
            ],
          },
          {
            title: '3. Testautomatisering & AI-modelvalidatie',
            bullets: [
              'Schrijf geautomatiseerde testscripts in Python (en C/C++ waar nodig) voor herhaalbare regressietesten op firmware-updates en gekwantiseerde Edge-AI-modellen.',
              'Verzamel, log en analyseer validatiemetrieken (frame-to-photon latentie, encoderpositiefout, stroomverbruik en coördinaatprecisie van de blik over meerdere schermen).',
            ],
          },
          {
            title: '4. Laborganisatie & documentatie',
            bullets: [
              'Houd schone schema-/bedradingsdocumentatie, BOM-updates en gestructureerde testrapporten bij ter ondersteuning van onze R&D-mijlpalen voor 2027.',
            ],
          },
        ],
        profileTitle: 'Jouw profiel',
        profileBullets: [
          'Momenteel ingeschreven als BSc- (3e/4e jaar) of MSc-student in Electrical Engineering, Mechatronics, Embedded Systems of een nauw verwant vakgebied (bijv. aan TU/e of Fontys).',
          'Praktische hands-on ervaring met elektronicaprototyping (microcontrollers/SoC’s, motoraansturing, sensoren, solderen en labmeetapparatuur).',
          'Solide programmeervaardigheden in Python voor datalogging en testautomatisering; bekendheid met C/C++, Git of Linux is een grote pré.',
          'Enthousiast over AI/computer vision op embedded hardware, HIL/SIL-verificatie en het omzetten van labprototypes in betrouwbare engineeringsystemen.',
          'Beschikbaar voor 12 tot 20 uur per week op locatie bij High Tech Campus Eindhoven, met vloeiende beheersing van het Engels.',
        ],
        offerTitle: 'Wat wij bieden',
        offers: [
          {
            label: 'Echte deep-tech ervaring',
            description:
              'Bouw tastbare Edge-AI en optomechatronische hardware op High Tech Campus 5 (Eindhoven)—veel verder dan een standaard studentenbaan.',
          },
          {
            label: 'Flexibel rooster',
            description:
              'Werktijden afgestemd op jouw colleges, projectdeadlines en tentamenperiodes.',
          },
          {
            label: 'Concurrerende studentenbeloning',
            description:
              'Aantrekkelijk uurtarief voor studenten plus reiskostenvergoeding (indien van toepassing), met sterke kans om door te groeien naar een bachelor-/masterscriptie of voltijd engineeringrol.',
          },
        ],
        howToApplyTitle: 'Hoe te solliciteren',
        howToApplyText:
          'Stuur je cv en een korte toelichting op een hardware-, elektronica- of automatiseringsproject dat je met plezier hebt gebouwd naar:',
        howToApplyEmailLabel: 'E-mail',
        howToApplyLocationLabel: 'Locatie',
        howToApplyLocationValue: 'High Tech Campus 5, 5656 AE Eindhoven',
        applyButtonLabel: 'Solliciteer op deze functie',
      },
    ],
  },
};
