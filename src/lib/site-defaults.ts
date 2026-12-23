import type { SiteContent } from "./site-types";

export const IMAGE_LIBRARY = [
  { src: "/images/hero-community.jpg", label: "Community gathering" },
  { src: "/images/foundation-intro.jpg", label: "Community workers" },
  { src: "/images/community-development.jpg", label: "Community development" },
  { src: "/images/education-awareness.jpg", label: "Education awareness" },
  { src: "/images/women-empowerment.jpg", label: "Women empowerment" },
  { src: "/images/youth-development.jpg", label: "Youth development" },
  { src: "/images/rural-development.jpg", label: "Rural development" },
  { src: "/images/health-hygiene.jpg", label: "Health and hygiene" },
  { src: "/images/environmental-awareness.jpg", label: "Environmental awareness" },
  { src: "/images/community-volunteering.jpg", label: "Community volunteering" },
  { src: "/images/social-awareness.jpg", label: "Social awareness" },
  { src: "/images/community-engagement.jpg", label: "Community engagement" },
] as const;

export const FALLBACK_IMAGE = "/images/fallback.svg";

export const GALLERY_CATEGORIES = [
  "Community Development",
  "Education",
  "Awareness Campaigns",
  "Women Empowerment",
  "Youth Activities",
  "Social Welfare",
] as const;

export const ENQUIRY_STATUSES = ["New", "In Progress", "Resolved"] as const;

/** Statutory details from the brief. Fixed in code so they cannot be edited by accident. */
export const LEGAL_DETAILS = [
  { label: "Company Name", value: "Global Social Development Foundation" },
  { label: "CIN", value: "U88900PN2026NPL259304" },
  { label: "Incorporation Date", value: "18 August 2026" },
  { label: "Company Type", value: "Section 8 Company (Limited by Guarantee)" },
  { label: "Registered With", value: "Registrar of Companies, Pune, Maharashtra" },
  { label: "NIC Code", value: "88900" },
  { label: "Primary Activity", value: "Social work activities without accommodation" },
] as const;

export const COPYRIGHT_LINE = "© 2026 Global Social Development Foundation. All Rights Reserved.";
export const CREDIT_LINE = "Designed and development by SOSynch Ai Tech";

