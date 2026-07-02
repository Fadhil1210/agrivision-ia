/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { 
  Leaf, 
  Cpu, 
  Layers, 
  Droplet, 
  AlertTriangle, 
  TrendingUp, 
  Map, 
  Send, 
  Upload, 
  Activity, 
  CheckCircle2, 
  Sparkles, 
  ChevronRight, 
  Download, 
  Compass, 
  Locate, 
  Grid, 
  Camera, 
  FileText, 
  Check, 
  Menu, 
  X, 
  Info, 
  Percent,
  Play,
  RotateCcw,
  Target,
  Eye,
  Mail
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PRESET_SAMPLES, TESTIMONIALS, CropSample, DiagnosisResult } from "./types";

// Custom SVG Logo Icon representing the drone and leaf design exactly
export function AgriVisionLogoIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGreenGrad" x1="20" y1="120" x2="100" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="logoBlueGrad" x1="80" y1="40" x2="140" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>

      {/* Leaf - curving from center down and sweeping up to the right */}
      <path
        d="M 80 75 C 60 70 30 85 30 110 C 30 135 65 145 105 130 C 120 125 130 115 130 115 C 130 115 110 115 95 105 C 80 95 80 80 80 75 Z"
        fill="url(#logoGreenGrad)"
      />
      
      {/* Leaf inner vein */}
      <path
        d="M 32 110 C 50 112 75 115 105 105"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Drone Arms */}
      {/* Left-Bottom Arm: Green curve merging with leaf */}
      <path
        d="M 80 65 C 65 65 50 75 40 85"
        stroke="#059669"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Left-Top Arm: Blue */}
      <path
        d="M 80 55 C 65 50 55 40 45 35"
        stroke="#3B82F6"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Right-Top Arm: Blue */}
      <path
        d="M 80 55 C 95 50 105 40 115 35"
        stroke="#1D4ED8"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Right-Bottom Arm: Blue */}
      <path
        d="M 80 65 C 95 65 110 75 120 85"
        stroke="#1D4ED8"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Propellers */}
      {/* Left-Top Rotor */}
      <g transform="translate(45, 35)">
        <line x1="-15" y1="-5" x2="15" y2="5" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="0" r="4.5" fill="#10B981" />
      </g>
      {/* Right-Top Rotor */}
      <g transform="translate(115, 35)">
        <line x1="-15" y1="5" x2="15" y2="-5" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="0" r="4.5" fill="#1D4ED8" />
      </g>
      {/* Left-Bottom Rotor */}
      <g transform="translate(40, 85)">
        <line x1="-12" y1="4" x2="12" y2="-4" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="0" r="4.5" fill="#10B981" />
      </g>
      {/* Right-Bottom Rotor */}
      <g transform="translate(120, 85)">
        <line x1="-12" y1="-4" x2="12" y2="4" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="0" r="4.5" fill="#1D4ED8" />
      </g>

      {/* CPU Center Chip */}
      <rect x="68" y="48" width="24" height="24" rx="4" fill="#0F172A" stroke="#3B82F6" strokeWidth="2.5" />
      
      {/* Wave pulse inside CPU */}
      <path
        d="M 72 60 H 75 L 77 54 L 80 66 L 82 58 L 84 60 H 88"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Connection pins on the CPU chip */}
      <line x1="73" y1="44" x2="73" y2="48" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="80" y1="44" x2="80" y2="48" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="87" y1="44" x2="87" y2="48" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="73" y1="72" x2="73" y2="76" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="80" y1="72" x2="80" y2="76" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="87" y1="72" x2="87" y2="76" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="64" y1="53" x2="68" y2="53" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="64" y1="60" x2="68" y2="60" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="64" y1="67" x2="68" y2="67" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="53" x2="96" y2="53" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="60" x2="96" y2="60" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="67" x2="96" y2="67" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "drones" | "interface" | "ia" | "impact" | string;
  image: string;
  description: string;
  impact: string;
  tech: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Survol Autonome d'une Plantation de Cacaoyers",
    category: "drones",
    image: "https://images.unsplash.com/photo-1527525443983-6e60c75ecc45?auto=format&fit=crop&q=80&w=800",
    description: "Nos drones équipés de capteurs multispectraux effectuent un maillage aérien précis au-dessus d'une plantation de cacao à Mbalmayo (Région du Centre). Ce vol automatique de 15 minutes permet d'acquérir les données de réflectance foliaire indispensables pour calculer l'indice de vigueur NDVI.",
    impact: "Réduction du temps d'inspection physique de 4 jours à seulement 15 minutes par hectare, avec zéro piétinement des cultures.",
    tech: "Drone à rotors brushless à pilotage par GPS différentiel, capteur multispectral 4 bandes (Vert, Rouge, Red Edge, Proche Infrarouge)."
  },
  {
    id: "gal-2",
    title: "Tableau de Bord de Santé Parcellaire (NDVI)",
    category: "interface",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    description: "Visualisez l'état nutritionnel et la vigueur chlorophyllienne de chaque arbre. Le rouge indique un stress sévère ou une défoliation, tandis que le vert foncé confirme une activité photosynthétique optimale. Le système de zonage permet de diviser la parcelle en micro-secteurs d'intrants.",
    impact: "Permet de cibler précisément l'apport en azote ou en engrais bio locaux, réduisant le gaspillage d'intrants de 30%.",
    tech: "Algorithme de calcul d'indice NDVI dynamique avec étalonnage de luminance par capteur solaire zénithal."
  },
  {
    id: "gal-3",
    title: "Analyse Phyto-Pathologique du Caféier par Vision Artificielle",
    category: "ia",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    description: "Le moteur d'intelligence artificielle AgriVision IA isole les feuilles de caféier affectées par la rouille orangée (Hemileia vastatrix) au sein de la plantation. Les réseaux de neurones convolutionnels évaluent l'indice de sévérité globale de la parcelle pour suggérer l'élagage ou le traitement ciblé.",
    impact: "Détection précoce dès l'apparition des premières pustules microscopiques, sauvant jusqu'à 40% de la récolte annuelle.",
    tech: "Réseau de neurones convolutif (CNN) entraîné sur les données locales du terroir camerounais en partenariat avec l'IRAD."
  },
  {
    id: "gal-4",
    title: "Coopérative Locale de Mbalmayo",
    category: "impact",
    image: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=800",
    description: "Les producteurs de cacao se réunissent autour de notre conseiller agronome pour analyser le plan de vol et les recommandations reçues par SMS/WhatsApp. La centralisation des rapports permet aux coopératives d'anticiper les achats groupés de traitements biologiques et d'organiser l'aide mutuelle.",
    impact: "Renforcement de la solidarité locale et prise de décision collective basée sur des données agronomiques scientifiques.",
    tech: "Rapports légers optimisés au format PDF et fiches audios WhatsApp explicatives en langues locales."
  },
  {
    id: "gal-5",
    title: "Sondage Infrarouge Thermique d'Irrigation",
    category: "drones",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=800",
    description: "Ce diagnostic par drone permet d'identifier l'humidité du sol en mesurant les micro-variations de température de la canopée. Les zones trop froides signalent une accumulation excessive d'eau (risque d'asphyxie racinaire), alors que les zones trop chaudes révèlent un flétrissement et un besoin critique d'arrosage.",
    impact: "Préservation des ressources en eau et prévention de la pourriture racinaire du manioc due à l'excès d'humidité.",
    tech: "Capteur d'imagerie thermique radiométrique FLIR, sensibilité de détection thermique supérieure à 0.05°C."
  },
  {
    id: "gal-6",
    title: "Alertes Intelligentes et Notifications Mobiles",
    category: "interface",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    description: "Le canal d'alertes AgriVision IA transmet instantanément les diagnostics critiques directement sur le téléphone des cultivateurs. Pas besoin d'une connexion haut débit : le système envoie une alerte SMS géolocalisée avec des instructions agronomiques simples et compréhensibles.",
    impact: "Réactivité immédiate face aux foyers d'infection, évitant la propagation de maladies contagieuses d'une exploitation à l'autre.",
    tech: "API de messagerie résiliente adaptée aux réseaux mobiles locaux (MTN, Orange, Nexttel) du Cameroun."
  }
];

