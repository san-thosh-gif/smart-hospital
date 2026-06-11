import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Activity,
  Stethoscope,
  Ambulance,
  Hospital,
  Calendar,
  FileText,
  Phone,
  Clock,
  Shield,
  Users,
  Heart,
  Pill,
} from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import DateTimeDisplay from "@/components/ui/DateTimeDisplay";
import { Input } from "@/components/ui/input";
import { API_BASE_URL, logFormSubmission } from "@/lib/api";

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
  { code: "ml", label: "Malayalam" },
  { code: "kn", label: "Kannada" },
  { code: "mr", label: "Marathi" },
];

const baseEnTranslations = {
  searchPlaceholder: "Search services, doctors, info...",
  searchButton: "Search",
  searchingButton: "Searching...",
  portalMatches: "In-Portal matches",
  noPortalResults: "No portal results found. Try another keyword.",
  searchingSources: "Searching trusted sources...",
  webInsights: "Web insights (SerpAPI)",
  heroTitlePrefix: "Your Health,",
  heroTitleHighlight: "Our Priority",
  heroSubtitle: "Experience world-class healthcare with cutting-edge technology and compassionate care.",
  bookAppointment: "Book Appointment",
  emergencyServices: "Emergency Services",
  servicesHeading: "Our Services",
  servicesSubheading: "Comprehensive healthcare solutions powered by advanced technology",
  learnMore: "Learn More",
  diseasesHeading: "Diseases We Treat",
  diseasesSubheading: "Expert care for a wide range of medical conditions",
  diseaseKnowMore: "Click to Know About the Disease",
  featuresAlwaysAvailableTitle: "24/7 Available",
  featuresAlwaysAvailableDesc: "Round-the-clock emergency and critical care services",
  featuresSecureTitle: "Secure & Private",
  featuresSecureDesc: "Your medical data protected with enterprise-grade security",
  featuresTechTitle: "Advanced Technology",
  featuresTechDesc: "AI-powered diagnostics and digital health management",
  ctaTitle: "Ready to Experience Better Healthcare?",
  ctaSubtext: "Join thousands of satisfied patients who trust us with their health",
  getStarted: "Get Started",
  reviewsHeading: "Patient Reviews",
  schemesHeading: "Medical Schemes",
  callbackHeading: "Could not find what you are looking for?",
  nameLabel: "Name",
  mobileLabel: "Mobile Number",
  otpLabel: "Enter OTP",
  namePlaceholder: "Your Name",
  mobilePlaceholder: "Mobile Number",
  otpPlaceholder: "OTP",
  submitCallback: "Request a Callback",
  submitting: "Submitting...",
  knowMoreAction: "Know more",
  openAction: "Open",
  callbackSuccess: "Thank you! Our support team will contact you shortly.",
  callbackError: "Unable to store your request right now. Please try again.",
  dialogDiseaseDetail: "Disease Detail",
  fetchingClinicalSummary: "Fetching the latest clinical summary...",
  viewPrimarySource: "View primary source",
  peopleAlsoAsk: "People also ask",
  poweredBySerpApi: "Powered by SerpAPI",
  showingInternalOverview: "Showing internal overview",
  quickLinks: "Quick Links",
  departments: "Departments",
  contact: "Contact",
  emergencyShort: "Emergency",
  rightsReserved: "All rights reserved.",
} as const;