export const DEFAULT_CONTENT: SiteContent = {
  home: {
    heroHeading: "Building Stronger Communities, Creating a Better Tomorrow.",
    heroDescription:
      "Global Social Development Foundation is committed to supporting communities and promoting positive social development through meaningful social work initiatives.",
    heroImage: "/images/hero-community.jpg",
    heroPrimaryLabel: "Discover Our Mission",
    heroPrimaryLink: "/about",
    heroSecondaryLabel: "Get Involved",
    heroSecondaryLink: "/contact",
    introHeading: "Empowering Communities Through Social Development",
    introBody:
      "Global Social Development Foundation is a registered Section 8 non-governmental organisation focused on social work activities. Incorporated in Pune District, Maharashtra, the Foundation has been formed to encourage community-led development, awareness and participation.\n\nAs a newly established not-for-profit company, we are building our programmes step by step, with transparency and accountability at the centre of everything we plan to do.",
    introImage: "/images/foundation-intro.jpg",
    mission:
      "To encourage meaningful social development and contribute towards stronger, more inclusive communities.",
    vision:
      "To work towards a society where communities have opportunities to grow, develop and achieve a better quality of life.",
    focusHeading: "Our Areas of Focus",
    focusIntro:
      "The social development themes the Foundation proposes to work on. These are planned focus areas, shown here as illustrative content.",
    showImpact: true,
    showGallery: true,
    showTestimonials: true,
    ctaHeading: "Together, We Can Make a Difference.",
    ctaBody:
      "Whether you are an individual, a community group or an organisation, we would be glad to hear from you. Connect with the Foundation to explore how we can work together for positive social development.",
    ctaPrimaryLabel: "Contact Our Foundation",
    ctaPrimaryLink: "/contact",
    ctaSecondaryLabel: "Explore Opportunities",
    ctaSecondaryLink: "/initiatives",
  },
  about: {
    overview:
      "Global Social Development Foundation is a non-governmental organisation incorporated as a Section 8 company, limited by guarantee, under the Registrar of Companies, Pune. It exists for social purposes and not for profit.",
    whoWeAre:
      "We are a foundation rooted in rural Pune District, Maharashtra. Our registered office is in Palasdeo, Taluka Indapur, and our work is intended to stay close to the communities around us. The Foundation was incorporated on 18 August 2026 and is at the start of its journey.",
    purpose:
      "Our purpose is to carry out social work activities that help communities identify their own needs and take part in their own development. We aim to support awareness, learning and participation, and to operate with openness about what we do and how we do it.",
    approachIntro:
      "We believe lasting development begins with listening. Our proposed approach follows four simple steps.",
    image: "/images/community-engagement.jpg",
  },
  impact: {
    intro:
      "As a newly incorporated foundation, our story of impact is only beginning. This page sets out how we intend to work and what we hope to achieve together with communities.",
    statsNote:
      "Sample figures for demonstration only. They are placeholders for future reporting and are not verified achievements.",
    testimonialsNote:
      "Sample testimonials for layout demonstration only. They are not statements from real people.",
  },
  contact: {
    address:
      "H. No. 43, Palasdeo, Post Loni Deokar, Taluka Indapur, Pune District, Maharashtra – 413132, India.",
    phone: "",
    email: "",
    whatsapp: "",
    instagram: "",
    facebook: "",
    linkedin: "",
    formHeading: "Send Us a Message",
    formIntro:
      "Have a question, an idea or an interest in working with us? Fill in the form and the Foundation will get back to you.",
    mapQuery: "Palasdeo, Taluka Indapur, Pune District, Maharashtra 413132, India",
  },
  settings: {
    siteName: "Global Social Development Foundation",
    tagline: "Section 8 Non-Governmental Organisation",
    footerDescription:
      "A registered Section 8 company working in the social development and social work sector, based in Pune District, Maharashtra.",
    showFloatingButtons: true,
    showDemoLabels: true,
  },
  profile: {
    name: "Demo Administrator",
    role: "Website Administrator",
    email: "admin@globalsocialfoundation.com",
  },
  seo: {
    home: {
      title: "Global Social Development Foundation | Building Stronger Communities",
      description:
        "Global Social Development Foundation is a Section 8 non-governmental organisation in Pune District, Maharashtra, working in social development and social work.",
    },
    about: {
      title: "About Us | Global Social Development Foundation",
      description:
        "Who we are, our purpose, values, legal registration details and board of directors.",
    },
    initiatives: {
      title: "Our Initiatives | Global Social Development Foundation",
      description:
        "Proposed social development initiatives in education, women and child development, youth, rural development, environment, health and welfare.",
    },
    impact: {
      title: "Our Impact | Global Social Development Foundation",
      description:
        "Our commitment, our community development approach and our future development goals.",
    },
    gallery: {
      title: "Gallery | Global Social Development Foundation",
      description:
        "Images illustrating community development, education, awareness, women empowerment, youth activities and social welfare themes.",
    },
    contact: {
      title: "Contact Us | Global Social Development Foundation",
      description:
        "Registered office address and contact form for Global Social Development Foundation, Palasdeo, Taluka Indapur, Pune District, Maharashtra.",
    },
  },
  focusAreas: [
    { id: "fa1", title: "Community Development", description: "Supporting communities to plan and improve shared spaces and resources together.", image: "/images/community-development.jpg", icon: "users", visible: true },
    { id: "fa2", title: "Education & Awareness", description: "Encouraging learning and awareness for children, young people and adults.", image: "/images/education-awareness.jpg", icon: "book", visible: true },
    { id: "fa3", title: "Women Empowerment", description: "Promoting confidence, participation and opportunity for women.", image: "/images/women-empowerment.jpg", icon: "heart", visible: true },
    { id: "fa4", title: "Youth Development", description: "Helping young people build skills, direction and a sense of responsibility.", image: "/images/youth-development.jpg", icon: "graduation", visible: true },
    { id: "fa5", title: "Social Welfare", description: "Caring for the well-being of people who need support within the community.", image: "/images/community-engagement.jpg", icon: "shield", visible: true },
    { id: "fa6", title: "Community Health Awareness", description: "Sharing simple, practical knowledge about health and hygiene.", image: "/images/health-hygiene.jpg", icon: "activity", visible: true },
    { id: "fa7", title: "Environmental Awareness", description: "Encouraging care for land, water and trees in everyday life.", image: "/images/environmental-awareness.jpg", icon: "leaf", visible: true },
    { id: "fa8", title: "Rural Development", description: "Working towards stronger livelihoods and facilities in rural areas.", image: "/images/rural-development.jpg", icon: "sprout", visible: true },
  ],
  approachSteps: [
    { id: "as1", title: "Understand Community Needs", description: "Listen to residents and local groups to understand what matters most to them.", visible: true },
    { id: "as2", title: "Plan Social Initiatives", description: "Shape practical, realistic initiatives around the needs that have been identified.", visible: true },
    { id: "as3", title: "Encourage Community Participation", description: "Invite people to take part, contribute ideas and share responsibility.", visible: true },
    { id: "as4", title: "Work Towards Positive Development", description: "Carry initiatives forward, review what is working and keep improving.", visible: true },
  ],
  values: [
    { id: "v1", title: "Transparency", description: "Being open and clear about our work, our decisions and our use of resources.", icon: "eye", visible: true },
    { id: "v2", title: "Compassion", description: "Treating every person and community with dignity, care and respect.", icon: "heart", visible: true },
    { id: "v3", title: "Inclusion", description: "Making room for every voice, regardless of background or circumstance.", icon: "users", visible: true },
    { id: "v4", title: "Accountability", description: "Taking responsibility for what we commit to and how we carry it out.", icon: "shield", visible: true },
    { id: "v5", title: "Participation", description: "Working with communities, not for them, at every stage.", icon: "megaphone", visible: true },
    { id: "v6", title: "Sustainability", description: "Favouring long-term, locally owned change over short-term fixes.", icon: "leaf", visible: true },
  ],
  initiatives: [
    { id: "in1", title: "Education and Learning Awareness", description: "Proposed activities that encourage learning, reading and the value of education.", details: "This proposed initiative category covers awareness sessions on the importance of schooling, support for learning habits and guidance for parents and children. Details will be published once programmes are planned.", image: "/images/education-awareness.jpg", icon: "book", visible: true },
    { id: "in2", title: "Women and Child Development", description: "Proposed efforts focused on the well-being, confidence and participation of women and children.", details: "This proposed initiative category covers awareness on rights and well-being, encouragement of self-help groups and child-focused activities. Details will be published once programmes are planned.", image: "/images/women-empowerment.jpg", icon: "heart", visible: true },
    { id: "in3", title: "Youth Empowerment", description: "Proposed guidance and skill-building opportunities for young people.", details: "This proposed initiative category covers career awareness, basic skills workshops and opportunities for youth to volunteer in their own communities. Details will be published once programmes are planned.", image: "/images/youth-development.jpg", icon: "graduation", visible: true },
    { id: "in4", title: "Rural Community Development", description: "Proposed community-led work to strengthen village life and shared facilities.", details: "This proposed initiative category covers community meetings, collective planning and support for locally identified priorities in rural areas. Details will be published once programmes are planned.", image: "/images/rural-development.jpg", icon: "sprout", visible: true },
    { id: "in5", title: "Environmental Awareness", description: "Proposed activities that promote care for trees, water and clean surroundings.", details: "This proposed initiative category covers tree plantation, water conservation awareness and cleanliness drives. Details will be published once programmes are planned.", image: "/images/environmental-awareness.jpg", icon: "leaf", visible: true },
    { id: "in6", title: "Community Welfare", description: "Proposed support that brings neighbours together to look after one another.", details: "This proposed initiative category covers volunteering, community gatherings and support for people in need. Details will be published once programmes are planned.", image: "/images/community-volunteering.jpg", icon: "shield", visible: true },
    { id: "in7", title: "Health and Hygiene Awareness", description: "Proposed sessions sharing simple, practical health and hygiene practices.", details: "This proposed initiative category covers handwashing, sanitation and general health awareness sessions. It does not include medical treatment. Details will be published once programmes are planned.", image: "/images/health-hygiene.jpg", icon: "activity", visible: true },
    { id: "in8", title: "Social Awareness Campaigns", description: "Proposed campaigns that start conversations on important social issues.", details: "This proposed initiative category covers street plays, talks and community campaigns on social themes. Details will be published once programmes are planned.", image: "/images/social-awareness.jpg", icon: "megaphone", visible: true },
  ],
  stats: [
    { id: "st1", label: "Communities We Aim to Reach", value: 25, suffix: "+", visible: true, verified: false },
    { id: "st2", label: "Volunteers We Hope to Engage", value: 150, suffix: "+", visible: true, verified: false },
    { id: "st3", label: "Awareness Sessions Planned", value: 40, suffix: "+", visible: true, verified: false },
    { id: "st4", label: "Proposed Focus Areas", value: 8, suffix: "", visible: true, verified: false },
  ],
  progress: [
    { id: "pr1", label: "Community needs assessment", percent: 60, visible: true, verified: false },
    { id: "pr2", label: "Initiative planning", percent: 45, visible: true, verified: false },
    { id: "pr3", label: "Volunteer network building", percent: 30, visible: true, verified: false },
    { id: "pr4", label: "Awareness material preparation", percent: 50, visible: true, verified: false },
  ],
  impactSections: [
    { id: "im1", title: "Our Commitment", body: "We are committed to honest, community-centred social work. We will report on our activities openly and only share results that we can stand behind.", image: "/images/foundation-intro.jpg", visible: true },
    { id: "im2", title: "Community Development Approach", body: "Development works best when it is led by the people it is meant for. We intend to begin with conversations, identify shared priorities and support communities in acting on them.", image: "/images/community-development.jpg", visible: true },
    { id: "im3", title: "Social Awareness", body: "Awareness is often the first step to change. We plan to use simple, accessible formats such as talks, group meetings and street plays to open up conversations.", image: "/images/social-awareness.jpg", visible: true },
    { id: "im4", title: "Education and Empowerment", body: "Learning opens doors for children, young people and women alike. We aim to encourage education and build the confidence people need to make their own choices.", image: "/images/education-awareness.jpg", visible: true },
    { id: "im5", title: "Community Participation", body: "We hope to bring volunteers, local groups and residents together, so that every initiative is shared work rather than a one-way service.", image: "/images/community-volunteering.jpg", visible: true },
    { id: "im6", title: "Future Development Goals", body: "In the coming years we aim to establish our first programmes, build a volunteer network, form local partnerships and publish regular, transparent updates on our work.", image: "/images/rural-development.jpg", visible: true },
  ],
  gallery: [
    { id: "g1", title: "Village community gathering", category: "Community Development", image: "/images/hero-community.jpg", featured: true, visible: true },
    { id: "g2", title: "Working together on shared spaces", category: "Community Development", image: "/images/community-development.jpg", featured: true, visible: true },
    { id: "g3", title: "Rural landscape and livelihoods", category: "Community Development", image: "/images/rural-development.jpg", featured: false, visible: true },
    { id: "g4", title: "Open-air learning session", category: "Education", image: "/images/education-awareness.jpg", featured: true, visible: true },
    { id: "g5", title: "Street play for social awareness", category: "Awareness Campaigns", image: "/images/social-awareness.jpg", featured: false, visible: true },
    { id: "g6", title: "Handwashing and hygiene awareness", category: "Awareness Campaigns", image: "/images/health-hygiene.jpg", featured: false, visible: true },
    { id: "g7", title: "Tree plantation drive", category: "Awareness Campaigns", image: "/images/environmental-awareness.jpg", featured: true, visible: true },
    { id: "g8", title: "Women's self-help group meeting", category: "Women Empowerment", image: "/images/women-empowerment.jpg", featured: true, visible: true },
    { id: "g9", title: "Youth skills workshop", category: "Youth Activities", image: "/images/youth-development.jpg", featured: false, visible: true },
    { id: "g10", title: "Volunteers cleaning a village street", category: "Social Welfare", image: "/images/community-volunteering.jpg", featured: true, visible: true },
    { id: "g11", title: "Community meal and gathering", category: "Social Welfare", image: "/images/community-engagement.jpg", featured: false, visible: true },
    { id: "g12", title: "Community workers in conversation", category: "Social Welfare", image: "/images/foundation-intro.jpg", featured: false, visible: true },
  ],
  directors: [
    { id: "d1", name: "Nitin Dasharath Bansude", role: "Director", bio: "Director of Global Social Development Foundation. Profile details to be added.", image: "", visible: true },
    { id: "d2", name: "Vandana Nitin Bansude", role: "Director", bio: "Director of Global Social Development Foundation. Profile details to be added.", image: "", visible: true },
  ],
  testimonials: [
    { id: "t1", name: "Sample Community Member", role: "Demo testimonial", quote: "This is a sample testimonial showing how feedback from community members could be presented here in the future.", visible: true, isDemo: true },
    { id: "t2", name: "Sample Volunteer", role: "Demo testimonial", quote: "This is a sample testimonial showing how a volunteer's experience with the Foundation could be shared.", visible: true, isDemo: true },
    { id: "t3", name: "Sample Partner Organisation", role: "Demo testimonial", quote: "This is a sample testimonial showing how a partner organisation's words could appear once partnerships exist.", visible: true, isDemo: true },
  ],
  enquiries: [
    { id: "e1", name: "Sample Enquirer One", email: "sample.one@example.com", phone: "0000000000", subject: "Sample: Volunteering enquiry", message: "This is a sample enquiry included to demonstrate the enquiry management screen.", date: "2026-12-20T10:15:00.000Z", read: false, status: "New" },
    { id: "e2", name: "Sample Enquirer Two", email: "sample.two@example.com", phone: "0000000000", subject: "Sample: Partnership question", message: "This is a sample enquiry included to demonstrate statuses and read/unread handling.", date: "2026-12-18T14:40:00.000Z", read: true, status: "In Progress" },
    { id: "e3", name: "Sample Enquirer Three", email: "sample.three@example.com", phone: "0000000000", subject: "Sample: General information", message: "This is a sample enquiry included to demonstrate a resolved conversation.", date: "2026-12-15T09:05:00.000Z", read: true, status: "Resolved" },
  ],
  galleryCategories: [...GALLERY_CATEGORIES],
  activities: [
    { id: "act-1", action: "Initialised", section: "System", detail: "Loaded default Foundation content and sample records.", timestamp: "2026-12-20T09:00:00.000Z" },
    { id: "act-2", action: "Published", section: "Initiatives", detail: "8 proposed initiative categories prepared for review.", timestamp: "2026-12-20T09:30:00.000Z" },
    { id: "act-3", action: "Received", section: "Enquiries", detail: "Sample volunteering enquiry added to inbox.", timestamp: "2026-12-20T10:15:00.000Z" },
  ],
};