export default function App() {
  // Navigation states
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Simulation states
  const [selectedSample, setSelectedSample] = useState<CropSample>(PRESET_SAMPLES[0]);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [customMimeType, setCustomMimeType] = useState<string | null>(null);
  const [customNotes, setCustomNotes] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  
  // Interactive Drone Plot state
  const [activePlot, setActivePlot] = useState<string>("A1");
  const [droneFlying, setDroneFlying] = useState(false);

  // Lead Generation form state
  const [formData, setFormData] = useState({
    fullName: "",
    orgName: "",
    region: "Centre",
    phone: "",
    email: "",
    cropInterest: "Cacao",
    farmSize: "1-5",
    message: "",
    newsletterSubscribe: true
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Gallery interactive states
  const [galleryFilter, setGalleryFilter] = useState("all");
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-run initial analysis on load to make the dashboard look active and spectacular
  useEffect(() => {
    handleRunAnalysis(PRESET_SAMPLES[0]);
  }, []);

  // Run Crop Diagnostic API (Express server proxies to Gemini)
  const handleRunAnalysis = async (sample: CropSample | null = null, isCustom: boolean = false) => {
    setIsAnalyzing(true);
    setDiagnosis(null);

    // Prepare payload
    const payload = {
      cropType: isCustom ? "Culture Indéterminée" : (sample?.cropType || selectedSample.cropType),
      sampleId: isCustom ? "custom-upload" : (sample?.id || selectedSample.id),
      sampleName: isCustom ? "Fichier Téléversé" : (sample?.name || selectedSample.name),
      customImageBase64: isCustom ? customImage : null,
      customMimeType: isCustom ? customMimeType : null,
      notes: isCustom ? customNotes : (sample?.notes || selectedSample.notes)
    };

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Échec de la connexion au serveur AgriVision.");
      }

      const result = await response.json();
      setDiagnosis(result);
    } catch (error) {
      console.error("Erreur de diagnostic:", error);
      // Fallback fallback simulated payload
      setDiagnosis({
        diseaseDetected: "Diagnostic Indisponible",
        scientificName: "N/A",
        confidence: 0,
        severityIndex: 0,
        statusColor: "yellow",
        summary: "Le serveur de diagnostic n'a pas pu traiter l'image. Veuillez vérifier la connexion Internet ou la clé API de l'application.",
        probableCauses: ["Problème d'accès à la clé API Gemini.", "Format d'image non supporté."],
        recommendations: ["Assurez-vous que GEMINI_API_KEY est configurée dans le panneau de configuration.", "Réessayez avec l'un des échantillons préconfigurés."],
        droneAction: "Aucune action drone applicable.",
        yieldImpact: "Impact indéterminé."
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handle custom image uploads (Base64 convert)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      setCustomMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleResetCustomImage = () => {
    setCustomImage(null);
    setCustomMimeType(null);
    setUploadedFileName(null);
    setCustomNotes("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Simulated Drone Flight Selector
  const selectPlot = (plotId: string) => {
    if (plotId === activePlot) return;
    setDroneFlying(true);
    setActivePlot(plotId);
    
    // Simulate flying time
    setTimeout(() => {
      setDroneFlying(false);
      
      // Sync preset sample based on selected plot for intuitive UX
      if (plotId === "A1") {
        setSelectedSample(PRESET_SAMPLES[3]); // Maïs sain
        handleRunAnalysis(PRESET_SAMPLES[3]);
      } else if (plotId === "A2") {
        setSelectedSample(PRESET_SAMPLES[2]); // Café rouille
        handleRunAnalysis(PRESET_SAMPLES[2]);
      } else if (plotId === "B1") {
        setSelectedSample(PRESET_SAMPLES[0]); // Manioc mosaïque
        handleRunAnalysis(PRESET_SAMPLES[0]);
      } else if (plotId === "B2") {
        setSelectedSample(PRESET_SAMPLES[1]); // Cacao pourriture
        handleRunAnalysis(PRESET_SAMPLES[1]);
      }
    }, 1200);
  };

  const getPlotDetails = (plotId: string) => {
    switch (plotId) {
      case "A1":
        return { name: "Secteur Nord-Maïs (M01)", crop: "Maïs", ndvi: "0.88", water: "70%", alert: "Normal (Sain)", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" };
      case "A2":
        return { name: "Secteur Est-Café (K03)", crop: "Caféier", ndvi: "0.62", water: "55%", alert: "Attention (Rouille)", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" };
      case "B1":
        return { name: "Secteur Sud-Manioc (M12)", crop: "Manioc", ndvi: "0.38", water: "85%", alert: "Danger (Mosaïque)", color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20" };
      case "B2":
        return { name: "Secteur Ouest-Cacao (C08)", crop: "Cacaoyers", ndvi: "0.54", water: "42%", alert: "Alerte (Pourriture)", color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" };
      default:
        return { name: "Parcelle Centrale", crop: "Cacao", ndvi: "0.75", water: "65%", alert: "Normal", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" };
    }
  };

  const currentPlotInfo = getPlotDetails(activePlot);

  // Real-time error clearing helper
  const handleFormInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  // Client-side form validation
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errors.fullName = "Le nom et prénom complet sont requis.";
    } else if (formData.fullName.trim().length < 3) {
      errors.fullName = "Le nom doit comporter au moins 3 caractères.";
    }

    const cleanedPhone = formData.phone.trim().replace(/[\s.-]/g, "");
    if (!cleanedPhone) {
      errors.phone = "Le numéro de téléphone est obligatoire.";
    } else {
      // Cameroonian phone format: 9 digits starting with 6
      const phoneRegex = /^6[25789]\d{7}$/;
      if (!phoneRegex.test(cleanedPhone)) {
        errors.phone = "Format invalide. Entrez un numéro camerounais à 9 chiffres commençant par 6 (ex: 699123456).";
      }
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errors.email = "Veuillez saisir une adresse email valide.";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Form submission handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setFormSubmitted(true);
    }
  };

  // Helper for rendering alert index styling
  const getSeverityStyle = (color: string) => {
    switch (color) {
      case "green":
        return { bg: "bg-emerald-50 border-emerald-200 text-emerald-800", badge: "bg-emerald-100 text-emerald-800 border-emerald-300", bar: "bg-emerald-500", iconColor: "text-emerald-600", text: "Sain / Optimal" };
      case "yellow":
        return { bg: "bg-yellow-50 border-yellow-200 text-yellow-800", badge: "bg-yellow-100 text-yellow-800 border-yellow-300", bar: "bg-yellow-500", iconColor: "text-yellow-600", text: "Infection légère" };
      case "orange":
        return { bg: "bg-orange-50 border-orange-200 text-orange-800", badge: "bg-orange-100 text-orange-800 border-orange-300", bar: "bg-orange-500", iconColor: "text-orange-600", text: "Modéré / Alerte" };
      case "red":
        return { bg: "bg-rose-50 border-rose-200 text-rose-800", badge: "bg-rose-100 text-rose-800 border-rose-300", bar: "bg-rose-600", iconColor: "text-rose-600", text: "Critique / Danger" };
      default:
        return { bg: "bg-sky-50 border-sky-200 text-sky-800", badge: "bg-sky-100 text-sky-800 border-sky-300", bar: "bg-sky-500", iconColor: "text-sky-600", text: "Diagnostic" };
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-[#0f172a] selection:bg-[#059669] selection:text-white">
      
      {/* HEADER / NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-[#e2e8f0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative transition-transform duration-300 group-hover:scale-105">
              <AgriVisionLogoIcon className="h-10 w-10" />
            </div>
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight text-[#059669] flex items-center">
                Agri<span className="text-[#1E3A8A]">Vision</span>
                <span className="ml-1.5 px-1.5 py-0.5 text-[9px] bg-[#10B981]/10 text-[#059669] rounded font-mono font-bold uppercase tracking-wider">IA</span>
              </span>
              <p className="text-[8px] font-bold tracking-wider text-slate-400 uppercase -mt-0.5">Agritech Cameroun</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-slate-600 hover:text-[#059669] transition-colors">Solution</a>
            <a href="#fonctionnement" className="text-sm font-medium text-slate-600 hover:text-[#059669] transition-colors">Technologie</a>
            <a href="#galerie" className="text-sm font-medium text-slate-600 hover:text-[#059669] transition-colors">Galerie</a>
            <a href="#simulateur" className="text-sm font-medium text-slate-600 hover:text-[#059669] transition-colors">Impact & Simulateur</a>
            <a href="#temoignages" className="text-sm font-medium text-slate-600 hover:text-[#059669] transition-colors">Témoignages</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-[#059669] transition-colors">Tarifs & Contact</a>
          </div>

          {/* Action Badge & Button */}
          <div className="hidden sm:flex items-center gap-4">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
              <span className="mr-1.5 flex h-1.5 w-1.5 rounded-full bg-[#059669] animate-ping"></span>
              Projet TIC 2026 🇨🇲
            </span>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center rounded-lg bg-[#0f172a] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#2563eb] transition-all duration-200"
            >
              Connexion Portail
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-b border-[#e2e8f0] bg-white px-4 py-3 md:hidden"
            >
              <div className="flex flex-col gap-3 py-2">
                <a 
                  href="#services" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#059669]"
                >
                  Solution
                </a>
                <a 
                  href="#fonctionnement" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#059669]"
                >
                  Technologie
                </a>
                <a 
                  href="#galerie" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#059669]"
                >
                  Galerie Visuelle
                </a>
                <a 
                  href="#simulateur" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#059669]"
                >
                  Impact & Simulateur
                </a>
                <a 
                  href="#temoignages" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#059669]"
                >
                  Témoignages
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#059669]"
                >
                  Tarifs & Contact
                </a>
                <div className="mt-2 border-t border-slate-100 pt-3 flex flex-col gap-2.5">
                  <div className="text-center">
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
                      Projet TIC 2026 🇨🇲
                    </span>
                  </div>
                  <a 
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center rounded-lg bg-[#2563eb] py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                  >
                    Connexion Portail
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white py-16 text-[#0f172a] lg:py-24 border-b border-[#e2e8f0]">
        
        {/* Subtle geometric line accents */}
        <div className="absolute top-0 right-1/4 h-full w-px bg-[#e2e8f0] pointer-events-none hidden lg:block"></div>
        <div className="absolute top-1/3 left-0 w-full h-px bg-[#e2e8f0] pointer-events-none hidden lg:block"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Content Column */}
            <motion.div 
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6"
            >
              
              <div className="flex items-center gap-2 mb-4">
                <span className="w-10 h-0.5 bg-[#059669]"></span>
                <span className="text-xs font-bold text-[#059669] uppercase tracking-wider">
                  Concours National TIC 2026
                </span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#0f172a] leading-tight">
                L'Intelligence Artificielle au service des récoltes du Cameroun.
              </h1>

              <p className="text-lg text-slate-500 max-w-2xl leading-relaxed">
                Drones autonomes et Computer Vision pour une détection précoce des maladies et une optimisation précise des rendements agricoles.
              </p>

              {/* Dynamic metrics bar */}
              <div className="grid grid-cols-3 gap-4 border-y border-[#e2e8f0] py-4 max-w-lg">
                <div>
                  <p className="text-2xl font-bold text-[#059669]">98%</p>
                  <p className="text-xs text-slate-500 font-semibold">Précision IA</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#2563eb]">-30%</p>
                  <p className="text-xs text-slate-500 font-semibold">D'intrants chimiques</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#059669]">+25%</p>
                  <p className="text-xs text-slate-500 font-semibold">De rendement moyen</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href="#simulateur" 
                  className="inline-flex items-center justify-center rounded-lg bg-[#059669] px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-[#047857] transition-all duration-200"
                >
                  Lancer un audit parcelle
                  <ChevronRight className="ml-2 h-5 w-5" />
                </a>
                <a 
                  href="#contact" 
                  className="inline-flex items-center justify-center rounded-lg border border-[#e2e8f0] bg-white px-6 py-3.5 text-base font-semibold text-[#0f172a] hover:bg-slate-50 transition-colors"
                >
                  Demander ma démo gratuite
                </a>
              </div>
            </motion.div>

            {/* Right Interactive Hero Graphic Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-xl border-4 border-slate-700 bg-[#1e293b] p-3 shadow-xl overflow-hidden">
                
                {/* Grid Lines & Map Overlays from Theme */}
                <div className="absolute inset-0 grid-lines pointer-events-none rounded-lg z-10"></div>
                <div className="absolute inset-0 map-overlay pointer-events-none rounded-lg z-10"></div>
                
                {/* Fake drone camera viewport */}
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-slate-950 border border-slate-800 z-20">
                  <img 
                    src="https://images.unsplash.com/photo-1589923188900-85dae440047b?auto=format&fit=crop&q=80&w=800" 
                    alt="Drone agricole en vol" 
                    className="h-full w-full object-cover opacity-85"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Drone UI Overlay elements */}
                  <div className="absolute inset-0 flex flex-col justify-between p-3 text-[10px] font-mono text-emerald-400 pointer-events-none z-30">
                    
                    {/* Viewport top line */}
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5 bg-slate-900/80 px-2 py-0.5 rounded border border-white/10 text-slate-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping"></span>
                        <span>LIVE: Drone AG-04 - Secteur Nord-Ouest</span>
                      </div>
                      <span className="bg-slate-900/80 px-2 py-0.5 rounded border border-white/10 text-slate-300">GPS: 4.0511° N, 9.7679° E</span>
                    </div>

                    {/* Target crosshair overlay */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-16">
                      <div className="w-16 h-16 rounded-full border border-dashed border-emerald-400 animate-spin-slow"></div>
                      <div className="absolute w-2 h-2 rounded-full bg-emerald-500"></div>
                      <div className="absolute h-6 w-0.5 bg-emerald-400/50 -top-2"></div>
                      <div className="absolute h-6 w-0.5 bg-emerald-400/50 -bottom-2"></div>
                      <div className="absolute w-6 h-0.5 bg-emerald-400/50 -left-2"></div>
                      <div className="absolute w-6 h-0.5 bg-emerald-400/50 -right-2"></div>
                    </div>

                    {/* Scanning diagnostics overlay */}
                    <div className="flex justify-between items-end">
                      <div className="bg-slate-950/90 p-1.5 rounded border border-emerald-500/30 space-y-0.5 max-w-[170px]">
                        <p className="text-emerald-500 font-semibold uppercase tracking-wider text-[8px]">ANALYSE IA EN COURS...</p>
                        <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                           <Activity className="h-3 w-3 animate-pulse" />
                          <span>Santé: 92% Optimale</span>
                        </div>
                      </div>
                      <div className="bg-slate-950/90 p-1.5 rounded border border-emerald-500/30 text-right space-y-0.5">
                        <p className="text-slate-400 font-semibold uppercase tracking-wider text-[8px]">Alerte</p>
                        <p className="text-amber-400 text-[9px]">Mildiou détecté (Zone B3)</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dashboard Ticker Bar below video */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-mono z-20 relative">
                  <div className="rounded-lg bg-slate-950/80 p-2 border border-slate-800">
                    <p className="text-white font-bold text-[13px]">42.5 Ha</p>
                    <p className="text-[8px] text-slate-500 uppercase tracking-wider">Surface scannée</p>
                  </div>
                  <div className="rounded-lg bg-slate-950/80 p-2 border border-slate-800">
                    <p className="text-[#059669] font-bold text-[13px]">+24%</p>
                    <p className="text-[8px] text-slate-500 uppercase tracking-wider">Prévision Rendement</p>
                  </div>
                  <div className="rounded-lg bg-slate-950/80 p-2 border border-slate-800">
                    <p className="text-white font-bold text-[13px]">12m/s</p>
                    <p className="text-[8px] text-slate-500 uppercase tracking-wider">Vitesse Drone</p>
                  </div>
                </div>

                {/* Technical metadata text */}
                <div className="mt-2 flex items-center justify-between text-[9px] text-slate-500 font-mono px-1 z-20 relative">
                  <span>GPS: 3°31'02.1&quot;N 11°30'14.3&quot;E</span>
                  <span>SYS_ONLINE: TRUE</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="fonctionnement" className="py-20 bg-white border-b border-[#e2e8f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#2563eb] font-mono">Processus AgriVision</h2>
            <p className="font-display text-3xl font-extrabold tracking-tight text-[#0f172a] sm:text-4xl">
              Comment fonctionne notre solution ?
            </p>
            <p className="text-slate-500 text-sm">
              Une boucle d'analyse en 3 étapes simples et optimisées pour apporter de la valeur directement sur le terrain, même en zone à faible couverture réseau.
            </p>
          </div>

          {/* Three visual steps with step-num styling */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="mt-16 grid gap-10 md:grid-cols-3 relative"
          >
            
            {/* Connecting lines for desktop */}
            <div className="hidden md:block absolute top-1/4 left-1/6 right-1/6 h-0.5 bg-[#e2e8f0] -z-10"></div>

            {/* Step 1 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group rounded-lg bg-white p-6 border border-[#e2e8f0] transition-all duration-300 hover:border-[#2563eb] hover:shadow-sm"
            >
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  1
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-[#2563eb] font-mono uppercase tracking-wider">Survol & Capture</span>
                  <h3 className="text-lg font-bold text-[#0f172a] mt-1">Survol par Drone Spatialisé</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mt-2">
                    Nos drones autonomes survolent vos parcelles selon un plan de vol précis, capturant des images multispectrales haute définition (RGB, NDVI) de la canopée des plantes.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group rounded-lg bg-white p-6 border border-[#e2e8f0] transition-all duration-300 hover:border-[#2563eb] hover:shadow-sm"
            >
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  2
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-[#2563eb] font-mono uppercase tracking-wider">Analyse IA Cloud</span>
                  <h3 className="text-lg font-bold text-[#0f172a] mt-1">Analyse IA et Diagnostic Cloud</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mt-2">
                    Les images sont traitées en temps réel par nos réseaux neuronaux (Computer Vision), entraînés spécifiquement sur les maladies agricoles locales (mosaïque, pourriture brune, rouille).
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group rounded-lg bg-white p-6 border border-[#e2e8f0] transition-all duration-300 hover:border-[#2563eb] hover:shadow-sm"
            >
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  3
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-600 font-mono uppercase tracking-wider">Pilotage Précis</span>
                  <h3 className="text-lg font-bold text-[#0f172a] mt-1">Résultats sur Tableau de Bord</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mt-2">
                    Vous recevez des alertes géolocalisées, une cartographie de santé globale (NDVI) et des préconisations agronomiques concrètes et locales sur votre téléphone ou tablette.
                  </p>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 bg-[#f8fafc] relative overflow-hidden border-b border-[#e2e8f0]">
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#2563eb] font-mono">Expertise Technologique</h2>
            <p className="font-display text-3xl font-extrabold tracking-tight text-[#0f172a] sm:text-4xl">
              Nos Services Agritech
            </p>
            <p className="text-slate-500 text-sm">
              Une boîte à outils technologique complète et adaptée à la réalité des cultures en zone intertropicale humide au Cameroun.
            </p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="mt-16 grid gap-8 md:grid-cols-3"
          >
            
            {/* Service 1 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="flex flex-col justify-between rounded-lg bg-white p-6 border border-[#e2e8f0] shadow-sm hover:border-[#059669] transition-all"
            >
              <div className="space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#059669]/10 text-[#059669]">
                  <Map className="h-5 w-5" />
                </div>
                <h5 className="text-sm font-bold text-[#059669] uppercase tracking-wider">Cartographie & Indices NDVI</h5>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Mesurez l'activité chlorophyllienne globale de vos plantations. Nos drones fournissent une carte de vigueur végétale ultra-précise qui révèle les carences en azote ou le besoin d'engrais.
                </p>
                <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Calcul d'indice NDVI haute définition</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Zonage précis pour intrants ciblés</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Économie d'intrants jusqu'à 30%</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="flex flex-col justify-between rounded-lg bg-white p-6 border-2 border-[#059669] shadow-sm transition-all relative overflow-hidden"
            >
              {/* Highlight badge */}
              <div className="absolute top-0 right-0 rounded-bl bg-[#059669] px-3 py-1 text-[9px] font-bold text-white uppercase tracking-wider">
                Recommandé
              </div>
              
              <div className="space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#059669] text-white shadow-sm">
                  <Activity className="h-5 w-5" />
                </div>
                <h5 className="text-sm font-bold text-[#059669] uppercase tracking-wider">Détection Précoce de Maladies</h5>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Grâce au Deep Learning, identifiez les pathogènes dévastateurs (mosaïque, pourriture brune, rouille) avant qu'ils ne se propagent à toute votre plantation et détruisent vos récoltes.
                </p>
                <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Diagnostic IA par Computer Vision</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Spécialisé cultures tropicales IRAD</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Alertes SMS et Whatsapp immédiates</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="flex flex-col justify-between rounded-lg bg-white p-6 border border-[#e2e8f0] shadow-sm hover:border-[#059669] transition-all"
            >
              <div className="space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563eb]/10 text-[#2563eb]">
                  <Droplet className="h-5 w-5" />
                </div>
                <h5 className="text-sm font-bold text-[#059669] uppercase tracking-wider">Irrigation & Stress Hydrique</h5>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Analysez l'état hydrique de vos sols. Nos capteurs thermiques aériens repèrent le dessèchement ou l'engorgement d'eau, afin d'optimiser l'arrosage de vos précieux plants.
                </p>
                <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Cartographie thermique de l'eau</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Repérage des fuites et drainages</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>Conseils de calendrier d'arrosage</span>
                  </li>
                </ul>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* GALERIE VISUELLE SECTION */}
      <section id="galerie" className="py-20 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,#059669/10,transparent_50%)] pointer-events-none"></div>
        <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-[#2563eb]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#10B981] font-mono">Preuves par l'image</h2>
            <p className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Galerie Visuelle AgriVision
            </p>
            <p className="text-slate-400 text-sm">
              Découvrez le fonctionnement réel de nos drones, notre moteur de diagnostic d'intelligence artificielle et l'impact direct mesuré au sein des coopératives agricoles du Cameroun.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {[
              { id: "all", label: "Tous les visuels" },
              { id: "drones", label: "Drones en Action" },
              { id: "interface", label: "Interface Client" },
              { id: "ia", label: "Analyses IA & Diagnostics" },
              { id: "impact", label: "Impact & Récoltes" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setGalleryFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  galleryFilter === tab.id
                    ? "bg-[#059669] text-white shadow-md shadow-emerald-900/30"
                    : "bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Gallery Items Grid */}
          <motion.div 
            layout
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {GALLERY_ITEMS.filter(item => galleryFilter === "all" || item.category === galleryFilter).map(item => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-slate-950 border border-slate-800 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-950/20"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                    
                    {/* Category tag */}
                    <span className="absolute top-3 left-3 rounded bg-slate-900/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-emerald-400 border border-emerald-500/30 backdrop-blur-sm">
                      {item.category === "drones" ? "Aérien / Drone" :
                       item.category === "interface" ? "Interface / Web" :
                       item.category === "ia" ? "Diagnostic IA" : "Impact / Local"}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-100 group-hover:text-[#10B981] transition-colors line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveGalleryItem(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#10B981] hover:text-emerald-300 transition-colors self-start group/btn"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>En savoir plus</span>
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* GALLERY LIGHTBOX MODAL */}
        <AnimatePresence>
          {activeGalleryItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveGalleryItem(null)}
                className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"
              ></motion.div>

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-2xl z-10 flex flex-col md:flex-row"
              >
                
                {/* Close Button */}
                <button
                  onClick={() => setActiveGalleryItem(null)}
                  className="absolute top-4 right-4 z-20 rounded-full bg-slate-950/80 p-2 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50 transition-colors"
                  aria-label="Fermer le dialogue"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Left/Top Image Column */}
                <div className="relative w-full md:w-1/2 aspect-video md:aspect-auto md:min-h-[400px] overflow-hidden bg-slate-950 shrink-0">
                  <img
                    src={activeGalleryItem.image}
                    alt={activeGalleryItem.title}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-slate-900"></div>
                </div>

                {/* Right/Bottom Info Column */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6 overflow-y-auto max-h-[50vh] md:max-h-none">
                  <div className="space-y-4">
                    
                    {/* Header */}
                    <div>
                      <span className="inline-flex rounded bg-[#059669]/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#10B981] border border-emerald-500/20 mb-2">
                        {activeGalleryItem.category === "drones" ? "Aérien / Drone" :
                         activeGalleryItem.category === "interface" ? "Interface / Web" :
                         activeGalleryItem.category === "ia" ? "Diagnostic IA" : "Impact / Local"}
                      </span>
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-white md:text-2xl leading-snug">
                        {activeGalleryItem.title}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeGalleryItem.description}
                    </p>

                    {/* Tech details box */}
                    <div className="space-y-3 pt-4 border-t border-slate-800">
                      <div>
                        <h5 className="text-[10px] font-bold uppercase tracking-wider text-[#10B981] font-mono">Technologie embarquée</h5>
                        <p className="text-xs text-slate-400 mt-1">{activeGalleryItem.tech}</p>
                      </div>
                      <div>
                        <h5 className="text-[10px] font-bold uppercase tracking-wider text-blue-400 font-mono">Impact concret</h5>
                        <p className="text-xs text-slate-400 mt-1">{activeGalleryItem.impact}</p>
                      </div>
                    </div>

                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                    <button
                      onClick={() => setActiveGalleryItem(null)}
                      className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition-colors border border-slate-700/50"
                    >
                      Retourner à la galerie
                    </button>
                    <a
                      href="#contact"
                      onClick={() => setActiveGalleryItem(null)}
                      className="px-4 py-2 rounded-lg bg-[#059669] text-white text-xs font-semibold hover:bg-[#047857] transition-colors flex items-center gap-1.5"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Réserver un audit similaire</span>
                    </a>
                  </div>

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>

      {/* SIMULATEUR / INTERACTIVE CLIENT DASHBOARD */}
      <section id="simulateur" className="py-20 bg-white text-[#0f172a] relative overflow-hidden border-b border-[#e2e8f0]">
        
        {/* Subtle decorative grid background for mockup simulation */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-45 pointer-events-none"></div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/20 px-3.5 py-1 text-xs font-semibold text-[#2563eb]">
              <Cpu className="h-3.5 w-3.5" />
              <span>DÉMONSTRATION MVP INTERACTIVE</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl text-[#0f172a]">
              Interface Client & Simulateur de Drone
            </h2>
            <p className="text-slate-500 text-sm">
              Prenez les commandes ! Simulez le survol d'une plantation camerounaise par drone, téléversez vos propres feuilles ou cliquez sur nos échantillons pour déclencher l'analyse de l'IA en temps réel.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            
            {/* LEFT COLUMN: INTERACTIVE INPUT & DRONE MAP (5 COLS) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Drone Plot Selection Card */}
              <div className="rounded-lg border border-[#e2e8f0] bg-slate-50 p-5 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Compass className="h-5 w-5 text-[#2563eb]" />
                    <h3 className="font-display font-bold text-[#0f172a] text-sm">1. Carte des Parcelles de Drone</h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Mbalmayo - Grid A/B</span>
                </div>

                <p className="text-xs text-slate-500">
                  Cliquez sur une parcelle ci-dessous pour faire voler le drone AgriVision et extraire les données en temps réel :
                </p>

                {/* Simulated 4-grid plot selector */}
                <div className="grid grid-cols-2 gap-3 aspect-[4/3] w-full relative bg-slate-900 rounded-lg p-3 border border-slate-700">
                  
                  {/* Grid lines inside mockup */}
                  <div className="absolute inset-x-0 top-1/2 h-px border-t border-dashed border-white/10 pointer-events-none"></div>
                  <div className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-white/10 pointer-events-none"></div>

                  {/* Plot A1 */}
                  <button 
                    onClick={() => selectPlot("A1")}
                    className={`relative flex flex-col justify-between p-3 rounded-lg border text-left transition-all duration-300 ${
                      activePlot === "A1" 
                        ? "border-[#059669] bg-[#059669]/20 shadow-lg" 
                        : "border-slate-800 bg-slate-950/70 hover:bg-slate-950"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-slate-500">A1 - Secteur Nord</span>
                    <div className="font-bold text-xs text-emerald-400 flex items-center justify-between mt-1">
                      <span>Maïs</span>
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    </div>
                  </button>

                  {/* Plot A2 */}
                  <button 
                    onClick={() => selectPlot("A2")}
                    className={`relative flex flex-col justify-between p-3 rounded-lg border text-left transition-all duration-300 ${
                      activePlot === "A2" 
                        ? "border-amber-500 bg-amber-500/20 shadow-lg" 
                        : "border-slate-800 bg-slate-950/70 hover:bg-slate-950"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-slate-500">A2 - Secteur Est</span>
                    <div className="font-bold text-xs text-amber-400 flex items-center justify-between mt-1">
                      <span>Café</span>
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    </div>
                  </button>

                  {/* Plot B1 */}
                  <button 
                    onClick={() => selectPlot("B1")}
                    className={`relative flex flex-col justify-between p-3 rounded-lg border text-left transition-all duration-300 ${
                      activePlot === "B1" 
                        ? "border-rose-500 bg-rose-500/20 shadow-lg" 
                        : "border-slate-800 bg-slate-950/70 hover:bg-slate-950"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-slate-500">B1 - Secteur Sud</span>
                    <div className="font-bold text-xs text-rose-500 flex items-center justify-between mt-1">
                      <span>Manioc</span>
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 animate-pulse" />
                    </div>
                  </button>

                  {/* Plot B2 */}
                  <button 
                    onClick={() => selectPlot("B2")}
                    className={`relative flex flex-col justify-between p-3 rounded-lg border text-left transition-all duration-300 ${
                      activePlot === "B2" 
                        ? "border-orange-500 bg-orange-500/20 shadow-lg" 
                        : "border-slate-800 bg-slate-950/70 hover:bg-slate-950"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-slate-500">B2 - Secteur Ouest</span>
                    <div className="font-bold text-xs text-orange-400 flex items-center justify-between mt-1">
                      <span>Cacao</span>
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    </div>
                  </button>

                  {/* Animated drone overlay marker */}
                  <div 
                    className="absolute z-10 transition-all duration-1000 ease-in-out pointer-events-none flex items-center justify-center p-1.5 rounded-full bg-slate-950 border border-emerald-400 shadow-2xl"
                    style={{
                      top: activePlot === "A1" || activePlot === "A2" ? "25%" : "70%",
                      left: activePlot === "A1" || activePlot === "B1" ? "25%" : "75%",
                      transform: "translate(-50%, -50%)"
                    }}
                  >
                    <Compass className={`h-5 w-5 text-emerald-400 ${droneFlying ? "animate-spin" : "animate-pulse"}`} />
                  </div>

                </div>

                {/* Drone Status Indicator */}
                <div className={`p-3 rounded-lg border text-xs font-mono flex items-center gap-2 ${droneFlying ? "bg-[#2563eb]/10 border-[#2563eb]/20 text-[#2563eb]" : "bg-[#059669]/10 border-[#059669]/20 text-[#059669]"}`}>
                  {droneFlying ? (
                    <>
                      <Compass className="h-4 w-4 animate-spin shrink-0" />
                      <span>Vol programmé en cours vers la parcelle {activePlot}... Extraction des images...</span>
                    </>
                  ) : (
                    <>
                      <Check className="h-4 w-4 shrink-0" />
                      <span>Drone positionné sur {activePlot} ({currentPlotInfo.crop}). Prêt pour le scan IA !</span>
                    </>
                  )}
                </div>
              </div>

              {/* Crop Diagnostic inputs Card */}
              <div className="rounded-lg border border-[#e2e8f0] bg-slate-50 p-5 space-y-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-[#2563eb]" />
                  <h3 className="font-display font-bold text-[#0f172a] text-sm">2. Échantillon de Culture</h3>
                </div>

                <div className="text-xs text-slate-500">
                  Sélectionnez un échantillon de feuille ou téléversez une image de culture pour déclencher un diagnostic phytosanitaire par ordinateur :
                </div>

                {/* Samples list */}
                <div className="grid grid-cols-4 gap-2">
                  {PRESET_SAMPLES.map((sample) => (
                    <button
                      key={sample.id}
                      onClick={() => {
                        setSelectedSample(sample);
                        handleResetCustomImage();
                        handleRunAnalysis(sample);
                      }}
                      className={`relative aspect-square overflow-hidden rounded-lg border transition-all ${
                        selectedSample.id === sample.id && !customImage
                          ? "border-[#059669] ring-2 ring-[#059669]/20 scale-102"
                          : "border-[#e2e8f0] opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img 
                        src={sample.image} 
                        alt={sample.name}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-slate-950/50 flex items-end p-1 text-[8px] font-bold text-white">
                        <span className="truncate">{sample.cropType}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Custom Uploader & Notes */}
                <div className="border border-dashed border-[#e2e8f0] rounded-lg p-4 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600">Ou téléverser votre propre photo :</span>
                    {customImage && (
                      <button 
                        onClick={handleResetCustomImage}
                        className="text-[10px] text-rose-600 hover:underline flex items-center gap-1"
                      >
                        <RotateCcw className="h-3 w-3" /> Effacer
                      </button>
                    )}
                  </div>

                  <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef} 
                    onChange={handleImageUpload} 
                    className="hidden" 
                  />

                  {customImage ? (
                    <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-[#e2e8f0] bg-slate-50">
                      <img 
                        src={customImage} 
                        alt="Photo personnalisée" 
                        className="h-full w-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-2 left-2 bg-slate-900/95 px-2 py-1 rounded text-[10px] text-emerald-400 border border-emerald-500/20">
                        {uploadedFileName || "Photo importée"}
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={triggerFileInput}
                      className="flex flex-col items-center justify-center w-full py-5 border border-dashed border-[#e2e8f0] rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group"
                    >
                      <Upload className="h-5 w-5 text-slate-400 group-hover:text-[#059669] mb-1" />
                      <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-800">Sélectionner ou glisser une photo</span>
                      <span className="text-[9px] text-slate-400 mt-0.5">PNG, JPG, JPEG</span>
                    </button>
                  )}

                  {/* Observations text field */}
                  <div className="space-y-1">
                    <label htmlFor="notes" className="text-[9px] text-slate-400 font-bold uppercase block">Notes ou observations (Optionnel) :</label>
                    <textarea 
                      id="notes"
                      rows={2}
                      placeholder="Ex: Taches observées après de fortes pluies..."
                      value={customImage ? customNotes : selectedSample.notes}
                      onChange={(e) => {
                        if (customImage) {
                          setCustomNotes(e.target.value);
                        } else {
                          setSelectedSample({
                            ...selectedSample,
                            notes: e.target.value
                          });
                        }
                      }}
                      className="w-full text-xs bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 text-slate-950 placeholder-slate-400 focus:outline-none focus:border-[#059669] focus:ring-1 focus:ring-[#059669]"
                    />
                  </div>
                </div>

                <button
                  onClick={() => handleRunAnalysis(customImage ? null : selectedSample, !!customImage)}
                  disabled={isAnalyzing || droneFlying}
                  className="w-full inline-flex items-center justify-center rounded-lg bg-[#059669] py-3 text-sm font-semibold text-white shadow hover:bg-[#047857] transition-all cursor-pointer disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <>
                      <Cpu className="h-4 w-4 animate-spin mr-2" />
                      Analyse IA AgriVision en cours...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Lancer l'Analyse Diagnostique par IA
                    </>
                  )}
                </button>

              </div>

            </div>

            {/* RIGHT COLUMN: RE-RENDERED DIAGNOSIS CARD FROM GEMINI (7 COLS) */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#e2e8f0] bg-white shadow-sm overflow-hidden h-full flex flex-col">
                
                {/* Header of results panel */}
                <div className="border-b border-[#e2e8f0] bg-slate-50 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Activity className="h-5 w-5 text-[#2563eb]" />
                    <h3 className="font-display font-bold text-[#0f172a]">Rapport d'Analyse AgriVision IA</h3>
                  </div>
                  <span className="text-[10px] font-mono rounded bg-[#2563eb]/10 px-2.5 py-0.5 text-[#2563eb] border border-[#2563eb]/20">
                    Moteur: Gemini 2.5 Flash
                  </span>
                </div>

                {/* Main panel content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    {isAnalyzing ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-20 text-center space-y-4 flex-1 animate-pulse"
                      >
                        <div className="relative">
                          <div className="h-12 w-12 rounded-full border-2 border-dashed border-[#2563eb] animate-spin"></div>
                          <Cpu className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 text-[#2563eb]" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-[#0f172a] font-mono uppercase tracking-wider">Chargement des données de télémétrie...</p>
                          <p className="text-xs text-slate-400">Analyse de la chlorophylle, des nécrophoses foliaires et calcul d'indice...</p>
                        </div>
                      </motion.div>
                    ) : diagnosis ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6 flex-1"
                      >
                        {/* Summary Block */}
                        <div className="grid gap-4 sm:grid-cols-2">
                          
                          {/* Disease Box */}
                          <div className={`p-4 rounded-lg border ${getSeverityStyle(diagnosis.statusColor).bg} space-y-1`}>
                            <p className="text-[8px] uppercase tracking-wider font-bold text-slate-500 font-mono">Maladie Détectée</p>
                            <h4 className="text-lg font-extrabold text-slate-900 flex items-center gap-1.5 flex-wrap">
                              {diagnosis.diseaseDetected}
                            </h4>
                            <p className="text-xs italic text-slate-600 font-semibold">Pathogène: {diagnosis.scientificName}</p>
                          </div>

                          {/* Stat Indices Box */}
                          <div className="p-4 rounded-lg border border-[#e2e8f0] bg-slate-50 space-y-3.5">
                            <div>
                              <div className="flex justify-between text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                                <span>Indice de Gravité</span>
                                <span className={diagnosis.severityIndex > 60 ? "text-rose-600" : diagnosis.severityIndex > 30 ? "text-amber-600" : "text-[#059669]"}>
                                  {diagnosis.severityIndex}% ({getSeverityStyle(diagnosis.statusColor).text})
                                </span>
                              </div>
                              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full ${getSeverityStyle(diagnosis.statusColor).bar}`} style={{ width: `${diagnosis.severityIndex}%` }}></div>
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                                <span>Confiance Diagnostic IA</span>
                                <span className="text-[#2563eb]">{diagnosis.confidence}%</span>
                              </div>
                              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-[#2563eb]" style={{ width: `${diagnosis.confidence}%` }}></div>
                              </div>
                            </div>
                          </div>

                        </div>

                        {/* General Description Summary */}
                        <div className="space-y-1.5">
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Résumé Phyto-Clinique</span>
                          <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-[#e2e8f0]">
                            {diagnosis.summary}
                          </p>
                        </div>

                        {/* Two Columns: Causes & Recommendations */}
                        <div className="grid gap-5 sm:grid-cols-2">
                          
                          <div className="space-y-2">
                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Facteurs et Causes Probables</span>
                            <ul className="space-y-2 text-xs text-slate-600">
                              {diagnosis.probableCauses.map((cause, i) => (
                                <li key={i} className="flex gap-2">
                                  <span className="text-rose-500 shrink-0 select-none">•</span>
                                  <span>{cause}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-2">
                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Recommandations Biologiques IRAD</span>
                            <ul className="space-y-2 text-xs text-slate-600">
                              {diagnosis.recommendations.map((rec, i) => (
                                <li key={i} className="flex gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" />
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                        </div>

                        {/* Actions drone section */}
                        <div className="grid gap-4 sm:grid-cols-2 border-t border-[#e2e8f0] pt-4 text-xs font-mono">
                          <div className="p-3 bg-slate-50 rounded-lg border border-[#e2e8f0]">
                            <span className="text-[8px] text-slate-400 uppercase font-bold">Mission Drone AgriVision</span>
                            <p className="text-[#2563eb] font-semibold mt-1">{diagnosis.droneAction}</p>
                          </div>
                          <div className="p-3 bg-slate-50 rounded-lg border border-[#e2e8f0]">
                            <span className="text-[8px] text-slate-400 uppercase font-bold">Impact Rendement Estimé</span>
                            <p className="text-rose-600 font-semibold mt-1">{diagnosis.yieldImpact}</p>
                          </div>
                        </div>

                      </motion.div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-20 text-center text-slate-400 flex-1">
                        <Compass className="h-8 w-8 text-slate-300 mb-2 animate-bounce" />
                        <p className="text-xs font-bold text-slate-700">En attente d'acquisition de données...</p>
                        <p className="text-xs text-slate-400">Choisissez un échantillon ou téléversez un fichier à gauche.</p>
                      </div>
                    )}
                  </AnimatePresence>

                  {/* Warning disclaimer inside the simulated app */}
                  <div className="mt-6 border-t border-[#e2e8f0] pt-4 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Info className="h-3.5 w-3.5 text-slate-400" />
                      <span>Données agronomiques adaptées aux sols d'Afrique Centrale.</span>
                    </span>
                    {diagnosis?.isSimulated && (
                      <span className="text-amber-600 font-mono text-[9px] font-bold">MODE SIMULATION ACTIF</span>
                    )}
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* BENCHMARK / JURY METRICS SECTION */}
      <section className="py-20 bg-[#f8fafc] border-y border-[#e2e8f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-10 md:grid-cols-4 text-center">
            
            <div className="p-6 rounded-lg bg-white border border-[#e2e8f0] shadow-sm">
              <Compass className="h-6 w-6 text-[#059669] mx-auto mb-3" />
              <p className="text-3xl font-extrabold text-[#0f172a]">98.4%</p>
              <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">Précision Diagnostique</p>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">Entraîné sur plus de 15 000 images de cultures locales.</p>
            </div>

            <div className="p-6 rounded-lg bg-white border border-[#e2e8f0] shadow-sm">
              <Droplet className="h-6 w-6 text-[#2563eb] mx-auto mb-3" />
              <p className="text-3xl font-extrabold text-[#0f172a]">30 min</p>
              <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">Survol & Scan d'un Hectare</p>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">Rapport disponible directement sur smartphone.</p>
            </div>

            <div className="p-6 rounded-lg bg-white border border-[#e2e8f0] shadow-sm">
              <TrendingUp className="h-6 w-6 text-[#059669] mx-auto mb-3" />
              <p className="text-3xl font-extrabold text-[#0f172a]">+350k FCFA</p>
              <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">Gain Moyen estimé/Ha</p>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">Par réduction des pertes et économie d'intrants.</p>
            </div>

            <div className="p-6 rounded-lg bg-white border border-[#e2e8f0] shadow-sm">
              <Cpu className="h-6 w-6 text-[#2563eb] mx-auto mb-3" />
              <p className="text-3xl font-extrabold text-[#0f172a]">100%</p>
              <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">Souveraineté Technologique</p>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">Code source, hébergement et R&D 100% Cameroun.</p>
            </div>

          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="temoignages" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#2563eb] font-mono">Témoignages du Terrain</h2>
            <p className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Ils font confiance à AgriVision IA
            </p>
            <p className="text-slate-500 text-sm">
              Découvrez comment les coopératives et agriculteurs locaux intègrent déjà la technologie de drone et d'IA dans leur quotidien.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="flex flex-col justify-between rounded-lg bg-white p-6 border border-[#e2e8f0] shadow-sm relative">
                <span className="text-5xl text-[#059669]/10 absolute top-4 right-6 font-serif select-none pointer-events-none">&ldquo;</span>
                <p className="text-slate-600 italic leading-relaxed text-xs relative z-10">
                  {t.quote}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="h-10 w-10 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-950">{t.name}</h4>
                    <p className="text-[10px] text-slate-500">{t.role}</p>
                    <p className="text-[9px] text-[#059669] font-bold uppercase tracking-wider">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT / LEAD FORM CAPTURE SECTION */}
      <section id="contact" className="py-20 bg-[#f8fafc] relative overflow-hidden border-t border-[#e2e8f0]">
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Column info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb] font-mono">Inscrivez votre Exploitation</span>
              
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Demandez un Audit Gratuit de vos Cultures
              </h2>

              <p className="text-slate-600 leading-relaxed text-sm">
                Coopératives, grands exploitants ou petits producteurs : nous déployons nos drones pour un vol de démonstration initial et vous fournissons gratuitement votre premier rapport de santé parcellaire par IA.
              </p>

              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#059669]/10 text-[#059669] shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <p><strong>Premier survol de 1 Ha offert</strong> incluant la modélisation NDVI.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#059669]/10 text-[#059669] shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <p><strong>Rapport Phyto-pathologique complet</strong> sous 24h.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#059669]/10 text-[#059669] shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <p><strong>Session de conseil agronomique de 30 minutes</strong> avec nos ingénieurs.</p>
                </div>
              </div>

              {/* Certification note */}
              <div className="p-4 rounded-lg bg-white border border-[#e2e8f0] flex items-center gap-3.5">
                <div className="text-xl">🥇</div>
                <div className="text-xs text-slate-500">
                  <p className="font-bold text-slate-950">Projet Lauréat Régional 2026</p>
                  <p>Sélection officielle pour la finale nationale des TIC du Ministère des Postes et Télécommunications.</p>
                </div>
              </div>
            </div>

            {/* Right Column form or success state */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 sm:p-8 shadow-sm">
                
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      onSubmit={handleFormSubmit} 
                      className="space-y-4 font-sans"
                    >
                      <div className="border-b border-slate-100 pb-3 mb-4">
                        <h3 className="font-display text-lg font-bold text-slate-950">Demande d'Audit Phyto-Drone</h3>
                        <p className="text-xs text-slate-500 mt-1">Tous les champs marqués d'une étoile (*) sont obligatoires.</p>
                      </div>
                      
                      <div className="grid gap-4 sm:grid-cols-2">
                        {/* Full Name */}
                        <div className="space-y-1.5">
                          <label htmlFor="fullName" className="text-xs font-semibold text-slate-700 flex items-center justify-between">
                            <span>Nom & Prénom <span className="text-rose-500">*</span></span>
                            {formErrors.fullName && <span className="text-[10px] text-rose-500 font-medium">{formErrors.fullName}</span>}
                          </label>
                          <input 
                            id="fullName"
                            type="text" 
                            placeholder="Ex: Amadou Paul"
                            value={formData.fullName}
                            onChange={(e) => handleFormInputChange("fullName", e.target.value)}
                            className={`w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 transition-colors ${
                              formErrors.fullName 
                                ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500 bg-rose-50/10" 
                                : "border-[#e2e8f0] focus:border-[#2563eb] focus:ring-[#2563eb] bg-white"
                            }`}
                          />
                        </div>

                        {/* Org Name */}
                        <div className="space-y-1.5">
                          <label htmlFor="orgName" className="text-xs font-semibold text-slate-700">Exploitation / Coopérative <span className="text-slate-400">(Optionnel)</span></label>
                          <input 
                            id="orgName"
                            type="text" 
                            placeholder="Ex: Coopérative COOP-AGRI"
                            value={formData.orgName}
                            onChange={(e) => handleFormInputChange("orgName", e.target.value)}
                            className="w-full rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        {/* Region */}
                        <div className="space-y-1.5">
                          <label htmlFor="region" className="text-xs font-semibold text-slate-700">Région du Cameroun</label>
                          <select 
                            id="region"
                            value={formData.region}
                            onChange={(e) => handleFormInputChange("region", e.target.value)}
                            className="w-full rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                          >
                            <option value="Centre">Centre</option>
                            <option value="Littoral">Littoral</option>
                            <option value="Ouest">Ouest</option>
                            <option value="Sud-Ouest">Sud-Ouest</option>
                            <option value="Nord-Ouest">Nord-Ouest</option>
                            <option value="Est">Est</option>
                            <option value="Adamaoua">Adamaoua</option>
                            <option value="Nord">Nord</option>
                            <option value="Extrême-Nord">Extrême-Nord</option>
                            <option value="Sud">Sud</option>
                          </select>
                        </div>

                        {/* Crop Interest */}
                        <div className="space-y-1.5">
                          <label htmlFor="cropInterest" className="text-xs font-semibold text-slate-700">Culture Principale</label>
                          <select 
                            id="cropInterest"
                            value={formData.cropInterest}
                            onChange={(e) => handleFormInputChange("cropInterest", e.target.value)}
                            className="w-full rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                          >
                            <option value="Cacao">Cacao</option>
                            <option value="Manioc">Manioc</option>
                            <option value="Caféier">Caféier</option>
                            <option value="Maïs">Maïs</option>
                            <option value="Bananier Plantain">Bananier Plantain</option>
                            <option value="Maraîcher">Maraîcher</option>
                            <option value="Autre">Autre</option>
                          </select>
                        </div>

                        {/* Farm Size */}
                        <div className="space-y-1.5">
                          <label htmlFor="farmSize" className="text-xs font-semibold text-slate-700">Superficie (Ha)</label>
                          <select 
                            id="farmSize"
                            value={formData.farmSize}
                            onChange={(e) => handleFormInputChange("farmSize", e.target.value)}
                            className="w-full rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                          >
                            <option value="Moins de 1 Ha">Moins de 1 Ha</option>
                            <option value="1 à 5 Ha">1 à 5 Ha</option>
                            <option value="5 à 20 Ha">5 à 20 Ha</option>
                            <option value="20 à 100 Ha">20 à 100 Ha</option>
                            <option value="Plus de 100 Ha">Plus de 100 Ha</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {/* Phone */}
                        <div className="space-y-1.5">
                          <label htmlFor="phone" className="text-xs font-semibold text-slate-700 flex items-center justify-between">
                            <span>Téléphone <span className="text-rose-500">*</span></span>
                            {formErrors.phone && <span className="text-[10px] text-rose-500 font-medium">Requis</span>}
                          </label>
                          <input 
                            id="phone"
                            type="tel" 
                            placeholder="Ex: 699123456"
                            value={formData.phone}
                            onChange={(e) => handleFormInputChange("phone", e.target.value)}
                            className={`w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 transition-colors ${
                              formErrors.phone 
                                ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500 bg-rose-50/10" 
                                : "border-[#e2e8f0] focus:border-[#2563eb] focus:ring-[#2563eb] bg-white"
                            }`}
                          />
                          {formErrors.phone && (
                            <p className="text-[10px] text-rose-600 font-medium leading-tight mt-1">
                              {formErrors.phone}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div className="space-y-1.5">
                          <label htmlFor="email" className="text-xs font-semibold text-slate-700 flex items-center justify-between">
                            <span>Adresse Email <span className="text-slate-400">(Optionnel)</span></span>
                            {formErrors.email && <span className="text-[10px] text-rose-500 font-medium">{formErrors.email}</span>}
                          </label>
                          <input 
                            id="email"
                            type="email" 
                            placeholder="Ex: amadou@paul.com"
                            value={formData.email}
                            onChange={(e) => handleFormInputChange("email", e.target.value)}
                            className={`w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 transition-colors ${
                              formErrors.email 
                                ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500 bg-rose-50/10" 
                                : "border-[#e2e8f0] focus:border-[#2563eb] focus:ring-[#2563eb] bg-white"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Message details */}
                      <div className="space-y-1.5">
                        <label htmlFor="message" className="text-xs font-semibold text-slate-700">Détails sur votre plantation (Superficie exacte, historique de maladies, etc.)</label>
                        <textarea 
                          id="message"
                          rows={3}
                          placeholder="Ex: Ma parcelle de cacao présente régulièrement des taches sombres sur les cabosses..."
                          value={formData.message}
                          onChange={(e) => handleFormInputChange("message", e.target.value)}
                          className="w-full rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                        />
                      </div>

                      {/* Newsletter subscription checkbox */}
                      <div className="rounded-lg border border-[#e2e8f0] bg-slate-50 p-3.5">
                        <label className="flex items-start gap-3 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={formData.newsletterSubscribe}
                            onChange={(e) => handleFormInputChange("newsletterSubscribe", e.target.checked)}
                            className="h-4 w-4 mt-0.5 rounded border-slate-300 text-[#059669] focus:ring-[#059669]"
                          />
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-slate-800 block">S'abonner aux bulletins d'information</span>
                            <span className="text-[11px] text-slate-500 leading-relaxed block">
                              Je souhaite m'abonner à la newsletter d'AgriVision IA pour recevoir des conseils de traitement agronomique, des alertes de maladies régionales et des guides pratiques.
                            </span>
                          </div>
                        </label>
                      </div>

                      {/* Submit button */}
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center rounded-lg bg-[#059669] hover:bg-[#047857] py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 cursor-pointer hover:shadow-md hover:translate-y-[-1px]"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Envoyer ma demande & Générer mon billet d'audit
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="space-y-6 font-sans text-center"
                    >
                      {/* Success Badge */}
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 border border-emerald-300">
                        <Check className="h-6 w-6 animate-bounce" />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-extrabold text-slate-900">Demande Enregistrée avec Succès !</h3>
                        <p className="text-slate-500 text-xs max-w-lg mx-auto">
                          Merci <strong>{formData.fullName}</strong>. Votre dossier a été validé sous le numéro unique ci-dessous. Un agent AgriVision IA pour la région du <strong>{formData.region}</strong> vous recontactera sous 24 heures au <strong>{formData.phone}</strong>.
                        </p>
                      </div>

                      {/* VIP TICKET LAYOUT */}
                      <div className="relative mx-auto max-w-md overflow-hidden rounded-xl border border-[#059669]/30 bg-slate-950 text-white shadow-xl text-left font-mono">
                        {/* Corner decorative circles representing punched ticket slots */}
                        <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-r border-[#059669]/30 z-10"></div>
                        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-l border-[#059669]/30 z-10"></div>

                        {/* Top Ticket Header */}
                        <div className="bg-[#059669] px-6 py-4 border-b border-dashed border-emerald-800">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-100">AgriVision IA</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-emerald-500/30 animate-pulse">
                              VOL CONFIRMÉ
                            </span>
                          </div>
                          <h4 className="text-sm font-extrabold mt-1 text-white uppercase tracking-tight font-display">
                            BILLET D'AUDIT TECHNIQUE VIP
                          </h4>
                        </div>

                        {/* Ticket Content */}
                        <div className="p-6 space-y-4 text-xs">
                          <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                            <div>
                              <span className="text-[8px] uppercase text-slate-500 tracking-wider block">ID Billet</span>
                              <span className="font-bold text-emerald-400">AV-2026-{Math.floor(10000 + Math.random() * 90000)}</span>
                            </div>
                            <div>
                              <span className="text-[8px] uppercase text-slate-500 tracking-wider block">Titulaire</span>
                              <span className="font-bold text-slate-100 truncate block">{formData.fullName}</span>
                            </div>
                            <div>
                              <span className="text-[8px] uppercase text-slate-500 tracking-wider block">Région cible</span>
                              <span className="font-bold text-slate-100">{formData.region}</span>
                            </div>
                            <div>
                              <span className="text-[8px] uppercase text-slate-500 tracking-wider block">Culture principale</span>
                              <span className="font-bold text-slate-100">{formData.cropInterest}</span>
                            </div>
                            <div>
                              <span className="text-[8px] uppercase text-slate-500 tracking-wider block">Superficie</span>
                              <span className="font-bold text-slate-100">{formData.farmSize || "1 à 5 Ha"}</span>
                            </div>
                            <div>
                              <span className="text-[8px] uppercase text-slate-500 tracking-wider block">Date d'enregistrement</span>
                              <span className="font-bold text-slate-100">02 Juillet 2026</span>
                            </div>
                          </div>

                          {/* Statut check box indicator representing a physical ticket status */}
                          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                            <div className="flex items-center gap-2">
                              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                              <span className="text-slate-300">Statut de planification :</span>
                            </div>
                            <span className="font-bold text-emerald-400">Prioritaire (Sélection TIC 2026)</span>
                          </div>

                          {/* Visual pseudo-barcode representation */}
                          <div className="pt-2 flex flex-col items-center justify-center border-t border-slate-800/80 gap-1 select-none">
                            <span className="text-[10px] tracking-[6px] text-slate-400 font-sans font-normal">
                              ||||| | ||| |||| | ||| |||| |
                            </span>
                            <span className="text-[8px] text-slate-500 uppercase tracking-widest">
                              * AGRIVISION-TIC-2026 *
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Download section with dynamically structured text file content */}
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 max-w-md mx-auto flex items-center justify-between gap-3 text-left">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded bg-slate-900 text-white font-mono font-bold text-xs uppercase shadow-sm">
                            TXT
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900 leading-tight">Billet_Validation_AgriVision.txt</p>
                            <p className="text-[10px] text-slate-500">Document d'invitation officielle pour l'audit</p>
                          </div>
                        </div>
                        <a 
                          href={`data:text/plain;charset=utf-8,${encodeURIComponent(
`==================================================
       AGRIVISION IA - BILLET D'AUDIT TECHNIQUE
        PROJET LAURÉAT NATIONAL - CONCOURS TIC 2026
==================================================

Numéro Unique : AV-2026-${Math.floor(10000 + Math.random() * 90000)}
Date de création : 02 Juillet 2026

DÉTAILS DE L'EXPLOITATION ENREGISTRÉE :
--------------------------------------------------
Titulaire : ${formData.fullName}
Exploitation : ${formData.orgName || "Non spécifié"}
Région cible : ${formData.region} (Cameroun)
Culture principale : ${formData.cropInterest}
Superficie déclarée : ${formData.farmSize || "1 à 5 Ha"}
Téléphone de contact : ${formData.phone}
Email : ${formData.email || "Non spécifié"}
Abonné à la newsletter : ${formData.newsletterSubscribe ? "OUI" : "NON"}

STATUT DE LA PLANIFICATION :
--------------------------------------------------
Statut actuel : PRIORITAIRE (Sélection officielle du Jury)
Délai estimé : Contact téléphonique sous 24 heures.

Un conseiller d'AgriVision IA va vous recontacter
pour valider le plan de vol de notre drone et lancer
votre diagnostic de rendement de manière autonome.

==================================================
  AGRIVISION IA - SOUVERAINETÉ & RÉSILIENCE CAMEROUN
==================================================`
                          )}`} 
                          download={`AgriVision_Billet_Audit_${formData.fullName.replace(/\s+/g, "_")}.txt`}
                          className="inline-flex items-center justify-center rounded-lg bg-emerald-600 hover:bg-emerald-700 p-2 text-white shadow-sm transition-colors"
                          title="Télécharger mon billet d'audit VIP"
                        >
                          <Download className="h-4 w-4" />
                        </a>
                      </div>

                      <div className="flex justify-center gap-4">
                        <button 
                          onClick={() => setFormSubmitted(false)}
                          className="text-xs text-slate-500 hover:text-emerald-600 hover:underline flex items-center gap-1 mt-2 cursor-pointer"
                        >
                          <RotateCcw className="h-3 w-3" /> Retourner au formulaire
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-white/5 font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-8">
            
            {/* Footer Logo info */}
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <Leaf className="h-4 w-4" />
                </div>
                <span className="font-display text-lg font-bold text-white">AgriVision IA</span>
              </div>
              <p className="text-xs text-slate-500 max-w-sm">
                Première plateforme intelligente d'analyse agronomique par drones et deep-learning pour la résilience et la souveraineté alimentaire au Cameroun.
              </p>
            </div>

            {/* Footer Nav Links */}
            <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-slate-400">
              <a href="#services" className="hover:text-emerald-400 transition-colors">Services</a>
              <a href="#fonctionnement" className="hover:text-emerald-400 transition-colors">Comment ça marche</a>
              <a href="#simulateur" className="hover:text-emerald-400 transition-colors">Simulateur & IA</a>
              <a href="#temoignages" className="hover:text-emerald-400 transition-colors">Témoignages</a>
              <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
            </div>

          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-600">
            <p>
              &copy; 2026 AgriVision IA. Tous droits réservés. Développé pour le Concours TIC 2026.
            </p>
            <p className="flex items-center gap-1.5 font-mono">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              <span>Made with Pride in Yaoundé, Cameroun 🇨🇲</span>
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