const homeTranslations = {
  en: baseEnTranslations,
  hi: {
    ...baseEnTranslations,
    searchPlaceholder: "सेवाएं, डॉक्टर, जानकारी खोजें...",
    searchButton: "खोजें",
    searchingButton: "खोज रहे हैं...",
    portalMatches: "पोर्टल परिणाम",
    noPortalResults: "कोई परिणाम नहीं मिला। दूसरा शब्द आज़माएं।",
    searchingSources: "विश्वसनीय स्रोतों में खोज जारी है...",
    webInsights: "वेब जानकारी (SerpAPI)",
    heroTitlePrefix: "आपका स्वास्थ्य,",
    heroTitleHighlight: "हमारी प्राथमिकता",
    heroSubtitle: "आधुनिक तकनीक और संवेदनशील देखभाल के साथ विश्व-स्तरीय स्वास्थ्य सेवाएं।",
    bookAppointment: "अपॉइंटमेंट बुक करें",
    emergencyServices: "आपातकालीन सेवाएं",
    servicesHeading: "हमारी सेवाएं",
    servicesSubheading: "उन्नत तकनीक से संचालित समग्र स्वास्थ्य समाधान",
    learnMore: "और जानें",
    diseasesHeading: "जिन बीमारियों का हम इलाज करते हैं",
    diseasesSubheading: "विभिन्न मेडिकल स्थितियों के लिए विशेषज्ञ देखभाल",
    diseaseKnowMore: "बीमारी के बारे में जानने के लिए क्लिक करें",
    featuresAlwaysAvailableTitle: "24/7 उपलब्ध",
    featuresAlwaysAvailableDesc: "आपातकाल और गंभीर देखभाल सेवाएं हर समय",
    featuresSecureTitle: "सुरक्षित और निजी",
    featuresSecureDesc: "आपका मेडिकल डेटा उच्च स्तरीय सुरक्षा से सुरक्षित",
    featuresTechTitle: "उन्नत तकनीक",
    featuresTechDesc: "AI आधारित जांच और डिजिटल स्वास्थ्य प्रबंधन",
    ctaTitle: "बेहतर स्वास्थ्य सेवा के लिए तैयार हैं?",
    ctaSubtext: "हजारों संतुष्ट मरीजों की तरह हम पर भरोसा करें",
    getStarted: "शुरू करें",
    reviewsHeading: "मरीजों की समीक्षाएं",
    schemesHeading: "मेडिकल योजनाएं",
    callbackHeading: "जो चाहिए वह नहीं मिला?",
    nameLabel: "नाम",
    mobileLabel: "मोबाइल नंबर",
    otpLabel: "OTP दर्ज करें",
    namePlaceholder: "आपका नाम",
    mobilePlaceholder: "मोबाइल नंबर",
    otpPlaceholder: "OTP",
    submitCallback: "कॉलबैक का अनुरोध करें",
    submitting: "सबमिट हो रहा है...",
    knowMoreAction: "विवरण देखें",
    openAction: "खोलें",
    callbackSuccess: "धन्यवाद! हमारी टीम जल्द आपसे संपर्क करेगी।",
    callbackError: "अभी अनुरोध सहेजा नहीं जा सका। कृपया पुनः प्रयास करें।",
    dialogDiseaseDetail: "रोग विवरण",
    fetchingClinicalSummary: "नवीनतम चिकित्सीय सारांश लाया जा रहा है...",
    viewPrimarySource: "प्राथमिक स्रोत देखें",
    peopleAlsoAsk: "लोग यह भी पूछते हैं",
    poweredBySerpApi: "SerpAPI द्वारा संचालित",
    showingInternalOverview: "आंतरिक सारांश दिखाया जा रहा है",
    quickLinks: "त्वरित लिंक",
    departments: "विभाग",
    contact: "संपर्क",
    emergencyShort: "आपातकाल",
    rightsReserved: "सभी अधिकार सुरक्षित।",
  },
  ta: {
    ...baseEnTranslations,
    searchPlaceholder: "சேவைகள், மருத்துவர்கள், தகவல் தேடவும்...",
    searchButton: "தேடு",
    searchingButton: "தேடப்படுகிறது...",
    portalMatches: "தளப் பொருத்தங்கள்",
    noPortalResults: "முடிவுகள் இல்லை. வேறு சொல்லை முயற்சிக்கவும்.",
    heroTitlePrefix: "உங்கள் ஆரோக்கியம்,",
    heroTitleHighlight: "எங்கள் முன்னுரிமை",
    bookAppointment: "நேரம் பதிவு செய்க",
    emergencyServices: "அவசர சேவைகள்",
    servicesHeading: "எங்கள் சேவைகள்",
    diseasesHeading: "நாங்கள் சிகிச்சையளிக்கும் நோய்கள்",
    diseaseKnowMore: "நோயை பற்றி மேலும் அறிய கிளிக் செய்யவும்",
    quickLinks: "விரைவு இணைப்புகள்",
    departments: "துறைகள்",
    contact: "தொடர்பு",
  },
  te: {
    ...baseEnTranslations,
    searchPlaceholder: "సేవలు, వైద్యులు, సమాచారం శోధించండి...",
    searchButton: "శోధించు",
    searchingButton: "శోధిస్తోంది...",
    portalMatches: "పోర్టల్ ఫలితాలు",
    noPortalResults: "ఫలితాలు లేవు. మరో పదం ప్రయత్నించండి.",
    heroTitlePrefix: "మీ ఆరోగ్యం,",
    heroTitleHighlight: "మా ప్రాధాన్యత",
    bookAppointment: "అపాయింట్‌మెంట్ బుక్ చేయండి",
    emergencyServices: "అత్యవసర సేవలు",
    servicesHeading: "మా సేవలు",
    diseasesHeading: "మేము చికిత్స చేసే వ్యాధులు",
    diseaseKnowMore: "వ్యాధి గురించి తెలుసుకోవడానికి క్లిక్ చేయండి",
    quickLinks: "త్వరిత లింకులు",
    departments: "శాఖలు",
    contact: "సంప్రదింపు",
  },
  ml: {
    ...baseEnTranslations,
    searchPlaceholder: "സേവനങ്ങൾ, ഡോക്ടർമാർ, വിവരങ്ങൾ തിരയുക...",
    searchButton: "തിരയുക",
    searchingButton: "തിരയുന്നു...",
    portalMatches: "പോർട്ടൽ ഫലങ്ങൾ",
    noPortalResults: "ഫലങ്ങളൊന്നുമില്ല. മറ്റൊരു പദം ശ്രമിക്കുക.",
    heroTitlePrefix: "നിങ്ങളുടെ ആരോഗ്യം,",
    heroTitleHighlight: "ഞങ്ങളുടെ മുൻഗണന",
    bookAppointment: "അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക",
    emergencyServices: "അത്യാഹിത സേവനങ്ങൾ",
    servicesHeading: "ഞങ്ങളുടെ സേവനങ്ങൾ",
    diseasesHeading: "ഞങ്ങൾ ചികിത്സിക്കുന്ന രോഗങ്ങൾ",
    diseaseKnowMore: "രോഗത്തെക്കുറിച്ച് അറിയാൻ ക്ലിക്ക് ചെയ്യുക",
    quickLinks: "വേഗത്തിലുള്ള ലിങ്കുകൾ",
    departments: "വിഭാഗങ്ങൾ",
    contact: "ബന്ധപ്പെടുക",
  },
  kn: {
    ...baseEnTranslations,
    searchPlaceholder: "ಸೇವೆಗಳು, ವೈದ್ಯರು, ಮಾಹಿತಿ ಹುಡುಕಿ...",
    searchButton: "ಹುಡುಕಿ",
    searchingButton: "ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    portalMatches: "ಪೋರ್ಟಲ್ ಫಲಿತಾಂಶಗಳು",
    noPortalResults: "ಫಲಿತಾಂಶಗಳು ಇಲ್ಲ. ಇನ್ನೊಂದು ಪದ ಪ್ರಯತ್ನಿಸಿ.",
    heroTitlePrefix: "ನಿಮ್ಮ ಆರೋಗ್ಯ,",
    heroTitleHighlight: "ನಮ್ಮ ಆದ್ಯತೆ",
    bookAppointment: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ",
    emergencyServices: "ತುರ್ತು ಸೇವೆಗಳು",
    servicesHeading: "ನಮ್ಮ ಸೇವೆಗಳು",
    diseasesHeading: "ನಾವು ಚಿಕಿತ್ಸೆ ನೀಡುವ ರೋಗಗಳು",
    diseaseKnowMore: "ರೋಗದ ಬಗ್ಗೆ ತಿಳಿಯಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
    quickLinks: "ವೇಗದ ಲಿಂಕ್‌ಗಳು",
    departments: "ವಿಭಾಗಗಳು",
    contact: "ಸಂಪರ್ಕ",
  },
  mr: {
    ...baseEnTranslations,
    searchPlaceholder: "सेवा, डॉक्टर, माहिती शोधा...",
    searchButton: "शोधा",
    searchingButton: "शोध सुरू आहे...",
    portalMatches: "पोर्टल परिणाम",
    noPortalResults: "परिणाम सापडले नाहीत. दुसरा शब्द वापरा.",
    heroTitlePrefix: "तुमचे आरोग्य,",
    heroTitleHighlight: "आमचे प्राधान्य",
    bookAppointment: "अपॉइंटमेंट बुक करा",
    emergencyServices: "आपत्कालीन सेवा",
    servicesHeading: "आमच्या सेवा",
    diseasesHeading: "आम्ही उपचार करतो त्या आजार",
    diseaseKnowMore: "आजाराबद्दल अधिक जाणून घेण्यासाठी क्लिक करा",
    quickLinks: "त्वरित दुवे",
    departments: "विभाग",
    contact: "संपर्क",
  },
} as const;

