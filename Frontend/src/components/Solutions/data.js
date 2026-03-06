// data.js
export const solutionData = [
    {
        id: "mycotoxins",
        title: "MYCOTOXINS",
        subtitle: "STRESS CONTROL",
        iconName: "ShieldAlert",
        gradient: "from-blue-600 to-indigo-700",
        description: "Advanced sequestration of Aflatoxins and DON to safeguard livestock immunity."
    },
    {
        id: "intestinal-health",
        title: "INTESTINAL HEALTH",
        subtitle: "MEDICATION CONTROL",
        iconName: "Activity",
        gradient: "from-emerald-600 to-teal-700",
        description: "Optimizing the gut microbiome to improve FCR and reduce antibiotic reliance."
    },
    {
        id: "feed-attractants",
        title: "FEED",
        subtitle: "ATTRACTANTS",
        iconName: "Wheat",
        gradient: "from-amber-500 to-orange-600",
        description: "Enhancing palatability and intake through targeted sensory additives."
    },
    {
        id: "antibacterials",
        title: "ANTIBACTERIALS",
        subtitle: "DIGESTIVE AID",
        iconName: "ShieldCheck",
        gradient: "from-blue-500 to-cyan-600",
        description: "Precision control of pathogenic loads while strengthening the intestinal barrier."
    }
];

export const detailData = {
    "mycotoxins": {
        title: "Mycotoxin Sequestration & Stress Control",
        description: "Mycotoxins are silent killers—fungal metabolites that contaminate feed and devastate animal health. Our solutions focus on molecular sequestration, binding these toxins before they penetrate the bloodstream.",
        points: [
            "Advanced Adsorption: Utilizing high-affinity binders to trap Aflatoxins and DON.",
            "Organ Protection: Drastically reduces the metabolic load on the liver and kidneys.",
            "Immune Safeguard: Prevents immunosuppression that leads to secondary infections.",
            "Economic Security: Minimizes losses from poor growth rates and high mortality."
        ],
        products: ["MycoGuard", "ToxiShield", "UltraBind"]
    ,
        images: {
            right: "/mycotoxins-right.jpg",
        }
    },
    "intestinal-health": {
        title: "Intestinal Health & Microbiome Optimization",
        description: "The gut is the 'engine' of the animal. Our solutions stabilize the delicate microbiome, shifting the balance toward beneficial bacteria and away from pathogens like E. coli.",
        points: [
            "FCR Enhancement: Optimized nutrient absorption through increased villi height.",
            "Pathogen Exclusion: Naturally crowding out harmful bacteria to reduce antibiotic reliance.",
            "Barrier Integrity: Strengthening the gut wall to prevent Leaky Gut Syndrome.",
            "Stool Quality: Significant reduction in wet litter and digestive disorders."
        ],
        products: ["GutPlus", "BioBalance", "FloraStrong"]
    ,
        images: {
            right: "/intestinal-right.jpg",
        }
    },
    "feed-attractants": {
        title: "Feed Intake and Palatability",
        description: "Optimal feed intake is crucial for consumption of essential nutrients. Our attractants are precision-engineered to match sensory physiology, ensuring growth during dietary transitions.",
        points: [
            "Neuro-Stimulation: Triggers the brain's 'hunger' signals for immediate acceptance.",
            "Masking Agents: Neutralizes unpleasant odors from minerals or antibiotics.",
            "Weaning Success: Eases the critical transition from milk to solid feed.",
            "Digestive Priming: Stimulates enzyme secretion before the first bite is swallowed."
        ],
        products: ["Cibus", "Mellis", "Tasty Attract"]
    ,
        images: {
            right: "/feed-attractants-right.jpg",
        }
    },
    "antibacterials": {
        title: "Antibacterials & Digestive Aid",
        description: "Precision products that help control pathogens while supporting digestive function. We provide a clean 'canvas' for the gut to work efficiently without harsh drug residues.",
        points: [
            "Pathogen Control: Directly inhibits Clostridium and other gram-positive pathogens.",
            "Acidification: Lowers gastrointestinal pH to optimize protein digestion.",
            "Vaccine Synergy: Supports baseline health so vaccination strategies are more effective.",
            "Residue Free: Powerful antibacterial effect without risk of antibiotic residues."
        ],
        products: ["BactiControl", "DigestPro", "AcidSafe"]
    ,
        images: {
            right: "/antibacterials-right.png",
        }
    }
};