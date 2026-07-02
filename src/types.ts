export interface CropSample {
  id: string;
  name: string;
  cropType: string;
  image: string;
  description: string;
  notes: string;
}

export interface DiagnosisResult {
  diseaseDetected: string;
  scientificName: string;
  confidence: number;
  severityIndex: number;
  statusColor: 'green' | 'yellow' | 'orange' | 'red' | string;
  summary: string;
  probableCauses: string[];
  recommendations: string[];
  droneAction: string;
  yieldImpact: string;
  isSimulated?: boolean;
  message?: string;
}

export const PRESET_SAMPLES: CropSample[] = [
  {
    id: "manioc-mosaic",
    name: "Manioc - Échantillon M12 (Mosaïque)",
    cropType: "Manioc",
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=600",
    description: "Feuilles fortement plissées avec des taches de décoloration verte et jaune vif caractéristiques.",
    notes: "Parcelle B, secteur d'ombrage humide. Observé sur plus de 15% des plants de la rangée."
  },
  {
    id: "cacao-rot",
    name: "Cacao - Cabosse C08 (Pourriture Brune)",
    cropType: "Cacao",
    image: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&q=80&w=600",
    description: "Tache brune foncée et humide s'étendant rapidement à partir du pédoncule de la cabosse.",
    notes: "Secteur forestier dense à forte humidité matinale. Risque de transmission rapide."
  },
  {
    id: "cafe-rust",
    name: "Café - Échantillon K03 (Rouille)",
    cropType: "Café",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600",
    description: "Taches poudreuses circulaires jaune-orangé sur la face inférieure des feuilles basses.",
    notes: "Variété Arabica locale. Défoliation précoce observée sur les rameaux inférieurs."
  },
  {
    id: "mais-healthy",
    name: "Maïs - Parcelle M01 (Saine)",
    cropType: "Maïs",
    image: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=600",
    description: "Feuillage bien vert, port dressé, excellente vigueur sans aucun signe visible d'infection.",
    notes: "Parcelle témoin avec système d'irrigation optimisé. Croissance dans les normes saisonnières."
  }
];

export interface Testimonial {
  name: string;
  role: string;
  location: string;
  image: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Elanga Jean-Pierre",
    role: "Président de la Coopérative COOP-AGRI",
    location: "Mbalmayo, Centre",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    quote: "Grâce à AgriVision IA, nous avons réduit nos pertes de cacao de près de 35% cette saison. L'IA a détecté la pourriture brune 2 semaines avant nos inspecteurs terrestres !"
  },
  {
    name: "Ngo Ndjock Marie-Thérèse",
    role: "Productrice de Manioc et Maïs",
    location: "Foumbot, Ouest",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
    quote: "Le drone scanne nos champs de manioc en quelques minutes. Pouvoir diagnostiquer la mosaïque sur mon téléphone en français et en pidgin est une révolution pour notre communauté."
  }
];

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  features: string[];
}