type SupportedLanguage = keyof typeof homeTranslations;
type TranslationKey = keyof typeof homeTranslations.en;

type Disease = {
  name: string;
  desc: string;
  icon: string;
  fallbackDetail: string;
};

type CallbackForm = {
  name: string;
  mobile: string;
  otp: string;
};

type CallbackFeedback = {
  type: "success" | "error";
  text: string;
};

type SerpOrganicResult = {
  title: string;
  link: string;
  displayedLink?: string;
  snippet?: string;
  date?: string;
  position?: number;
};

type DiseaseInfoPayload = {
  query: string;
  title: string;
  summary: string;
  source?: string | null;
  sourceUrl?: string | null;
  organic: SerpOrganicResult[];
  relatedQuestions?: Array<{
    question?: string;
    snippet?: string;
    title?: string;
    link?: string;
  }>;
};

type Service = {
  icon: React.ElementType;
  title: string;
  desc: string;
  link: string;
};

type Scheme = {
  name: string;
  desc: string;
  icon: string;
  link: string;
};

type SearchResultItem = {
  kind: "service" | "disease" | "scheme";
  title: string;
  desc: string;
  icon: React.ElementType | string;
  link?: string;
  disease?: Disease;
};

function LanguageSelector({ onChange, value }) {
  return (
    <select
      className="rounded-xl px-3 py-2 border border-primary/30 shadow-md focus:border-primary focus:ring-primary text-sm font-semibold bg-white/80 dark:bg-card/80"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {languages.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.label}
        </option>
      ))}
    </select>
  );
}

