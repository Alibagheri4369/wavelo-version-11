import {
  CameraPresetId,
  EyeTrackerSceneCopy,
  SceneModeId,
} from '../components/EyeTrackerScene';
import teamMember1Url from '../assets/images/team/member-1.webp';
import teamMember2Url from '../assets/images/team/member-2.webp';
import teamMember3Url from '../assets/images/team/member-3.webp';
import teamMember4Url from '../assets/images/team/member-4.webp';
import campusWaterfrontUrl from '../assets/images/campus/waterfront.webp';

export type Language = 'en' | 'nl';
export type PageRoute = 'home' | 'product' | 'about' | 'careers';
export type SectionAnchor = 'scene-3d' | 'about-contact';

export const WAVEIOT_OFFICE_IMAGE = campusWaterfrontUrl;

export interface SubsystemChapter {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  motionDetail: string;
  imageSrc: string;
  imageAlt: string;
  preset: CameraPresetId;
  mode?: SceneModeId;
  inspectLabel: string;
}

export interface MotionTipItem {
  index: string;
  title: string;
  description: string;
}

export interface CognitiveTabItem {
  id: 'coach' | 'onboarding' | 'attention' | 'privacy';
  label: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface CapabilityMatrixItem {
  id: string;
  index: string;
  bannerEyebrow: string;
  bigMetric: string;
  subtext: string;
  rightPill: string;
  cardTitle: string;
  cardDescription: string;
}

export interface ArchitectureLayerItem {
  index: string;
  name: string;
  technology: string;
  responsibility: string;
}

export interface TranslationContent {
  nav: {
    home: string;
    product: string;
    about: string;
    careers: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
    mainNavAriaLabel: string;
    mobileNavAriaLabel: string;
  };
  loader: {
    siteTitle: string;
    siteSubtitle: string;
    sceneTitle: string;
    sceneSubtitle: string;
  };
  scene3d: EyeTrackerSceneCopy;
  home: {
    kicker: string;
    heroTitle: string;
    heroBody: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    scrollToSceneAriaLabel: string;
    heroEyeLabel: string;
    heroCamera: {
      ariaLabel: string;
      badge: string;
      greetings: string[];
      scrollDownLine: string;
      scrollUpLine: string;
      hoverFocusLine: string;
    };
    marqueeAriaLabel: string;
    marqueeItems: string[];
    pillars: {
      index: string;
      title: string;
      description: string;
    }[];
    opticalField: {
      eyebrow: string;
      title: string;
      description: string;
      hint: string;
      modesAriaLabel: string;
      modeReticle: string;
      modeIris: string;
      modeVectors: string;
    };
    walkthroughEyebrow: string;
    walkthroughTitle: string;
    walkthroughLead: string;
    chapters: SubsystemChapter[];
    tipsEyebrow: string;
    tipsTitle: string;
    tips: MotionTipItem[];
    notifyTitle: string;
    notifyBody: string;
    notifyPlaceholder: string;
    notifySubmit: string;
    notifyError: string;
    notifyUnavailable: string;
  };
  product: {
    statusMeta: string;
    title: string;
    lead: string;
    heroImageAlt: string;
    scrollToArchitectureAriaLabel: string;
    heroSpecs: {
      label: string;
      value: string;
    }[];
    kinematicsEyebrow: string;
    kinematicsTitle: string;
    kinematicsBody: string;
    ergonomicSpanLabel: string;
    dofCards: {
      index: string;
      title: string;
      axisLabel: string;
      description: string;
      widgetLabel: string;
    }[];
    featureStrip: {
      eyebrow: string;
      heading: string;
      body: string;
      tabs: CognitiveTabItem[];
    };
    capabilitiesMatrix: {
      eyebrow: string;
      heading: string;
      topRightHint: string;
      interfaceNote: string;
      items: CapabilityMatrixItem[];
    };
    systemArchitecture: {
      eyebrow: string;
      heading: string;
      lead: string;
      connectsToLayerPrefix: string;
      layers: ArchitectureLayerItem[];
      transparencyHeading: string;
      transparencyLead: string;
      notImplementedItems: string[];
    };
    backToDemoCta: string;
    contactStudioCta: string;
    notifyEyebrow: string;
    notifyTitle: string;
    notifyBody: string;
    notifyBadge: string;
    notifyEmailLabel: string;
    notifyPlaceholder: string;
    notifySubmit: string;
    notifyError: string;
    notifyUnavailableTitle: string;
    notifyUnavailableBody: string;
  };
  about: {
    meta: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    scrollToProfileAriaLabel: string;
    studioImageAlt: string;
    hqTitle: string;
    hqLead: string;
    hqImageAlt: string;
    hqImageCaption: string;
    teamEyebrow: string;
    teamTitle: string;
    teamLead: string;
    teamLabLabel: string;
    teamMembers: {
      index: string;
      name: string;
      role: string;
      bio: string;
      imageSrc: string;
    }[];
    storyTitle: string;
    storyParagraphs: string[];
    solutionsTitle: string;
    solutions: {
      id: string;
      title: string;
      description: string;
    }[];
    facts: {
      label: string;
      value: string;
    }[];
    contactTitle: string;
    contactBody: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    validationError: string;
    unavailableMessage: string;
    addressLabel: string;
    addressLines: string[];
    directEmailLabel: string;
    phoneLabel: string;
    registrationLabel: string;
    mapTitle: string;
    mapCta: string;
    mapTabLabel: string;
    hqTabLabel: string;
    copyAddressLabel: string;
    copiedAddressLabel: string;
  };
  footer: {
    tagline: string;
    studioIdentity: string;
    rights: string;
    linkedinAriaLabel: string;
  };
  forms: {
    submittingLabel: string;
    sentTitle: string;
    sentNewsletterBody: string;
    sentProductBody: string;
    sentContactBody: string;
    duplicateError: string;
    rateLimitError: string;
    networkError: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    backHomeCta: string;
  };
  errorBoundary: {
    title: string;
    message: string;
    retryLabel: string;
  };
}

const enContent: TranslationContent = {
    nav: {
      home: 'Home',
      product: 'Product',
      about: 'About Us',
      careers: 'Careers',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      languageLabel: 'Language',
      mainNavAriaLabel: 'Main navigation',
      mobileNavAriaLabel: 'Mobile navigation',
    },
    loader: {
      siteTitle: 'WaveIoT.tech Optical Calibration',
      siteSubtitle: 'Initializing dual-axis gaze optics and workspace stage...',
      sceneTitle: 'Acquiring 3D Operator & Eye Optics',
      sceneSubtitle: 'Aligning linear rail carriage and corneal pupil targets...',
    },
    scene3d: {
      badge: 'WaveIoT.tech · Dual-Axis Rail & Pupil Optics',
      hint: 'Double-click inside viewport to enter or exit 3D rotation · Scroll to zoom',
      hideControls: 'Hide Settings',
      showControls: 'Show Settings',
      modeLabel: 'Motion',
      modeCalibration: 'Natural + Cursor',
      modeSweep: 'Auto L↔R + Cursor',
      modeCursor: 'Cursor Lock',
      modeExploded: 'Exploded Optics',
      pauseLabel: 'Pause',
      resumeLabel: 'Play',
      voiceOnLabel: 'Voice On',
      voiceOffLabel: 'Voice Muted',
      beamsLabel: 'Optic Rays',
      cameraLabel: 'Camera View',
      camBehindUser: '01. Behind User',
      camCameraChase: '02. Camera Chase',
      camCameraMacro: '03. Camera Macro',
      camOverhead: '04. Overhead',
      camOperatorFace: '05. Face & Talk',
      camHandsDesk: '06. Hands & Desk',
      activityLabel: 'Workstation Activity',
      activityAuto: 'Auto Flow',
      activityTyping: '10-Finger Type',
      activityMouse: 'Mouse & Scroll',
      activitySpeaking: 'Speak',
      hudShow: 'Show Dock (H)',
      hudHide: 'Hide Dock',
      statusTyping: 'Typing on Keyboard',
      statusKbGaze: 'Typing on Keyboard · KB Gaze',
      statusMouse: 'Mouse & Scroll',
      statusSpeaking: 'Speaking · Lip-Sync',
      statusReading: 'Reading Monitors',
      statusListening: 'Listening',
      statusSettling: 'Settling',
      statusIdle: 'Idle',
      storyLabel: 'Character Interaction',
      storyAuto: 'Auto Dialogue',
      storyCurious: 'Ask Camera',
      storyHappy: 'Happy / Laugh',
      storySad: 'Sad / Concerned',
      finishLabel: 'Hardware Finish',
      finishWave: 'Wave Blue',
      finishOrange: 'Signal Orange',
      finishAsh: 'Dawn Ash',
      finishObsidian: 'Obsidian',
      finishTeal: 'Nordic Teal',
      backdropLabel: 'Studio Background',
      backdropDawn: 'Dawn Mist',
      backdropGallery: 'Pure White',
      backdropLab: 'Dark Lab',
      backdropWarm: 'Warm Stone',
      reticleLabel: 'Monitor Pointer',
      reticleOptical: 'Optical Ring',
      reticleCursor: 'Mouse Cursor',
      reticleDot: 'Laser Dot',
      reticlePulse: 'IR Pulse',
      monitorsLabel: 'Live Monitor Feeds',
      monitorAllRandom: 'All Random',
      monitorLeft: 'Left Screen',
      monitorCenter: 'Center Screen',
      monitorRight: 'Right Screen',
      feedWebsite: 'Wikipedia',
      feedWebShowcase: 'Nature Photo',
      feedDialogue: 'Q&A Chat',
      feedCode: 'VS Code',
      feedMath: 'Math',
      feedEyeScan: 'Eye Scan',
      feedVideo: 'Video',
      feedDiagram: 'Schematic',
      feedRandom: 'Random',
      resetView: 'Reset',
      telemetryRail: 'Rail X',
      telemetryAim: 'Gimbal',
      fallbackTitle: '3D Optical Preview',
      fallbackBody: 'WebGL is disabled in this browser environment.',
      operatorFallbackNotice:
        'Operator avatar unavailable — optical rig and displays remain active.',
      touchLockHint: 'Double-click to rotate 3D',
      touchExitLabel: '3D Rotate Active · Double-click to exit',
      mobileTouchLockHint: 'Double-tap to rotate 3D · Swipe to scroll page',
      mobileExploreExitLabel: '3D Active · Double-tap to exit',
      mobileDiscoverTitle: 'Double-Click / Double-Tap to Rotate 3D',
      mobileDiscoverSubtitle: 'Repeat double-click anytime to exit rotation',
    },
    home: {
      kicker: 'Offline Edge-AI Gaze Architecture · Eindhoven, NL',
      heroTitle:
        'Precision multi-screen gaze tracking with a 100% offline AI coach.',
      heroBody:
        'Following natural head movement across triple-display desks without headsets or cloud connections, WaveIoT.tech analyzes code, math, and document reading patterns to guide deep work, verify critical training, and unlock measurable team growth.',
      heroPrimaryCta: 'Explore Full Architecture',
      heroSecondaryCta: 'About Our Studio',
      scrollToSceneAriaLabel: 'Scroll to 3D viewport',
      heroEyeLabel: 'Live 2D Camera Gaze & Greeting',
      heroCamera: {
        ariaLabel:
          'Interactive 2D WaveIoT.tech camera looking at you, greeting you, and tracking your cursor and scroll',
        badge: 'WAVEIOT CAM · ONLINE',
        greetings: [
          'Hello there! Welcome to WaveIoT.tech — how are you doing today?',
          'Nice to meet you! My 2D lens follows wherever you point or scroll.',
          'Hope you are having a great day! Scroll down to explore the studio.',
        ],
        scrollDownLine:
          'Scrolling down? I am looking right toward that area with you!',
        scrollUpLine:
          'Welcome back to the top! How is everything looking so far?',
        hoverFocusLine:
          'Right here with you! Move your mouse or scroll and watch me follow.',
      },
      marqueeAriaLabel: 'Optical hardware capabilities',
      marqueeItems: [
        '2-DOF Linear Rail',
        '±540 mm X-Axis Travel',
        '850 nm Corneal Glint Ring',
        'Sapphire Multi-Element Optic',
        '1,080 mm Triple-Monitor Span',
        'Wave Blue CNC Anodized',
        'Zero Wearable Headgear',
        'Eindhoven Optical Engineering',
      ],
      pillars: [
        {
          index: '01.',
          title: 'Lateral Linear Rail (DOF 1)',
          description:
            'The camera carriage translates strictly left and right along the overhead T-slot aluminum rail to stay aligned with the viewer’s gaze path.',
        },
        {
          index: '02.',
          title: 'Precision Pupil Gimbal (DOF 2)',
          description:
            'A compact yaw-and-pitch optical head locks its sapphire lens and infrared emitter ring onto the exact center of the moving pupil.',
        },
        {
          index: '03.',
          title: 'Zoom-Out Workspace Scale',
          description:
            'Scroll out in the 3D scene above to reveal the full seated operator, ergonomic chair, triple displays, and live Wave Blue gaze heatmap.',
        },
      ],
      opticalField: {
        eyebrow: 'Interactive Corneal Vector Field',
        title: 'Responsive infrared reticle lock across the desktop horizon.',
        description:
          'Move your pointer across this sensor grid to preview how the WaveIoT.tech optical head weights corneal reflections and dynamically tightens aperture focus around the active gaze coordinate.',
        hint: 'Move cursor or touch across the optical reticle grid',
        modesAriaLabel: 'Optical grid modes',
        modeReticle: 'Reticle Field',
        modeIris: 'Iris Matrix',
        modeVectors: 'Beam Vectors',
      },
      walkthroughEyebrow: 'System Breakdown',
      walkthroughTitle: 'Every subsystem working in one synchronized 3D loop.',
      walkthroughLead:
        'Inspect each stage of the WaveIoT.tech optical rail architecture below, or jump the interactive 3D viewport directly to any subsystem.',
      chapters: [
        {
          index: '01.',
          eyebrow: 'Anatomical Gaze Target',
          title: 'Realistic Pupil & Corneal Glint Capture',
          description:
            'Instead of abstract target markers, the system locks onto natural ocular geometry—tracking subtle pupil contraction, radial iris displacement, and corneal infrared reflections across wide monitor sweeps.',
          motionDetail:
            'Binocular convergence rotates both eyes smoothly toward active screen coordinates while the sapphire lens maintains constant pupil lock.',
          imageSrc: '/assets/media/walkthrough/pupil-optics-lens.webp',
          imageAlt:
            'Macro photograph of a human eye framed inside a precision sapphire AR-coated 50mm f/1.4 blue anodized camera lens.',
          preset: 'behind_user',
          mode: 'calibration',
          inspectLabel: 'Inspect Behind User in 3D',
        },
        {
          index: '02.',
          eyebrow: 'Two-Motion Mechanical Rig',
          title: 'Horizontal Rail Slide & Optical Lens Aim',
          description:
            'Mechanically disciplined to exactly two primary motions: smooth left-to-right carriage travel on four V-groove stainless rollers along the aluminum beam, paired with micro-gimbal lens aiming toward the pupil.',
          motionDetail:
            'Articulated drag-chain links carry power and high-speed optical data cleanly as the Wave Blue anodized carriage traverses the rail.',
          imageSrc: '/assets/media/walkthrough/rail-hardware-flatlay.webp',
          imageAlt:
            'Overhead flat-lay of WaveIoT.tech hardware components including stainless bearings, a Wave Blue anodized gimbal housing, an optical lens, an extruded aluminum rail, and an articulated black cable drag chain.',
          preset: 'camera_closeup',
          mode: 'exploded',
          inspectLabel: 'Inspect Camera Macro in 3D',
        },
        {
          index: '03.',
          eyebrow: 'Multi-Monitor Research Desk',
          title: 'Seated Operator & Live Gaze Heatmap Telemetry',
          description:
            'Mounted above three angled displays on a rigid aluminum gantry, the tracker captures unobstructed eye motion across wide multi-screen workstations without intrusive desk clutter or head straps.',
          motionDetail:
            'Switch to Camera Chase view to ride directly behind the moving rail camera and observe the operator’s eyes and head motion from the front.',
          imageSrc: '/assets/media/walkthrough/triple-monitor-rig.webp',
          imageAlt:
            'Daylight studio workstation with three monitors displaying eye-tracking data heatmaps beneath a compact camera mounted on an overhead horizontal aluminum rail.',
          preset: 'camera_chase',
          mode: 'calibration',
          inspectLabel: 'Follow Camera Chase View',
        },
      ],
      tipsEyebrow: 'Interactive Controls & Motion Tips',
      tipsTitle: 'How to inspect every angle and motion in the 3D viewport.',
      tips: [
        {
          index: '01.',
          title: 'Zoom Out to Reveal the Character',
          description:
            'Use your scroll wheel, pinch gesture, or click “01. Behind User” in the bottom dock to pull back from the macro eye view and reveal the full seated head, torso, and triple-monitor desk.',
        },
        {
          index: '02.',
          title: 'Double-Click to Rotate in 3D',
          description:
            'Double-click (or double-tap on mobile) anywhere inside the viewport to unlock free 3D orbit and zoom—then double-click or press Escape again to exit and resume smooth page scrolling.',
        },
        {
          index: '03.',
          title: 'Jump Across Camera Angles',
          description:
            'Use the compact bottom dock to switch seamlessly between Behind User, Camera Chase, Macro Optics, Overhead, Operator Face, and Hands & Desk perspectives.',
        },
      ],
      notifyTitle: 'Follow the WaveIoT.tech release updates',
      notifyBody:
        'Automated release mailing is currently disabled in this frontend-only preview. For early dossiers or SDK documentation, contact info@waveiot.tech directly.',
      notifyPlaceholder: 'name@company.com',
      notifySubmit: 'Check Availability',
      notifyError: 'Please enter a valid email address.',
      notifyUnavailable:
        'Direct form submission is not active in this frontend-only preview. Please email info@waveiot.tech to request release updates.',
    },
    product: {
      statusMeta:
        'Offline Edge-AI Architecture · Multi-Screen Cognitive & Gaze Intelligence',
      title:
        'Offline Edge-AI eye tracking & personal cognitive coach for multi-monitor work.',
      lead: 'WaveIoT.tech combines natural head-and-gaze tracking across multi-screen desks with a 100% offline AI co-pilot—decoding reading patterns in code, math, and technical documents to accelerate onboarding and workforce growth.',
      heroImageAlt:
        'Wave Blue anodized eye-tracking camera carriage on a brushed aluminum linear rail above desktop monitors.',
      scrollToArchitectureAriaLabel: 'Scroll to cognitive and kinematic architecture',
      heroSpecs: [
        { label: 'Tracking Span', value: '3-Screen / 1,080 mm' },
        { label: 'Processing', value: '100% Offline Edge-AI' },
        { label: 'Reading Analysis', value: 'Code · Math · Specs' },
        { label: 'Privacy Mode', value: 'Zero-Cloud / GDPR' },
      ],
      kinematicsEyebrow: 'Cognitive & Kinematic Architecture',
      kinematicsTitle: 'Natural Head Movement Meets Reading Intelligence',
      kinematicsBody:
        'Instead of forcing rigid posture or sending screen data to the cloud, our rail-guided optical unit follows natural head rotation across multi-monitor setups—capturing line-level reading behavior across dense code, equations, and engineering documentation.',
      ergonomicSpanLabel:
        'Multi-Screen Ergonomic Span (-540 mm | 0 mm | +540 mm)',
      dofCards: [
        {
          index: '01.',
          title: 'Natural Head & Multi-Screen Tracking',
          axisLabel: 'Axis X · ±540 mm Multi-Screen',
          description:
            'Follows natural head turns across triple-display workstations, maintaining sub-line gaze accuracy without interrupting deep work or requiring host-PC software.',
          widgetLabel: 'Active Display Zone (1:3 LEFT | CENTER | RIGHT)',
        },
        {
          index: '02.',
          title: 'Offline Cognitive Coach & Reading Analytics',
          axisLabel: 'Edge-AI · Code, Math & Technical Docs',
          description:
            'Detects fixations, regressions, and comprehension bottlenecks in code, formulas, and technical manuals—triggering instant offline coaching and objective attention insights.',
          widgetLabel: 'Attention & Comprehension (REAL-TIME SCORE)',
        },
      ],
      featureStrip: {
        eyebrow:
          'COGNITIVE ENGINE · CODE · MATHEMATICS · TECHNICAL DOCUMENTATION',
        heading: 'Offline Personal Coach & Reading Pattern Intelligence',
        body: 'Identifies where engineers or trainees stall on complex code, mathematical formulas, or critical specs—delivering real-time offline guidance without exposing proprietary data.',
        tabs: [
          {
            id: 'coach',
            label: 'COACH',
            title: 'Personal AI Coach for Code & Math',
            summary:
              'Detects reading loops on complex formulas or code and offers immediate, offline Socratic feedback without interrupting deep work.',
            highlights: [
              '100% offline AI co-pilot',
              'Decodes reading patterns in code, math, and technical documents',
            ],
          },
          {
            id: 'onboarding',
            label: 'ONBOARDING',
            title: 'Verified Onboarding & Critical Training',
            summary:
              'Verifies genuine reading and comprehension of key knowledge and compliance modules—turning passive clicks into measurable mastery.',
            highlights: [
              'Confirms trainees actually read and grasp critical procedures',
              'Accelerates onboarding and workforce growth',
            ],
          },
          {
            id: 'attention',
            label: 'ATTENTION',
            title: 'Line-Level Attention & Growth Insights',
            summary:
              'Tracks fixations, regressions, and comprehension bottlenecks across triple-display workstations to turn friction into targeted skill growth.',
            highlights: [
              'Objective focus metrics bridge gaps between employees and employers',
              'Follows natural head turns across multi-monitor setups',
            ],
          },
          {
            id: 'privacy',
            label: 'PRIVACY',
            title: 'Zero-Cloud Privacy Architecture',
            summary:
              'All gaze, voice, and screen analysis runs locally in volatile memory; zero surveillance data leaves the desk.',
            highlights: [
              'Zero-Cloud / GDPR privacy mode',
              'Delivers offline guidance without exposing proprietary data',
            ],
          },
        ],
      },
      capabilitiesMatrix: {
        eyebrow: 'Enterprise Workforce & Learning Intelligence',
        heading:
          'Verified Comprehension, Faster Onboarding & Mutual Growth',
        topRightHint:
          'Click any capability tile to inspect its cognitive & privacy matrix',
        interfaceNote:
          'Interactive website matrix presenting approved capability descriptions; live Edge-AI inference is not executed in this browser preview.',
        items: [
          {
            id: 'verified-onboarding',
            index: '01',
            bannerEyebrow:
              'CAPABILITY 01 / 04 · Verified Onboarding & Critical Training',
            bigMetric: '100% Intentional',
            subtext:
              'Verifies genuine reading and comprehension of key knowledge and compliance modules—turning passive clicks into measurable mastery.',
            rightPill: 'Offline Edge-AI · Zero Cloud',
            cardTitle: 'Verified Onboarding: Key Knowledge Proof',
            cardDescription:
              'Confirms trainees actually read and grasp critical procedures, reducing onboarding time and costly errors.',
          },
          {
            id: 'personal-ai-coach',
            index: '02',
            bannerEyebrow:
              'CAPABILITY 02 / 04 · Personal AI Coach',
            bigMetric: 'Personal AI Coach: Code & Math Assist',
            subtext:
              'Detects reading loops on complex formulas or code and offers immediate, offline Socratic feedback.',
            rightPill: '',
            cardTitle: 'Personal AI Coach: Code & Math Assist',
            cardDescription:
              'Detects reading loops on complex formulas or code and offers immediate, offline Socratic feedback.',
          },
          {
            id: 'alignment-growth',
            index: '03',
            bannerEyebrow:
              'CAPABILITY 03 / 04 · Alignment & Growth',
            bigMetric: 'Alignment & Growth: Attention Score',
            subtext:
              'Objective focus metrics bridge gaps between employees and employers—turning friction into targeted skill growth.',
            rightPill: '',
            cardTitle: 'Alignment & Growth: Attention Score',
            cardDescription:
              'Objective focus metrics bridge gaps between employees and employers—turning friction into targeted skill growth.',
          },
          {
            id: 'privacy-by-design',
            index: '04',
            bannerEyebrow:
              'CAPABILITY 04 / 04 · Privacy-by-Design',
            bigMetric: 'Privacy-by-Design: 100% Offline AI',
            subtext:
              'All gaze, voice, and screen analysis runs locally in volatile memory; zero surveillance data leaves the desk.',
            rightPill: '',
            cardTitle: 'Privacy-by-Design: 100% Offline AI',
            cardDescription:
              'All gaze, voice, and screen analysis runs locally in volatile memory; zero surveillance data leaves the desk.',
          },
        ],
      },
      systemArchitecture: {
        eyebrow: 'Verified Website Software Architecture',
        heading: 'How this web application is engineered across six layers.',
        lead: 'This diagram documents the actual frontend stack running in this repository—distinct from the marketed Edge-AI hardware & offline cognitive product architecture above.',
        connectsToLayerPrefix: '→ Connects to layer ',
        layers: [
          {
            index: '01.',
            name: 'Presentation Layer',
            technology: 'React 19 + TypeScript',
            responsibility:
              'Renders the website pages, reusable UI components, interactive tabs, navigation, and application state.',
          },
          {
            index: '02.',
            name: 'Styling Layer',
            technology: 'Tailwind CSS 4',
            responsibility:
              'Provides responsive layouts, typography, spacing, colors, and component styling.',
          },
          {
            index: '03.',
            name: '3D Rendering Layer',
            technology: 'Three.js',
            responsibility:
              'Renders the interactive 3D eye-tracking workstation, hardware representation, camera views, and scene interactions.',
          },
          {
            index: '04.',
            name: 'Animation Layer',
            technology: 'Motion / motion-react',
            responsibility:
              'Provides page transitions, UI animations, and visual motion effects.',
          },
          {
            index: '05.',
            name: 'Application and Localization Layer',
            technology: 'React State + TypeScript + translations.ts',
            responsibility:
              'Controls page navigation, selected states, language switching, and English/Dutch content.',
          },
          {
            index: '06.',
            name: 'Build and Delivery Layer',
            technology: 'Vite',
            responsibility:
              'Bundles the frontend application and generates the production-ready static assets.',
          },
        ],
        transparencyHeading: 'Architecture Transparency Scope',
        transparencyLead:
          'To distinguish the website codebase clearly from the marketed product vision, the current repository does not contain:',
        notImplementedItems: [
          'A production AI inference engine',
          'A verified local Edge-AI runtime',
          'A backend API or automated email submission server',
          'A production database',
          'A verified cloud-free volatile-memory processing pipeline',
          'A real gaze analytics data service',
        ],
      },
      backToDemoCta: 'Explore Interactive 3D on Home',
      contactStudioCta: 'Book a Pilot Demo',
      notifyEyebrow: 'Enterprise Pilots, Onboarding & SDK',
      notifyTitle: 'Deploy offline cognitive coaching & onboarding pilots.',
      notifyBody:
        'Enter your work email to receive the technical whitepaper, privacy architecture brief, and B2B pilot program details.',
      notifyBadge: 'Offline Privacy & GDPR Brief',
      notifyEmailLabel: 'Work email',
      notifyPlaceholder: 'name@company.com',
      notifySubmit: 'Request Pilot Brief',
      notifyError: 'Please enter a valid work email address.',
      notifyUnavailableTitle: 'Backend submission service unavailable',
      notifyUnavailableBody:
        'This frontend-only application has no configured submission or email delivery server, so your request was not transmitted. Please contact info@waveiot.tech directly for the whitepaper, privacy brief, and pilot program.',
    },
    about: {
      meta: 'Our Studio · Eindhoven, Netherlands · Eye-Tracking & Robotics',
      titleLine1: 'Understand your attention. Improve your',
      titleLine2: 'focus.',
      lead: 'WaveIoT.tech B.V. is a deep-tech company based at High Tech Campus 5 in Eindhoven, the Netherlands. We combine eye tracking with personal AI coaching to help researchers and developers improve their daily focus and productivity.',
      scrollToProfileAriaLabel: 'Scroll to company profile',
      studioImageAlt:
        'Engineers working inside the WaveIoT.tech optical R&D studio at High Tech Campus Eindhoven overlooking the campus pond.',
      hqTitle: 'Our Office in Eindhoven (HTC 5)',
      hqLead:
        'High Tech Campus 5, 5656 AE Eindhoven, The Netherlands — where optical hardware engineering, human–robot interaction research, and offline AI calibration come together.',
      hqImageAlt:
        'WaveIoT.tech campus view at High Tech Campus 5, 5656 AE Eindhoven, The Netherlands.',
      hqImageCaption:
        'WaveIoT.tech · High Tech Campus 5, 5656 AE Eindhoven, The Netherlands (51.4112° N, 5.4581° E).',
      teamEyebrow: 'Leadership & Engineering',
      teamTitle: 'Four specialists guiding optical research and hardware craft.',
      teamLead:
        'Select any specialist panel to inspect their optical research focus and role inside our Eindhoven laboratory.',
      teamLabLabel: 'Eindhoven Lab',
      teamMembers: [
        {
          index: '01.',
          name: 'Hendrik van der Meer',
          role: 'Chief Executive Officer & Optical Architect',
          bio: 'Leads non-wearable infrared eye-tracking geometry and long-baseline multi-monitor calibration research.',
          imageSrc: teamMember1Url,
        },
        {
          index: '02.',
          name: 'Dr. Sofie Verhoeven',
          role: 'Head of Computer Vision & Corneal Modeling',
          bio: 'Designs sub-millimeter Purkinje glint extraction pipelines and low-latency pupil homography solvers.',
          imageSrc: teamMember2Url,
        },
        {
          index: '03.',
          name: 'Pieter de Groot',
          role: 'Principal Mechatronics & Rail Engineer',
          bio: 'Engineered the whisper-quiet 2-DOF linear aluminum gantry, V-groove bearings, and micro-gimbal actuator.',
          imageSrc: teamMember3Url,
        },
        {
          index: '04.',
          name: 'Anouk Lindeman',
          role: 'Director of Hardware Product & Studio Operations',
          bio: 'Oversees industrial finish tolerances, laboratory partnerships across Europe, and ISO-grade batch assembly.',
          imageSrc: teamMember4Url,
        },
      ],
      storyTitle: 'Why we build eye trackers',
      storyParagraphs: [
        'Traditional clinical eye trackers often required users to keep their heads still. At WaveIoT.tech, we design eye trackers for human sensory feedback through natural movement in everyday working environments.',
        'Our personal AI coach analyzes gaze patterns to identify potential lapses in attention. Personalized feedback helps researchers and developers recognize distractions, understand when they work best and build more productive daily habits.',
      ],
      solutionsTitle: 'Our Solutions',
      solutions: [
        {
          id: 'personal-ai-coach',
          title: '01. Personal AI Coach',
          description:
            'Recognize when your focus drifts and improve daily productivity with private, offline AI coaching.',
        },
        {
          id: 'ai-co-scientist',
          title: '02. AI Co-Scientist',
          description:
            'Overcome research roadblocks with relevant scientific insights tailored to your current task.',
        },
        {
          id: 'humanoid-robotics',
          title: '03. Humanoid Robotics',
          description:
            'Make human–robot interaction more intuitive through natural eye movements and coordinated head motion.',
        },
      ],
      facts: [
        { label: 'Company Location', value: 'Eindhoven, HTC 5' },
        { label: 'Focus Area', value: 'Rail Eye Tracking' },
        { label: 'KVK Registration', value: '82284148' },
      ],
      contactTitle: 'Get in touch',
      contactBody:
        'For enterprise pilot demos, research inquiries, or hardware discussions at High Tech Campus 5, reach out to our team directly.',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.nl',
      messageLabel: 'Message',
      messagePlaceholder:
        'Tell us briefly about your pilot or eye-tracking use case...',
      submitLabel: 'Send Message',
      validationError:
        'Please complete your name, a valid email address, and a short message.',
      unavailableMessage:
        'Automated contact submission is not connected in this frontend-only preview. Please email info@waveiot.tech or call +31647200179 directly.',
      addressLabel: 'Office Address',
      addressLines: [
        'WaveIoT.tech B.V.',
        'High Tech Campus 5',
        '5656 AE Eindhoven',
        'The Netherlands',
      ],
      directEmailLabel: 'Email',
      phoneLabel: 'Phone',
      registrationLabel: 'BTW & KVK',
      mapTitle: 'Location · Google Maps',
      mapCta: 'Open in Google Maps',
      mapTabLabel: 'Studio Map',
      hqTabLabel: 'Corporate Visual',
      copyAddressLabel: 'High Tech Campus 5, Eindhoven',
      copiedAddressLabel: 'Copied GPS location',
    },
    footer: {
      tagline:
        'Precision rail-mounted eye-tracking hardware in Wave Blue and Dawn Ash.',
      studioIdentity:
        'Our Studio · Eindhoven, Netherlands · Eye-Tracking & Robotics',
      rights: 'WaveIoT.tech B.V. All rights reserved.',
      linkedinAriaLabel: 'Visit WaveIoT.tech on LinkedIn (opens in new tab)',
    },
    forms: {
      submittingLabel: 'Sending...',
      sentTitle: 'Request delivered',
      sentNewsletterBody:
        'Thank you — your release notification request has been delivered to the WaveIoT.tech team.',
      sentProductBody:
        'Thank you — your Enterprise Pilot & Privacy Dossier request has been delivered.',
      sentContactBody:
        'Thank you — your message has been delivered to our Eindhoven studio.',
      duplicateError:
        'This email address already submitted this request recently.',
      rateLimitError:
        'Too many attempts in a short window. Please wait a few minutes before retrying.',
      networkError:
        'Could not reach the delivery service right now. Please try again or email info@waveiot.tech.',
    },
    notFound: {
      eyebrow: 'HTTP 404 · Page Not Found',
      title: 'The requested WaveIoT.tech page could not be found.',
      body: 'The URL or section hash you opened does not match an active page on WaveIoT.tech. Return to the main workstation experience or inspect our product and studio pages.',
      backHomeCta: 'Return to Home',
    },
    errorBoundary: {
      title: 'Something went wrong',
      message:
        'An unexpected rendering issue occurred. You can retry loading this section.',
      retryLabel: 'Retry',
    },
};

const nlContent: TranslationContent = {
    nav: {
      home: 'Home',
      product: 'Product',
      about: 'Over ons',
      careers: 'Vacatures',
      menuOpen: 'Menu openen',
      menuClose: 'Menu sluiten',
      languageLabel: 'Taal',
      mainNavAriaLabel: 'Hoofdnavigatie',
      mobileNavAriaLabel: 'Mobiele navigatie',
    },
    loader: {
      siteTitle: 'WaveIoT.tech Optische Kalibratie',
      siteSubtitle: 'Initialiseren van dual-axis blikoptiek en werkplek...',
      sceneTitle: '3D Gebruiker & Oogoptiek Laden',
      sceneSubtitle: 'Uitlijnen van railwagen en cornea-richtpunten...',
    },
    scene3d: {
      badge: 'WaveIoT.tech · Dual-Axis Rail & Pupiloptiek',
      hint: 'Dubbelklik in het venster om 3D-rotatie te openen of te sluiten · Scroll om te zoomen',
      hideControls: 'Verberg instellingen',
      showControls: 'Toon instellingen',
      modeLabel: 'Beweging',
      modeCalibration: 'Natuurlijk + Cursor',
      modeSweep: 'Auto L↔R + Cursor',
      modeCursor: 'Cursor-lock',
      modeExploded: 'Opengewerkt',
      pauseLabel: 'Pauze',
      resumeLabel: 'Start',
      voiceOnLabel: 'Stem Aan',
      voiceOffLabel: 'Stem Uit',
      beamsLabel: 'Optiekstralen',
      cameraLabel: 'Camerastandpunt',
      camBehindUser: '01. Achter gebruiker',
      camCameraChase: '02. Achter camera',
      camCameraMacro: '03. Macro camera',
      camOverhead: '04. Bovenaanzicht',
      camOperatorFace: '05. Gezicht & Gesprek',
      camHandsDesk: '06. Handen & Bureau',
      activityLabel: 'Werkplek-activiteit',
      activityAuto: 'Automatisch',
      activityTyping: '10-Vinger Typen',
      activityMouse: 'Muis & Scroll',
      activitySpeaking: 'Spreken',
      hudShow: 'Toon paneel (H)',
      hudHide: 'Verberg paneel',
      statusTyping: 'Typen op toetsenbord',
      statusKbGaze: 'Typen op toetsenbord · Toetsenbordblik',
      statusMouse: 'Muis & Scrollen',
      statusSpeaking: 'Spreken · Lip-sync',
      statusReading: 'Schermen lezen',
      statusListening: 'Luisteren',
      statusSettling: 'Afronden',
      statusIdle: 'Inactief',
      storyLabel: 'Karakter-interactie',
      storyAuto: 'Auto Dialoog',
      storyCurious: 'Vraag Camera',
      storyHappy: 'Blij / Lachen',
      storySad: 'Bezorgd / Verdrietig',
      finishLabel: 'Behuizing',
      finishWave: 'Golfblauw',
      finishOrange: 'Signaal Oranje',
      finishAsh: 'Licht As',
      finishObsidian: 'Obsidiaan',
      finishTeal: 'Noords Groen',
      backdropLabel: 'Achtergrondkleur',
      backdropDawn: 'Ochtendnevel',
      backdropGallery: 'Zuiver Wit',
      backdropLab: 'Donker Lab',
      backdropWarm: 'Zacht Steen',
      reticleLabel: 'Scherm-aanwijzer',
      reticleOptical: 'Optiek-ring',
      reticleCursor: 'Muiscursor',
      reticleDot: 'Laserpunt',
      reticlePulse: 'IR-puls',
      monitorsLabel: 'Live Schermbeelden',
      monitorAllRandom: 'Alles Willekeurig',
      monitorLeft: 'Linker Scherm',
      monitorCenter: 'Middelste Scherm',
      monitorRight: 'Rechter Scherm',
      feedWebsite: 'Wikipedia',
      feedWebShowcase: 'Natuurfoto',
      feedDialogue: 'Vraag & Antwoord',
      feedCode: 'VS Code',
      feedMath: 'Wiskunde',
      feedEyeScan: 'Oogscan',
      feedVideo: 'Video',
      feedDiagram: 'Schema',
      feedRandom: 'Willekeurig',
      resetView: 'Herstel',
      telemetryRail: 'Rail X',
      telemetryAim: 'Gimbal',
      fallbackTitle: '3D Optische Weergave',
      fallbackBody: 'WebGL is uitgeschakeld in deze browseromgeving.',
      operatorFallbackNotice:
        '3D-avatar niet beschikbaar — optisch systeem en schermen blijven actief.',
      touchLockHint: 'Dubbelklik om 3D te draaien',
      touchExitLabel: '3D draaien actief · Dubbelklik om te sluiten',
      mobileTouchLockHint: 'Dubbeltik om 3D te draaien · Veeg om te scrollen',
      mobileExploreExitLabel: '3D actief · Dubbeltik om te sluiten',
      mobileDiscoverTitle: 'Dubbelklik / dubbeltik om 3D te draaien',
      mobileDiscoverSubtitle: 'Dubbelklik opnieuw om het draaien te sluiten',
    },
    home: {
      kicker: 'Offline Edge-AI Blikarchitectuur · Eindhoven, NL',
      heroTitle:
        'Nauwkeurige multi-screen bliktracking met een 100% offline AI-coach.',
      heroBody:
        'Door natuurlijke hoofdbewegingen te volgen over drie-schermen bureaus zonder headsets of cloudverbindingen analyseert WaveIoT.tech leespatronen in code, wiskunde en documenten om diep werk te begeleiden, kritieke training te verifiëren en meetbare teamgroei mogelijk te maken.',
      heroPrimaryCta: 'Bekijk volledige architectuur',
      heroSecondaryCta: 'Over onze studio',
      scrollToSceneAriaLabel: 'Scroll naar 3D-werkplek',
      heroEyeLabel: 'Live 2D Camera & Begroeting',
      heroCamera: {
        ariaLabel:
          'Interactieve 2D WaveIoT.tech-camera die je aankijkt, begroet en je cursor en scrollbeweging volgt',
        badge: 'WAVEIOT CAM · ACTIEF',
        greetings: [
          'Hallo! Welkom bij WaveIoT.tech — hoe gaat het vandaag met je?',
          'Leuk je te ontmoeten! Mijn 2D-lens kijkt mee waar je wijst of scrolt.',
          'Ik hoop dat je een fijne dag hebt! Scroll gerust omlaag om te kijken.',
        ],
        scrollDownLine:
          'Scroll je omlaag? Ik kijk meteen met je mee naar dat gedeelte!',
        scrollUpLine:
          'Weer terug bovenaan! Welkom terug — bevalt alles tot nu toe?',
        hoverFocusLine:
          'Ik kijk recht naar je! Beweeg je muis of scroll en zie hoe ik volg.',
      },
      marqueeAriaLabel: 'Optische hardware-eigenschappen',
      marqueeItems: [
        '2-DOF Lineaire Rail',
        '±540 mm X-as Bereik',
        '850 nm Cornea IR-ring',
        'Saffier Multi-Optiek',
        '1.080 mm Drie-Schermen',
        'Golfblauw CNC Aluminium',
        'Zonder Hoofdbeugel',
        'Eindhoven Optische Studio',
      ],
      pillars: [
        {
          index: '01.',
          title: 'Lineaire Railverplaatsing (DOF 1)',
          description:
            'De camerawagen beweegt uitsluitend links en rechts over de T-slot aluminium rail mee met het horizontale kijkpad.',
        },
        {
          index: '02.',
          title: 'Nauwkeurige Pupil-gimbal (DOF 2)',
          description:
            'Een compacte pan/tilt camerakop richt de saffierlens en IR-ring voortdurend exact op het middelpunt van de pupil.',
        },
        {
          index: '03.',
          title: 'Uitzoomen naar Werkplekschaal',
          description:
            'Zoom uit in de 3D-scène hierboven om de volledige zittende gebruiker, ergonomische stoel, drie schermen en live Golfblauwe blik-heatmap zichtbaar te maken.',
        },
      ],
      opticalField: {
        eyebrow: 'Interactief Cornea-vectorveld',
        title: 'Responsieve infrarood-richting over het volledige bureaubereik.',
        description:
          'Beweeg je cursor over dit optische raster om te ervaren hoe het WaveIoT.tech systeem reflecties op het hoornvlies weegt en de lensfocus dynamisch aanscherpt rondom de actieve blikrichting.',
        hint: 'Beweeg cursor of vinger over het optische raster',
        modesAriaLabel: 'Optische rastermodi',
        modeReticle: 'Richtveld',
        modeIris: 'Iris-matrix',
        modeVectors: 'Straalvectoren',
      },
      walkthroughEyebrow: 'Systeemopbouw',
      walkthroughTitle:
        'Elk subsysteem synchroon in één interactief 3D-ontwerp.',
      walkthroughLead:
        'Verken hieronder elk onderdeel van het WaveIoT.tech railsysteem of richt het 3D-aanzicht direct op het gekozen subsysteem.',
      chapters: [
        {
          index: '01.',
          eyebrow: 'Anatomisch Richtpunt',
          title: 'Realistische Pupil- & Cornea-registratie',
          description:
            'In plaats van abstracte symbolen volgt het systeem de echte ooggeometrie—inclusief pupilreactie, vezelige irisstructuur en infrarode reflecties over het gehele blikveld.',
          motionDetail:
            'Binoculaire convergentie draait beide ogen vloeiend mee met de kijkrichting terwijl de lens op de pupil gefocust blijft.',
          imageSrc: '/assets/media/walkthrough/pupil-optics-lens.webp',
          imageAlt:
            'Macrofoto van een menselijk oog binnen een nauwkeurige blauw geanodiseerde 50mm f/1.4 cameralens met saffier AR-coating.',
          preset: 'behind_user',
          mode: 'calibration',
          inspectLabel: 'Bekijk achter gebruiker in 3D',
        },
        {
          index: '02.',
          eyebrow: 'Twee-assig Mechanisme',
          title: 'Horizontale Railbeweging & Lensuitlijning',
          description:
            'Mechanisch opgebouwd rond twee zuivere bewegingen: zijdelingse verplaatsing over vier stalen geleiderollen op de rail en nauwkeurige gimbal-uitlijning richting pupil.',
          motionDetail:
            'Een flexibele kabelrups voert voeding en optische data geruisloos mee terwijl de Golfblauwe wagen over de rail beweegt.',
          imageSrc: '/assets/media/walkthrough/rail-hardware-flatlay.webp',
          imageAlt:
            'Bovenaanzicht van WaveIoT.tech-hardwareonderdelen waaronder roestvrijstalen lagers, een Golfblauwe geanodiseerde gimbalbehuizing, een optische lens, een aluminium rail en een zwarte kabelrups.',
          preset: 'camera_closeup',
          mode: 'exploded',
          inspectLabel: 'Bekijk Macro Camera in 3D',
        },
        {
          index: '03.',
          eyebrow: 'Onderzoekswerkplek',
          title: 'Zittende Gebruiker & Live Blik-heatmap',
          description:
            'Gemonteerd boven drie schuin geplaatste monitoren op een stevig aluminium portaal meet de tracker zonder bril of hoofdband de volledige scherminteractie.',
          motionDetail:
            'Kies Achter camera om mee te bewegen met de railcamera en de ogen van de gebruiker frontaal te volgen.',
          imageSrc: '/assets/media/walkthrough/triple-monitor-rig.webp',
          imageAlt:
            'Daglichtwerkplek met drie monitoren waarop eye-tracking heatmaps worden getoond onder een compacte camera op een horizontale aluminium rail.',
          preset: 'camera_chase',
          mode: 'calibration',
          inspectLabel: 'Volg weergave Achter camera',
        },
      ],
      tipsEyebrow: 'Bediening & Bewegingstips',
      tipsTitle: 'Zo verken je elke hoek en beweging in de 3D-weergave.',
      tips: [
        {
          index: '01.',
          title: 'Zoom uit om de gebruiker te zien',
          description:
            'Gebruik je scrollwiel, knijpgebaar of klik op “01. Achter gebruiker” in de onderste balk om vanuit het close-up oogbeeld het volledige zittende hoofd, bovenlichaam en drie-schermen bureau te tonen.',
        },
        {
          index: '02.',
          title: 'Dubbelklik om in 3D te roteren',
          description:
            'Dubbelklik (of dubbeltik op mobiel) in de 3D-weergave om vrij te draaien en in te zoomen—dubbelklik of druk opnieuw op Escape om af te sluiten en soepel door de pagina te scrollen.',
        },
        {
          index: '03.',
          title: 'Wissel direct van camerahoek',
          description:
            'Gebruik de compacte onderste balk om snel te schakelen tussen Achter gebruiker, Achter camera, Camera macro, Bovenaanzicht, Gezicht en Handen & bureau.',
        },
      ],
      notifyTitle: 'Volg de WaveIoT.tech release-updates',
      notifyBody:
        'Automatische verzending via dit formulier is uitgeschakeld in deze frontend-only preview. Mail rechtstreeks naar info@waveiot.tech voor documentatie.',
      notifyPlaceholder: 'naam@bedrijf.nl',
      notifySubmit: 'Beschikbaarheid controleren',
      notifyError: 'Vul een geldig e-mailadres in.',
      notifyUnavailable:
        'Rechtstreeks verzenden is niet actief in deze frontend-preview. Stuur een e-mail naar info@waveiot.tech voor release-updates.',
    },
    product: {
      statusMeta:
        'Offline Edge-AI Architectuur · Multi-Screen Cognitieve & Blik-intelligentie',
      title:
        'Offline Edge-AI eye-tracking & persoonlijke cognitieve coach voor multi-monitor werk.',
      lead: 'WaveIoT.tech combineert natuurlijke hoofd- en bliktracking over meerdere schermen met een 100% offline AI-copiloot—die leespatronen in code, wiskunde en technische documenten analyseert voor snellere onboarding en teamgroei.',
      heroImageAlt:
        'Golfblauwe geanodiseerde eye-tracking camerawagen op een aluminium rail boven monitoren.',
      scrollToArchitectureAriaLabel: 'Scroll naar architectuursectie',
      heroSpecs: [
        { label: 'Trackbereik', value: '3-Schermen / 1.080 mm' },
        { label: 'Verwerking', value: '100% Offline Edge-AI' },
        { label: 'Leesanalyse', value: 'Code · Wiskunde · Specs' },
        { label: 'Privacymodus', value: 'Zero-Cloud / AVG' },
      ],
      kinematicsEyebrow: 'Cognitieve & Kinematische Architectuur',
      kinematicsTitle: 'Natuurlijke Hoofdbeweging Ontmoet Leesintelligentie',
      kinematicsBody:
        'In plaats van een stijve houding af te dwingen of schermdata naar de cloud te sturen, volgt onze railgeleide optische unit natuurlijke hoofdrotaties op multi-monitor werkplekken—en legt leesgedrag op regelniveau vast bij code, vergelijkingen en technische documentatie.',
      ergonomicSpanLabel:
        'Multi-Screen Ergonomisch Bereik (-540 mm | 0 mm | +540 mm)',
      dofCards: [
        {
          index: '01.',
          title: 'Natuurlijke Hoofd- & Multi-Screen Tracking',
          axisLabel: 'X-as · ±540 mm Multi-Screen',
          description:
            'Volgt natuurlijke hoofdbewegingen over drie-schermen werkplekken met behoud van regelnauwkeurige bliktracking zonder diep werk te onderbreken of host-software te vereisen.',
          widgetLabel: 'Actieve Schermzone (1:3 LINKS | MIDDEN | RECHTS)',
        },
        {
          index: '02.',
          title: 'Offline Cognitieve Coach & Leesanalyse',
          axisLabel: 'Edge-AI · Code, Wiskunde & Technische Docs',
          description:
            'Detecteert fixaties, regressies en begripsknelpunten in code, formules en handleidingen—en biedt directe offline begeleiding en objectieve aandachtsinzichten.',
          widgetLabel: 'Aandacht & Begrip (REALTIME SCORE)',
        },
      ],
      featureStrip: {
        eyebrow:
          'COGNITIEVE ENGINE · CODE · WISKUNDE · TECHNISCHE DOCUMENTATIE',
        heading: 'Offline Persoonlijke Coach & Leespatroon-intelligentie',
        body: 'Signaleert waar engineers of trainees vastlopen in complexe code, wiskundige formules of kritische specificaties—met directe offline begeleiding zonder bedrijfsdata prijs te geven.',
        tabs: [
          {
            id: 'coach',
            label: 'COACH',
            title: 'Persoonlijke AI-Coach voor Code & Wiskunde',
            summary:
              'Detecteert leeslussen bij complexe formules of code en biedt directe, offline socratische feedback zonder diep werk te verstoren.',
            highlights: [
              '100% offline AI-copiloot',
              'Analyseert leespatronen in code, wiskunde en technische documenten',
            ],
          },
          {
            id: 'onboarding',
            label: 'ONBOARDING',
            title: 'Geverifieerde Onboarding & Kritieke Training',
            summary:
              'Verifieert daadwerkelijk lezen en begrijpen van sleutelkennis en compliancemodules—zodat passieve kliks aantoonbare beheersing worden.',
            highlights: [
              'Bevestigt dat trainees kritieke procedures echt lezen en begrijpen',
              'Versnelt onboarding en meetbare teamgroei',
            ],
          },
          {
            id: 'attention',
            label: 'AANDACHT',
            title: 'Aandacht & Vaardigheidsgroei',
            summary:
              'Brengt fixaties, regressies en leesknelpunten op drie-schermen werkplekken in kaart om frictie om te zetten in gerichte vaardigheidsgroei.',
            highlights: [
              'Objectieve focusmetingen verbinden werknemers en werkgevers',
              'Volgt natuurlijke hoofdbewegingen op meerdere monitoren',
            ],
          },
          {
            id: 'privacy',
            label: 'PRIVACY',
            title: 'Zero-Cloud Privacyarchitectuur',
            summary:
              'Alle blik-, spraak- en schermanalyse draait lokaal in vluchtig geheugen; er verlaat geen surveillancedata de werkplek.',
            highlights: [
              'Zero-Cloud / AVG-privacymodus',
              'Offline begeleiding zonder gevoelige bedrijfsdata te delen',
            ],
          },
        ],
      },
      capabilitiesMatrix: {
        eyebrow: 'Enterprise Werkplek- & Leerintelligentie',
        heading:
          'Geverifieerd Begrip, Snellere Onboarding & Wederzijdse Groei',
        topRightHint:
          'Klik op een capaciteitstegel om de cognitieve en privacymatrix te inspecteren',
        interfaceNote:
          'Interactieve website-matrix met goedgekeurde productbeschrijvingen; in deze browserpreview draait geen live Edge-AI inferentie.',
        items: [
          {
            id: 'verified-onboarding',
            index: '01',
            bannerEyebrow:
              'CAPACITEIT 01 / 04 · Geverifieerde Onboarding & Kritieke Training',
            bigMetric: '100% Doelgericht',
            subtext:
              'Verifieert daadwerkelijk lezen en begrijpen van sleutelkennis en compliancemodules—zodat passieve kliks meetbare beheersing worden.',
            rightPill: 'Offline Edge-AI · Zero Cloud',
            cardTitle: 'Geverifieerde Onboarding: Sleutelkennis Bewijs',
            cardDescription:
              'Bevestigt dat trainees kritieke procedures echt lezen en begrijpen, wat inwerktijd en kostbare fouten vermindert.',
          },
          {
            id: 'personal-ai-coach',
            index: '02',
            bannerEyebrow:
              'CAPACITEIT 02 / 04 · Persoonlijke AI-Coach',
            bigMetric: 'Persoonlijke AI-Coach: Code & Wiskunde Hulp',
            subtext:
              'Detecteert leeslussen bij complexe formules of code en biedt directe, offline socratische feedback.',
            rightPill: '',
            cardTitle: 'Persoonlijke AI-Coach: Code & Wiskunde Hulp',
            cardDescription:
              'Detecteert leeslussen bij complexe formules of code en biedt directe, offline socratische feedback.',
          },
          {
            id: 'alignment-growth',
            index: '03',
            bannerEyebrow:
              'CAPACITEIT 03 / 04 · Afstemming & Groei',
            bigMetric: 'Afstemming & Groei: Aandachtsscore',
            subtext:
              'Objectieve focusmetingen slaan bruggen tussen medewerkers en werkgevers—en zetten frictie om in gerichte vaardigheidsgroei.',
            rightPill: '',
            cardTitle: 'Afstemming & Groei: Aandachtsscore',
            cardDescription:
              'Objectieve focusmetingen slaan bruggen tussen medewerkers en werkgevers—en zetten frictie om in gerichte vaardigheidsgroei.',
          },
          {
            id: 'privacy-by-design',
            index: '04',
            bannerEyebrow:
              'CAPACITEIT 04 / 04 · Privacy-by-Design',
            bigMetric: 'Privacy-by-Design: 100% Offline AI',
            subtext:
              'Alle blik-, spraak- en schermanalyse draait lokaal in vluchtig geheugen; er verlaat geen surveillancedata de werkplek.',
            rightPill: '',
            cardTitle: 'Privacy-by-Design: 100% Offline AI',
            cardDescription:
              'Alle blik-, spraak- en schermanalyse draait lokaal in vluchtig geheugen; er verlaat geen surveillancedata de werkplek.',
          },
        ],
      },
      systemArchitecture: {
        eyebrow: 'Geverifieerde Website-Softwarearchitectuur',
        heading:
          'Zo is deze webapplicatie opgebouwd over zes softwarelagen.',
        lead: 'Dit diagram documenteert de daadwerkelijke frontend-stack in deze repository—duidelijk onderscheiden van de hierboven beschreven Edge-AI hardware- en productvisie.',
        connectsToLayerPrefix: '→ Verbindt met laag ',
        layers: [
          {
            index: '01.',
            name: 'Presentatielaag',
            technology: 'React 19 + TypeScript',
            responsibility:
              'Rendert alle websitepagina’s, herbruikbare UI-componenten, interactieve tabbladen, navigatie en applicatiestatus.',
          },
          {
            index: '02.',
            name: 'Stijllaag',
            technology: 'Tailwind CSS 4',
            responsibility:
              'Verzorgt responsieve rasters, typografie, witruimte, kleuridentiteit en componentstyling.',
          },
          {
            index: '03.',
            name: '3D-Renderlaag',
            technology: 'Three.js',
            responsibility:
              'Rendert de interactieve 3D eye-tracking werkplek, hardwareweergave, camerastandpunten en scène-interacties.',
          },
          {
            index: '04.',
            name: 'Animatielaag',
            technology: 'Motion / motion-react',
            responsibility:
              'Levert pagina-overgangen, UI-animaties en visuele bewegingseffecten.',
          },
          {
            index: '05.',
            name: 'Applicatie- en Lokalisatielaag',
            technology: 'React State + TypeScript + translations.ts',
            responsibility:
              'Beheert paginanavigatie, actieve selectiestaten, taalwisseling en Engelse/Nederlandse teksten.',
          },
          {
            index: '06.',
            name: 'Build- en Leveringslaag',
            technology: 'Vite',
            responsibility:
              'Bundelt de frontend-applicatie en genereert geoptimaliseerde statische productiebestanden.',
          },
        ],
        transparencyHeading: 'Transparantie over de Architectuurscope',
        transparencyLead:
          'Om de huidige websitecode scherp te scheiden van de beoogde hardware- en AI-productarchitectuur bevat deze repository géén:',
        notImplementedItems: [
          'Productie-AI-inferentie-engine',
          'Geverifieerde lokale Edge-AI runtime',
          'Backend-API of geautomatiseerde e-mailverzending',
          'Productiedatabase',
          'Geverifieerde lokale verwerkingspijplijn in vluchtig geheugen',
          'Live blikanalyse-dataservice',
        ],
      },
      backToDemoCta: 'Bekijk Interactieve 3D op Home',
      contactStudioCta: 'Plan een Pilotdemo',
      notifyEyebrow: 'Enterprise Pilots, Onboarding & SDK',
      notifyTitle: 'Rol offline cognitieve coaching en onboarding-pilots uit.',
      notifyBody:
        'Vul je zakelijke e-mailadres in om de technische whitepaper, het privacyarchitectuur-overzicht en de voorwaarden voor B2B-pilots te ontvangen.',
      notifyBadge: 'Offline Privacy & AVG Dossier',
      notifyEmailLabel: 'Zakelijk e-mailadres',
      notifyPlaceholder: 'naam@organisatie.nl',
      notifySubmit: 'Vraag Pilotdossier aan',
      notifyError: 'Vul een geldig zakelijk e-mailadres in.',
      notifyUnavailableTitle: 'Verzendserver niet geconfigureerd',
      notifyUnavailableBody:
        'Deze frontend-applicatie beschikt niet over een backend verzend- of mailservice, waardoor je aanvraag niet is verstuurd. Mail rechtstreeks naar info@waveiot.tech voor het whitepaper, privacy-overzicht en het pilotprogramma.',
    },
    about: {
      meta: 'Onze Studio · Eindhoven, Nederland · Eye-Tracking & Robotica',
      titleLine1: 'Begrijp je aandacht. Verbeter je',
      titleLine2: 'focus.',
      lead: 'WaveIoT.tech B.V. is een deep-tech bedrijf gevestigd op High Tech Campus 5 in Eindhoven, Nederland. Wij combineren eye-tracking met persoonlijke AI-coaching om onderzoekers en ontwikkelaars te helpen hun dagelijkse focus en productiviteit te verbeteren.',
      scrollToProfileAriaLabel: 'Scroll naar bedrijfsprofiel',
      studioImageAlt:
        'Ingenieurs aan het werk in de WaveIoT.tech R&D-studio op High Tech Campus Eindhoven met uitzicht op de campusvijver.',
      hqTitle: 'Ons Kantoor in Eindhoven (HTC 5)',
      hqLead:
        'High Tech Campus 5, 5656 AE Eindhoven, Nederland — de thuisbasis voor onze optische hardware-engineering, mens-robot interactie en offline AI-kalibratie.',
      hqImageAlt:
        'Campusbeeld van WaveIoT.tech op High Tech Campus 5, 5656 AE Eindhoven, Nederland.',
      hqImageCaption:
        'WaveIoT.tech · High Tech Campus 5, 5656 AE Eindhoven, Nederland (51.4112° N, 5.4581° E).',
      teamEyebrow: 'Directie & Optische Engineering',
      teamTitle: 'Vier specialisten achter ons hardware- en optiekonderzoek.',
      teamLead:
        'Selecteer een paneel om het onderzoeksprofiel en vakgebied binnen ons laboratorium in Eindhoven te bekijken.',
      teamLabLabel: 'Eindhoven Lab',
      teamMembers: [
        {
          index: '01.',
          name: 'Hendrik van der Meer',
          role: 'CEO & Optisch Systeemarchitect',
          bio: 'Leidt de ontwikkeling van niet-draagbare infrarood oogoptiek en kalibratie voor brede werkplekken.',
          imageSrc: teamMember1Url,
        },
        {
          index: '02.',
          name: 'Dr. Sofie Verhoeven',
          role: 'Hoofd Computer Vision & Cornea-modellering',
          bio: 'Ontwerpt sub-millimeter Purkinje-glint algoritmen en snelle pupil-homografie pijplijnen.',
          imageSrc: teamMember2Url,
        },
        {
          index: '03.',
          name: 'Pieter de Groot',
          role: 'Hoofd Mechatronica & Railmechaniek',
          bio: 'Ontwierp het fluisterstille 2-DOF aluminium railportaal en de snelle micro-gimbal aansturing.',
          imageSrc: teamMember3Url,
        },
        {
          index: '04.',
          name: 'Anouk Lindeman',
          role: 'Directeur Hardwareproduct & Studio',
          bio: 'Beheert industriële materiaaltoleranties, Europese onderzoeksrelaties en hoogwaardige serieproductie.',
          imageSrc: teamMember4Url,
        },
      ],
      storyTitle: 'Waarom we eye-trackers bouwen',
      storyParagraphs: [
        'Traditionele klinische eye-trackers vereisten vaak dat gebruikers hun hoofd stilhielden. Bij WaveIoT.tech ontwerpen we eye-trackers voor menselijke zintuiglijke feedback door natuurlijke beweging in alledaagse werkomgevingen.',
        'Onze persoonlijke AI-coach analyseert blikpatronen om mogelijke concentratieverslappingen te herkennen. Gepersonaliseerde feedback helpt onderzoekers en ontwikkelaars afleidingen te herkennen, te begrijpen wanneer zij het beste werken en productievere dagelijkse gewoonten op te bouwen.',
      ],
      solutionsTitle: 'Onze Oplossingen',
      solutions: [
        {
          id: 'personal-ai-coach',
          title: '01. Persoonlijke AI-Coach',
          description:
            'Herken wanneer je focus afdwaalt en verbeter je dagelijkse productiviteit met private, offline AI-coaching.',
        },
        {
          id: 'ai-co-scientist',
          title: '02. AI Co-Scientist',
          description:
            'Overwin onderzoeksknelpunten met relevante wetenschappelijke inzichten afgestemd op je actuele taak.',
        },
        {
          id: 'humanoid-robotics',
          title: '03. Humanoïde Robotica',
          description:
            'Maak mens–robot interactie intuïtiever via natuurlijke oogbewegingen en gecoördineerde hoofdbeweging.',
        },
      ],
      facts: [
        { label: 'Locatie', value: 'Eindhoven, HTC 5' },
        { label: 'Specialisatie', value: 'Rail Eye-Tracking' },
        { label: 'KVK-nummer', value: '82284148' },
      ],
      contactTitle: 'Neem contact op',
      contactBody:
        'Voor enterprise pilotdemo’s, onderzoeksprojecten of een kennismaking op High Tech Campus 5 kun je rechtstreeks contact opnemen.',
      nameLabel: 'Naam',
      namePlaceholder: 'Je volledige naam',
      emailLabel: 'E-mailadres',
      emailPlaceholder: 'jij@bedrijf.nl',
      messageLabel: 'Bericht',
      messagePlaceholder:
        'Vertel kort iets over jouw pilot of eye-tracking toepassing...',
      submitLabel: 'Verstuur bericht',
      validationError:
        'Vul je naam, een geldig e-mailadres en een kort bericht in.',
      unavailableMessage:
        'Automatische formulierverzending is niet aangesloten in deze frontend-preview. Mail rechtstreeks naar info@waveiot.tech of bel +31647200179.',
      addressLabel: 'Bezoek- & Postadres',
      addressLines: [
        'WaveIoT.tech B.V.',
        'High Tech Campus 5',
        '5656 AE Eindhoven',
        'Nederland',
      ],
      directEmailLabel: 'E-mailadres',
      phoneLabel: 'Telefoon',
      registrationLabel: 'BTW & KVK',
      mapTitle: 'Locatie · Google Maps',
      mapCta: 'Open in Google Maps',
      mapTabLabel: 'Studiokaart',
      hqTabLabel: 'Kantoorimpressie',
      copyAddressLabel: 'High Tech Campus 5, Eindhoven',
      copiedAddressLabel: 'GPS-locatie gekopieerd',
    },
    footer: {
      tagline:
        'Nauwkeurige rail-gemonteerde eye-tracking hardware in Golfblauw en Licht As.',
      studioIdentity:
        'Onze Studio · Eindhoven, Nederland · Eye-Tracking & Robotica',
      rights: 'WaveIoT.tech B.V. Alle rechten voorbehouden.',
      linkedinAriaLabel:
        'Bezoek WaveIoT.tech op LinkedIn (opent in een nieuw tabblad)',
    },
    forms: {
      submittingLabel: 'Verzenden...',
      sentTitle: 'Aanvraag verzonden',
      sentNewsletterBody:
        'Bedankt — je aanvraag voor release-updates is afgeleverd bij het WaveIoT.tech-team.',
      sentProductBody:
        'Bedankt — je aanvraag voor het Enterprise Pilot- & Privacydossier is afgeleverd.',
      sentContactBody:
        'Bedankt — je bericht is afgeleverd bij onze studio in Eindhoven.',
      duplicateError:
        'Dit e-mailadres heeft deze aanvraag recent al ingediend.',
      rateLimitError:
        'Te veel pogingen in korte tijd. Wacht enkele minuten en probeer opnieuw.',
      networkError:
        'De verzendservice is momenteel niet bereikbaar. Probeer het later opnieuw of mail info@waveiot.tech.',
    },
    notFound: {
      eyebrow: 'HTTP 404 · Pagina niet gevonden',
      title: 'De opgevraagde WaveIoT.tech-pagina is niet gevonden.',
      body: 'De geopende URL of sectiekoppeling verwijst niet naar een actieve pagina op WaveIoT.tech. Keer terug naar de hoofdpagina of bekijk onze product- en studiopagina’s.',
      backHomeCta: 'Terug naar Home',
    },
    errorBoundary: {
      title: 'Er is iets misgegaan',
      message:
        'Er is een onverwachte weergavefout opgetreden. Je kunt proberen deze sectie opnieuw te laden.',
      retryLabel: 'Opnieuw proberen',
    },
};

export const translations: Record<Language, TranslationContent> = {
  en: enContent,
  nl: nlContent,
};