export default function Index() {
  const [language, setLanguage] = useState("en");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
  const [isDiseaseDialogOpen, setIsDiseaseDialogOpen] = useState(false);
  const [serpSearchResults, setSerpSearchResults] = useState<SerpOrganicResult[]>([]);
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [diseaseInfo, setDiseaseInfo] = useState<DiseaseInfoPayload | null>(null);
  const [isDiseaseDetailLoading, setIsDiseaseDetailLoading] = useState(false);
  const [diseaseError, setDiseaseError] = useState<string | null>(null);
  const [callbackForm, setCallbackForm] = useState<CallbackForm>({
    name: "",
    mobile: "",
    otp: "",
  });
  const [isCallbackSubmitting, setIsCallbackSubmitting] = useState(false);
  const [callbackFeedback, setCallbackFeedback] = useState<CallbackFeedback | null>(null);

  const t = useCallback(
    (key: TranslationKey) => {
      const activeLanguage = (language in homeTranslations
        ? language
        : "en") as SupportedLanguage;
      return homeTranslations[activeLanguage][key] ?? homeTranslations.en[key];
    },
    [language]
  );

  const tr = useCallback((text: string) => text, []);

  const schemes: Scheme[] = [
    {
      name: "Digital Health Incentive Scheme",
      desc: "Promotes adoption of digital health solutions with incentives for hospitals and clinics.",
      icon: "💻",
      link: "/schemes/digital-health-incentive",
    },
    {
      name: "Pradhan Mantri Digital Health Mission Scheme",
      desc: "National mission to create a digital health ecosystem for India.",
      icon: "🩺",
      link: "/schemes/pm-digital-health-mission",
    },
    {
      name: "National Organ and Tissue Transplant Organisation Scheme",
      desc: "Facilitates organ and tissue donation and transplantation across India.",
      icon: "🫀",
      link: "/schemes/notto",
    },
    {
      name: "National Digital Health Blueprint Scheme",
      desc: "Framework for building a comprehensive digital health infrastructure in India.",
      icon: "📘",
      link: "/schemes/digital-health-blueprint",
    },
  ];

  const services: Service[] = [
    {
      icon: Calendar,
      title: "Online Appointments",
      desc: "Book appointments with ease",
      link: "/patient/login",
    },
    { icon: Ambulance, title: "Emergency Services", desc: "24/7 emergency care", link: "/emergency" },
    {
      icon: FileText,
      title: "Medico Legal Case Documentation System",
      desc: "Document ER triage, injury, FIR, forensic, e-signature, and download PDF",
      link: "/medico-legal",
    },
    { icon: Stethoscope, title: "Specialized Care", desc: "Expert doctors across specialties", link: "/services" },
    {
      icon: Users,
      title: "Nursing Portal",
      desc: "Login for nurses to manage staffing, patients, and schedules",
      link: "/nurse/login",
    },
    { icon: FileText, title: "E-Prescriptions", desc: "Digital prescription management", link: "/patient/login" },
    { icon: Pill, title: "Pharmacy", desc: "Online medicine ordering", link: "/pharmacy/dashboard" },
    { icon: Hospital, title: "ICU & OT Facilities", desc: "Advanced critical care units", link: "/icu" },
    { icon: Hospital, title: "Ward Occupancy", desc: "Live ward, bed, and patient details", link: "/ward-occupancy" },
    {
      icon: FileText,
      title: "Adverse Drug Reaction",
      desc: "Report and consent for ADR",
      link: "/patient/adverse-drug-reaction",
    },
  ];

  const stats = [
    { icon: Users, value: "50,000+", label: "Happy Patients" },
    { icon: Stethoscope, value: "200+", label: "Expert Doctors" },
    { icon: Hospital, value: "50+", label: "Departments" },
    { icon: Heart, value: "99.9%", label: "Success Rate" },
  ];

  const diseases: Disease[] = [
    {
      name: "Diabetes",
      desc: "Manage blood sugar and complications.",
      icon: "🩸",
      fallbackDetail:
        "Chronic metabolic disorder where insulin production or usage is impaired, demanding glucose monitoring, lifestyle changes, and tailored medication.",
    },
    {
      name: "Hypertension",
      desc: "Control high blood pressure.",
      icon: "💓",
      fallbackDetail:
        "Persistent elevation of blood pressure strains the heart, kidneys, and brain, so we focus on diet, stress control, and antihypertensive therapy.",
    },
    {
      name: "Asthma",
      desc: "Breathe easier with expert care.",
      icon: "🌬️",
      fallbackDetail:
        "Inflamed airways react to allergens or infections causing wheeze and breathlessness; inhalers, pulmonary rehab, and trigger control keep flares down.",
    },
    {
      name: "Arthritis",
      desc: "Relieve joint pain and stiffness.",
      icon: "🦴",
      fallbackDetail:
        "Autoimmune or degenerative joint disease that causes swelling and limited motion; we combine disease-modifying drugs, therapy, and pain relief.",
    },
    {
      name: "Migraine",
      desc: "Get relief from chronic headaches.",
      icon: "🧠",
      fallbackDetail:
        "Neurological condition with pulsating headaches, aura, and nausea; abortive medicines, prophylaxis, and lifestyle planning reduce attacks.",
    },
    {
      name: "Thyroid Disorders",
      desc: "Balance hormones for better health.",
      icon: "🦋",
      fallbackDetail:
        "Hypo and hyperthyroidism alter metabolism, mood, and weight; hormone assays guide levothyroxine, antithyroid drugs, or radioiodine therapy.",
    },
    {
      name: "Heart Disease",
      desc: "Comprehensive cardiac care.",
      icon: "❤️",
      fallbackDetail:
        "Covers coronary artery disease, rhythm issues, and heart failure; we deliver advanced imaging, cath lab support, and cardiac rehab.",
    },
    {
      name: "Skin Conditions",
      desc: "Expert dermatology for all ages.",
      icon: "🧴",
      fallbackDetail:
        "Eczema, psoriasis, acne, and infections respond to dermatologist-guided topical care, systemic regimens, and lifestyle coaching.",
    },
    {
      name: "Allergies",
      desc: "Personalized allergy management.",
      icon: "🌳",
      fallbackDetail:
        "Immune overreaction to pollen, food, or medication that triggers rashes or breathing trouble; testing plus immunotherapy provides relief.",
    },
    {
      name: "Obesity",
      desc: "Weight management and nutrition.",
      icon: "⚖️",
      fallbackDetail:
        "Excess adiposity impacts metabolic health and joints; dietitians, physiologists, and bariatric experts craft sustainable weight plans.",
    },
  ];

  // Search logic
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setSerpSearchResults([]);
      setSearchError(null);
      return;
    }
    const term = searchTerm.toLowerCase();
    // Search services
    const matchedServices: SearchResultItem[] = services.filter(
      (s) =>
        s.title.toLowerCase().includes(term) ||
        s.desc.toLowerCase().includes(term)
    ).map((service) => ({
      kind: "service",
      title: service.title,
      desc: service.desc,
      icon: service.icon,
      link: service.link,
    }));
    // Search diseases
    const matchedDiseases: SearchResultItem[] = diseases.filter(
      (d) =>
        d.name.toLowerCase().includes(term) ||
        d.desc.toLowerCase().includes(term) ||
        d.fallbackDetail.toLowerCase().includes(term)
    ).map((disease) => ({
      kind: "disease",
      title: disease.name,
      desc: disease.desc,
      icon: disease.icon,
      disease,
    }));
    // Search schemes
    const matchedSchemes: SearchResultItem[] = schemes.filter(
      (sch) =>
        sch.name.toLowerCase().includes(term) ||
        sch.desc.toLowerCase().includes(term)
    ).map((scheme) => ({
      kind: "scheme",
      title: scheme.name,
      desc: scheme.desc,
      icon: scheme.icon,
      link: scheme.link,
    }));
    setSearchResults([...matchedServices, ...matchedDiseases, ...matchedSchemes]);
  }, [searchTerm]);

  const handleSearchClick = useCallback(async () => {
    const cleaned = searchTerm.trim();
    if (!cleaned) {
      setSerpSearchResults([]);
      setSearchError(null);
      return;
    }

    setIsSearchLoading(true);
    setSearchError(null);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/serp-search?q=${encodeURIComponent(cleaned)}`
      );
      const payload: { organic?: SerpOrganicResult[]; error?: string } = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to fetch search results');
      }
      setSerpSearchResults(payload?.organic ?? []);
    } catch (error) {
      console.error('SerpAPI search error:', error);
      setSearchError('Unable to fetch live search results right now.');
      setSerpSearchResults([]);
    } finally {
      setIsSearchLoading(false);
    }
  }, [searchTerm]);

  const handleDiseaseClick = useCallback(async (disease: Disease) => {
    setSelectedDisease(disease);
    setDiseaseInfo(null);
    setDiseaseError(null);
    setIsDiseaseDialogOpen(true);
    setIsDiseaseDetailLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/disease-info?query=${encodeURIComponent(disease.name)}`
      );
      const payload = (await response.json()) as DiseaseInfoPayload & { error?: string };
      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to fetch disease details');
      }
      setDiseaseInfo(payload as DiseaseInfoPayload);
    } catch (error) {
      console.error('Disease info lookup failed:', error);
      setDiseaseError('Unable to fetch live details. Showing our basic overview.');
    } finally {
      setIsDiseaseDetailLoading(false);
    }
  }, []);

  const handleCallbackSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isCallbackSubmitting) {
        return;
      }

      setIsCallbackSubmitting(true);
      setCallbackFeedback(null);
      try {
        await logFormSubmission("home-callback-request", callbackForm);
        setCallbackFeedback({
          type: "success",
          text: t("callbackSuccess"),
        });
        setCallbackForm({ name: "", mobile: "", otp: "" });
      } catch (error) {
        console.error("Callback form submission failed:", error);
        setCallbackFeedback({
          type: "error",
          text: t("callbackError"),
        });
      } finally {
        setIsCallbackSubmitting(false);
      }
    },
    [callbackForm, isCallbackSubmitting]
  );

  const hasSearchOverlay = Boolean(searchTerm.trim());

  const diseaseSummary =
    diseaseInfo?.summary ||
    (selectedDisease?.fallbackDetail ? tr(selectedDisease.fallbackDetail) : "") ||
    "";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container flex justify-between items-center mt-4 mb-2">
        <div className="w-full max-w-md">
          <div className="relative w-full">
            <div className="flex gap-2">
              <Input
                type="search"
                placeholder={t("searchPlaceholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleSearchClick();
                  }
                }}
                className="rounded-xl shadow-md px-4 py-2 border border-primary/30 focus:border-primary focus:ring-primary"
              />
              <Button
                type="button"
                variant="hero"
                className="shadow-md"
                disabled={isSearchLoading || !searchTerm.trim()}
                onClick={handleSearchClick}
              >
                {isSearchLoading ? t("searchingButton") : t("searchButton")}
              </Button>
            </div>
            {/* Search Results Dropdown/Card */}
            {hasSearchOverlay && (
              <div className="mt-2 bg-white rounded-xl shadow-lg border border-primary/20 p-3 z-50 w-full absolute left-0 top-full">
                {searchResults.length > 0 && (
                  <div className="mb-3">
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                      {t("portalMatches")}
                    </p>
                    <div className="space-y-1">
                      {searchResults.map((result, idx) => (
                        <div key={`${result.kind}-${result.title}-${idx}`} className="p-2 hover:bg-primary/10 rounded flex items-center gap-2">
                          {(() => {
                            try {
                              if (typeof result.icon === "string") {
                                return <span className="text-xl">{result.icon}</span>;
                              }

                              return React.createElement(result.icon, { className: "w-5 h-5 text-primary" });
                            } catch (e) {
                              return <span className="text-xl">🔍</span>;
                            }
                          })()}
                          <div>
                            <div className="font-semibold">{tr(result.title)}</div>
                            <div className="text-xs text-muted-foreground">
                              {tr(result.desc)}
                            </div>
                          </div>
                          {result.kind === "disease" && result.disease ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="ml-auto"
                              onClick={() => {
                                handleDiseaseClick(result.disease as Disease);
                                setSearchTerm("");
                                setSerpSearchResults([]);
                              }}
                            >
                              {t("knowMoreAction")}
                            </Button>
                          ) : result.link ? (
                            <Link to={result.link} className="ml-auto text-primary underline text-xs">
                              {t("openAction")}
                            </Link>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {!isSearchLoading && !searchError && searchResults.length === 0 && serpSearchResults.length === 0 && (
                  <div className="text-sm text-muted-foreground">
                    {t("noPortalResults")}
                  </div>
                )}
                {searchResults.length > 0 && (serpSearchResults.length > 0 || isSearchLoading || searchError) && (
                  <div className="border-t border-dashed border-primary/20 my-2" />
                )}
                {isSearchLoading && (
                  <div className="text-sm text-muted-foreground">{t("searchingSources")}</div>
                )}
                {searchError && (
                  <div className="text-sm text-destructive">{searchError}</div>
                )}
                {!isSearchLoading && serpSearchResults.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                      {t("webInsights")}
                    </p>
                    <div className="space-y-2">
                      {serpSearchResults.map((result, idx) => (
                        <a
                          key={result.link || idx}
                          href={result.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-2 rounded hover:bg-primary/5"
                        >
                          <div className="font-semibold text-primary">
                            {result.title}
                          </div>
                          <div className="text-[10px] text-muted-foreground">
                            {result.displayedLink || result.link}
                          </div>
                          {result.snippet && (
                            <div className="text-xs text-muted-foreground mt-0.5">
                              {result.snippet}
                            </div>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                {(isSearchLoading || serpSearchResults.length > 0) && (
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wide mt-3">
                    {t("poweredBySerpApi")}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="ml-4">
          <LanguageSelector value={language} onChange={setLanguage} />
        </div>
      </div>
      <div className="absolute right-0 top-0 p-4 z-50">
        <DateTimeDisplay />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero text-white py-24 md:py-36 shadow-lg">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] animate-pulse"></div>
        </div>
        <div className="container relative flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-glow">
              {t("heroTitlePrefix")}{" "}
              <span className="text-primary">{t("heroTitleHighlight")}</span>
            </h1>
            <p className="text-2xl md:text-3xl mb-10 text-white/90 font-light">
              {t("heroSubtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="xl" variant="hero" className="shadow-lg">
                <Link to="/patient/login">{t("bookAppointment")}</Link>
              </Button>
              <Button asChild size="xl" variant="destructive" className="shadow-lg">
                <Link to="/emergency">{t("emergencyServices")}</Link>
              </Button>
            </div>
          </div>
          <div className="flex-1 flex justify-center items-center">
            <img
              src="/hospital.jpeg"
              alt="Hospital"
              className="w-full max-w-md rounded-2xl shadow-glow border-4 border-primary/30 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all"
              >
                <stat.icon className="h-12 w-12 mx-auto mb-3 text-primary animate-pulse" />
                <div className="text-4xl font-extrabold text-primary mb-2 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-base text-muted-foreground font-medium">
                  {tr(stat.label)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-white to-muted/40">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-primary drop-shadow-glow">
              {t("servicesHeading")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("servicesSubheading")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-all border-2 border-transparent hover:border-primary/40 group relative overflow-hidden rounded-2xl"
              >
                <div className="absolute right-4 top-4 z-10">
                  {service.title.includes("Medico Legal") && (
                    <Badge
                      variant="outline"
                      className="bg-warning/20 text-warning font-bold"
                    >
                      New
                    </Badge>
                  )}
                  {service.title.includes("Ward Occupancy") && (
                    <Badge
                      variant="outline"
                      className="bg-info/20 text-info font-bold"
                    >
                      Live
                    </Badge>
                  )}
                </div>
                <CardHeader className="flex flex-col items-center">
                  <div className="bg-primary/10 rounded-full p-4 mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold text-center group-hover:text-primary transition-colors">
                    {tr(service.title)}
                  </CardTitle>
                  <CardDescription className="text-center text-base mt-2">
                    {tr(service.desc)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    asChild
                    variant="hero"
                    className="w-full group-hover:scale-105 transition-transform"
                  >
                    <Link to={service.link}>{t("learnMore")}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Diseases Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-primary drop-shadow-glow">
              {t("diseasesHeading")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("diseasesSubheading")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {diseases.map((disease, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-all border-2 border-transparent hover:border-primary/40 group relative overflow-hidden rounded-2xl"
              >
                <CardHeader className="flex flex-col items-center">
                  <div className="bg-primary/10 rounded-full p-4 mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-primary text-3xl">{disease.icon}</span>
                  </div>
                  <CardTitle className="text-xl font-bold text-center group-hover:text-primary transition-colors">
                    {tr(disease.name)}
                  </CardTitle>
                  <CardDescription className="text-center text-base mt-2">
                    {tr(disease.desc)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="hero"
                    className="w-full group-hover:scale-105 transition-transform"
                    onClick={() => handleDiseaseClick(disease)}
                  >
                    {t("diseaseKnowMore")}
                  </Button>
                </CardContent>
                <div className="absolute inset-0 pointer-events-none group-hover:bg-primary/5 transition-colors" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Clock className="h-10 w-10 text-primary mb-4" />
                <CardTitle>{t("featuresAlwaysAvailableTitle")}</CardTitle>
                <CardDescription>
                  {t("featuresAlwaysAvailableDesc")}
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-4" />
                <CardTitle>{t("featuresSecureTitle")}</CardTitle>
                <CardDescription>
                  {t("featuresSecureDesc")}
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Activity className="h-10 w-10 text-primary mb-4" />
                <CardTitle>{t("featuresTechTitle")}</CardTitle>
                <CardDescription>
                  {t("featuresTechDesc")}
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t("ctaTitle")}
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            {t("ctaSubtext")}
          </p>
          <Button
            asChild
            size="xl"
            variant="outline"
            className="bg-white text-primary hover:bg-white/90 border-white"
          >
            <Link to="/patient/login">{t("getStarted")}</Link>
          </Button>
        </div>
      </section>

      {/* Patient Review Section */}
      <section className="py-12 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8 text-primary text-center">
            {t("reviewsHeading")}
          </h2>
          <div className="flex gap-8 flex-wrap justify-center items-center">
            {[
              {
                name: "Amit S.",
                review:
                  "The doctors and staff are very caring. My surgery went smoothly and recovery was fast! The hospital's digital systems made everything easy, from booking to discharge.",
                extra: "I especially appreciated the follow-up calls and the online access to my reports.",
              },
              {
                name: "Priya R.",
                review:
                  "Clean hospital, great facilities, and quick appointment booking. The nursing team was attentive and the pharmacy was well stocked.",
                extra: "I was able to consult with specialists online and get my medicines delivered to my home.",
              },
              {
                name: "John D.",
                review:
                  "I felt safe and well-informed throughout my treatment. Highly recommend! The ICU team was excellent and the billing process was transparent.",
                extra: "The hospital's compliance and accreditation gave me confidence in their care.",
              },
              {
                name: "Meena K.",
                review:
                  "The nurses were so supportive during my stay. Thank you! The food and housekeeping services were also top-notch.",
                extra: "I was able to give feedback easily through the patient portal.",
              },
              {
                name: "Ravi T.",
                review:
                  "Digital reports and e-prescriptions made everything easy. The hospital's mobile app is very user-friendly.",
                extra: "I could track my appointments and lab results in real time.",
              },
            ].map((r, i) => (
              <div
                key={i}
                className="bg-white/80 dark:bg-card/80 rounded-2xl shadow-lg px-6 py-4 min-w-[260px] max-w-xs mb-4 flex flex-col items-center justify-center animate-float"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <div className="font-bold text-primary mb-1 text-lg">
                  {tr(r.name)}
                </div>
                <div className="text-sm text-muted-foreground text-center mb-2">
                  {tr(r.review)}
                </div>
                <div className="text-xs text-muted-foreground text-center italic">
                  {tr(r.extra)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Schemes Section */}
      <section className="py-10">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8 text-primary text-center">{t("schemesHeading")}</h2>
          <div className="relative w-full flex justify-center">
            <div className="flex gap-4 overflow-x-auto no-scrollbar py-2 px-2 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 shadow-lg">
              {[
                {
                  name: "Ayushman Bharat",
                  desc: "Free health coverage for low-income families.",
                  link: "/schemes/ayushman-bharat",
                },
                {
                  name: "Chief Minister's Comprehensive Health Insurance Scheme",
                  desc: "Free medical treatment for eligible residents.",
                  link: "/schemes/cmchi",
                },
                {
                  name: "Janani Shishu Suraksha Karyakram",
                  desc: "Free care for pregnant women and newborns.",
                  link: "/schemes/jssk",
                },
                {
                  name: "Rashtriya Bal Swasthya Karyakram",
                  desc: "Free child health screening and treatment.",
                  link: "/schemes/rbsk",
                },
                {
                  name: "National Tuberculosis Elimination Program",
                  desc: "Free TB diagnosis and treatment.",
                  link: "/schemes/ntep",
                },
                {
                  name: "Digital Health Incentive Scheme",
                  desc: "Promotes adoption of digital health solutions with incentives for hospitals and clinics.",
                  link: "/schemes/digital-health-incentive",
                },
                {
                  name: "Pradhan Mantri Digital Health Mission Scheme",
                  desc: "National mission to create a digital health ecosystem for India.",
                  link: "/schemes/pm-digital-health-mission",
                },
                {
                  name: "National Organ and Tissue Transplant Organisation Scheme",
                  desc: "Facilitates organ and tissue donation and transplantation across India.",
                  link: "/schemes/notto",
                },
                {
                  name: "National Digital Health Blueprint Scheme",
                  desc: "Framework for building a comprehensive digital health infrastructure in India.",
                  link: "/schemes/digital-health-blueprint",
                },
              ].map((scheme, i) => (
                <a
                  key={i}
                  href={scheme.link}
                  className="min-w-[220px] max-w-xs bg-white/80 dark:bg-card/80 rounded-xl shadow-md px-6 py-4 flex flex-col items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer"
                  style={{ animation: `float 2s ease-in-out infinite`, animationDelay: `${i * 0.2}s` }}
                >
                  <div className="font-bold text-primary mb-1 text-lg text-center">{tr(scheme.name)}</div>
                  <div className="text-sm text-muted-foreground text-center">{tr(scheme.desc)}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Callback Request Section */}
      <section className="py-10 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container max-w-lg mx-auto">
          <div className="bg-white/80 dark:bg-card/80 rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-primary mb-4 text-center">{t("callbackHeading")}</h3>
            <form className="space-y-4" onSubmit={handleCallbackSubmit}>
              <div>
                <label className="block mb-1 font-medium">{t("nameLabel")}</label>
                <Input
                  type="text"
                  placeholder={t("namePlaceholder")}
                  className="rounded-xl"
                  value={callbackForm.name}
                  onChange={(e) =>
                    setCallbackForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">{t("mobileLabel")}</label>
                <Input
                  type="tel"
                  placeholder={t("mobilePlaceholder")}
                  className="rounded-xl"
                  value={callbackForm.mobile}
                  onChange={(e) =>
                    setCallbackForm((prev) => ({
                      ...prev,
                      mobile: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">{t("otpLabel")}</label>
                <Input
                  type="text"
                  placeholder={t("otpPlaceholder")}
                  className="rounded-xl"
                  value={callbackForm.otp}
                  onChange={(e) =>
                    setCallbackForm((prev) => ({
                      ...prev,
                      otp: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              {callbackFeedback && (
                <p
                  className={
                    callbackFeedback.type === "success"
                      ? "text-sm text-green-600"
                      : "text-sm text-destructive"
                  }
                >
                  {callbackFeedback.text}
                </p>
              )}
              <Button type="submit" className="w-full" variant="hero" disabled={isCallbackSubmitting}>
                {isCallbackSubmitting ? t("submitting") : t("submitCallback")}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Activity className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">MediCare Plus</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {tr("Providing world-class healthcare services with compassion and excellence.")}
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{t("quickLinks")}</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/services"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("Services")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/patient/login"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("Patient Portal")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/doctor/login"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("Doctor Portal")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/ama"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("Against Medical Advice")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/biomedical-login"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("Biomedical Equipment Management")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/outsourced-test-login"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("Outsourced Test")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{t("departments")}</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/emergency"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("Emergency")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/icu"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("ICU")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pharmacy/dashboard"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {tr("Pharmacy")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{t("contact")}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>0431 225 8738</span>
                </li>
                <li>{t("emergencyShort")}: 108</li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 MediCare Plus. {t("rightsReserved")}</p>
            <div className="mt-2 flex flex-col gap-1 items-center">
              <Link
                to="/digital-accreditation"
                className="text-primary underline hover:text-primary-dark"
              >
                {tr("Digital Accreditation")}
              </Link>
              <Link
                to="/corporate-tie-up"
                className="text-primary underline hover:text-primary-dark"
              >
                {tr("Corporate Tie Up")}
              </Link>
            </div>
          </div>
        </div>
      </footer>
      <Dialog
        open={isDiseaseDialogOpen}
        onOpenChange={(open) => {
          setIsDiseaseDialogOpen(open);
          if (!open) {
            setSelectedDisease(null);
            setDiseaseInfo(null);
            setDiseaseError(null);
          }
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <div className="flex items-center gap-3">
              {selectedDisease?.icon && (
                <span className="text-3xl" aria-hidden="true">
                  {selectedDisease.icon}
                </span>
              )}
              <DialogTitle>{selectedDisease?.name ? tr(selectedDisease.name) : t("dialogDiseaseDetail")}</DialogTitle>
            </div>
            <DialogDescription className="text-base text-muted-foreground space-y-2">
              {isDiseaseDetailLoading ? (
                <span>{t("fetchingClinicalSummary")}</span>
              ) : (
                <>
                  <p>{diseaseSummary}</p>
                  {diseaseError && (
                    <span className="text-sm text-destructive block">{diseaseError}</span>
                  )}
                  {diseaseInfo?.sourceUrl && (
                    <a
                      href={diseaseInfo.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary underline"
                    >
                      {t("viewPrimarySource")}
                    </a>
                  )}
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          {!isDiseaseDetailLoading && diseaseInfo?.organic?.length ? (
            <div className="mt-4 space-y-3 text-sm">
              {diseaseInfo.organic.map((result, idx) => (
                <a
                  key={result.link || `${result.title}-${idx}`}
                  href={result.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 border rounded-xl hover:border-primary/50"
                >
                  <div className="font-semibold text-primary">{result.title}</div>
                  {result.displayedLink && (
                    <div className="text-[10px] text-muted-foreground">
                      {result.displayedLink}
                    </div>
                  )}
                  {result.snippet && (
                    <p className="text-xs text-muted-foreground mt-1">{result.snippet}</p>
                  )}
                </a>
              ))}
            </div>
          ) : null}
          {!isDiseaseDetailLoading && diseaseInfo?.relatedQuestions?.length ? (
            <div className="mt-4 space-y-2">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{t("peopleAlsoAsk")}</p>
              {diseaseInfo.relatedQuestions.slice(0, 3).map((item, idx) => (
                <div key={item.link || idx} className="text-sm bg-muted/30 rounded-lg p-2">
                  <div className="font-semibold text-primary">{item.question || item.title}</div>
                  {item.snippet && (
                    <p className="text-xs text-muted-foreground mt-1">{item.snippet}</p>
                  )}
                </div>
              ))}
            </div>
          ) : null}
          {!isDiseaseDetailLoading && diseaseInfo && (
            <div className="text-[10px] text-muted-foreground uppercase tracking-wide mt-4">
              {t("poweredBySerpApi")}
            </div>
          )}
          {!isDiseaseDetailLoading && !diseaseInfo && (
            <div className="text-[10px] text-muted-foreground uppercase tracking-wide mt-4">
              {t("showingInternalOverview")}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
