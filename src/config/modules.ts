/**
 * Configuration des modules du Semestre 1 (L1 Informatique)
 * Structure extensible pour faciliter l'ajout de S2, L2, L3 plus tard
 */

export type EvaluationType = 'td_examen' | 'td_examen_tp' | 'note_directe';

export interface Module {
  id: string;
  name: string;
  coefficient: number;
  evaluationType?: EvaluationType; // Par défaut: 'td_examen'
}

export interface Semester {
  id: string;
  name: string;
  modules: Module[];
}

/**
 * Modules du Semestre 1 - L1 Informatique
 */
export const SEMESTER_1_INFO: Semester = {
  id: 'S1_INFO',
  name: 'Semestre 1 - L1 Informatique',
  modules: [
    {
      id: 'ANALYSE_1',
      name: 'Analyse Mathématique 1',
      coefficient: 4,
    },
    {
      id: 'ASD_1',
      name: 'Algorithmique et Structures de Données 1',
      coefficient: 4,
    },
    {
      id: 'ALGEBRE_1',
      name: 'Algèbre 1',
      coefficient: 3,
    },
    {
      id: 'ARCHI',
      name: 'Architecture des Ordinateurs',
      coefficient: 3,
    },
    {
      id: 'MP',
      name: 'Mécanique du Point (MP)',
      coefficient: 2,
    },
    {
      id: 'LE',
      name: 'Langue Étrangère (LE)',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
    {
      id: 'TCE',
      name: 'Techniques de Communication et d\'Expression (TCE)',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
  ],
};

/**
 * Modules du Semestre 1 - Info Ing 1
 */
export const SEMESTER_1_INFO_ING: Semester = {
  id: 'S1_INFO_ING',
  name: 'Semestre 1 - Info Ing 1',
  modules: [
    {
      id: 'ANALYSE_1',
      name: 'Analyse Mathématique 1',
      coefficient: 3,
    },
    {
      id: 'ALGEBRE_1',
      name: 'Algèbre 1',
      coefficient: 3,
    },
    {
      id: 'ALGO1',
      name: 'Algorithmique & Programmation 1 (ALGO1)',
      coefficient: 5,
    },
    {
      id: 'ARCHI_ING',
      name: 'Structure des Machines / Architecture',
      coefficient: 4,
    },
    {
      id: 'ISE',
      name: 'Introduction aux Systèmes d\'Exploitation (ISE)',
      coefficient: 3,
    },
    {
      id: 'TCE',
      name: 'TCE',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
    {
      id: 'EF',
      name: 'Electronique Fondamentale (EF)',
      coefficient: 1,
      evaluationType: 'note_directe',
    }
  ],
};

/**
 * Modules du Semestre 1 - ST ING 1
 */
export const SEMESTER_1_ST_ING: Semester = {
  id: 'S1_ST_ING',
  name: 'Semestre 1 - ST ING 1',
  modules: [
    {
      id: 'ANALYSE_1_ST',
      name: 'Analyse 1',
      coefficient: 3,
    },
    {
      id: 'ALGEBRE_1_ST',
      name: 'Algèbre 1',
      coefficient: 2,
    },
    {
      id: 'PROBA_STAT',
      name: 'Probabilités & Statistiques',
      coefficient: 2,
    },
    {
      id: 'CHIMIE_1_ST',
      name: 'Chimie 1',
      coefficient: 4,
      evaluationType: 'td_examen_tp',
    },
    {
      id: 'PHYSIQUE_1_ST',
      name: 'Physique 1',
      coefficient: 4,
      evaluationType: 'td_examen_tp',
    },
    {
      id: 'STRM1',
      name: 'Structure des Machines (STRM1)',
      coefficient: 2,
      evaluationType: 'note_directe',
    },
    {
      id: 'DIM_ETHIQUE',
      name: 'Dimension éthique',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
    {
      id: 'METIERS_ING',
      name: 'Les métiers de l\'ingénieur',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
  ],
};

/**
 * Modules du Semestre 1 - ST LMD 1
 */
export const SEMESTER_1_ST_LMD: Semester = {
  id: 'S1_ST_LMD',
  name: 'Semestre 1 - ST LMD 1',
  modules: [
    {
      id: 'TP_PHY_1',
      name: 'TP Phy 1',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
    {
      id: 'TP_CHIMIE_1',
      name: 'TP Chimie 1',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
    {
      id: 'INFO_1',
      name: 'Info 1',
      coefficient: 2,
      evaluationType: 'note_directe',
    },
    {
      id: 'METIERS_ST',
      name: 'Les métiers en ST',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
    {
      id: 'PHY_1',
      name: 'Phy 1',
      coefficient: 3,
    },
    {
      id: 'CHIMIE_1',
      name: 'Chimie 1',
      coefficient: 3,
    },
    {
      id: 'analyse_1_st',
      name: 'Analyse 1',
      coefficient: 3,
    },
    {
      id: 'dimension_ethique_st',
      name: 'Dimension éthique',
      coefficient: 1,
      evaluationType: 'note_directe',
    },
    {
      id: 'Algebre_1_st',
      name: 'Algèbre 1',
      coefficient: 2,
      evaluationType: 'td_examen',
    },
  ],
};

/**
 * Structure des branches et spécialités
 */
export interface Branch {
  id: string;
  name: string;
  specialties: {
    id: string;
    name: string;
    semester: Semester;
  }[];
}

export const BRANCHES: Branch[] = [
  {
    id: 'info',
    name: 'Informatique',
    specialties: [
      { id: 'info_lmd', name: 'L1 Informatique (LMD)', semester: SEMESTER_1_INFO },
      { id: 'info_ing', name: 'Info Ing 1', semester: SEMESTER_1_INFO_ING },
    ],
  },
  {
    id: 'st',
    name: 'Sciences et Techniques (ST)',
    specialties: [
      { id: 'st_lmd', name: 'ST LMD 1', semester: SEMESTER_1_ST_LMD },
      { id: 'st_ing', name: 'ST ING 1', semester: SEMESTER_1_ST_ING },
    ],
  },
];

export type BranchId = typeof BRANCHES[number]['id'];
export type SpecialtyId = string;

/**
 * Structure des notes pour un module
 */
export interface ModuleGrades {
  examen?: number;
  td?: number;
  tp?: number;
  noteDirecte?: number; // Pour les modules avec note directe
}

/**
 * Calcule la moyenne d'un module selon son type d'évaluation
 */
export function calculateModuleAverage(
  grades: ModuleGrades,
  evaluationType: EvaluationType = 'td_examen'
): number | null {
  if (evaluationType === 'note_directe') {
    const note = grades.noteDirecte;
    if (note === undefined || note === null || isNaN(note)) {
      return null;
    }
    return note;
  }

  if (evaluationType === 'td_examen_tp') {
    const examen = grades.examen;
    const td = grades.td;
    const tp = grades.tp;

    // Les trois notes doivent être présentes
    if (examen === undefined || examen === null || isNaN(examen) ||
        td === undefined || td === null || isNaN(td) ||
        tp === undefined || tp === null || isNaN(tp)) {
      return null;
    }

    // Formule pour TD + Examen + TP (à ajuster selon les besoins)
    // Exemple: Examen * 0.5 + TD * 0.3 + TP * 0.2
    return examen * 0.6 + td * 0.2 + tp * 0.2;
  }

  // Par défaut: TD + Examen
  const examen = grades.examen;
  const td = grades.td;

  // Les deux notes doivent être présentes pour calculer la moyenne
  if (examen === undefined || examen === null || isNaN(examen) ||
      td === undefined || td === null || isNaN(td)) {
    return null;
  }

  return examen * 0.6 + td * 0.4;
}

/**
 * Fonction utilitaire pour calculer la moyenne pondérée du semestre
 */
export function calculateWeightedAverage(
  notes: Record<string, ModuleGrades>,
  modules: Module[]
): number {
  let totalPoints = 0;
  let totalCoefficients = 0;

  modules.forEach((module) => {
    const moduleGrades = notes[module.id];
    if (moduleGrades) {
      const evaluationType = module.evaluationType || 'td_examen';
      const moduleAverage = calculateModuleAverage(moduleGrades, evaluationType);
      if (moduleAverage !== null) {
        totalPoints += moduleAverage * module.coefficient;
        totalCoefficients += module.coefficient;
      }
    }
  });

  if (totalCoefficients === 0) {
    return 0;
  }

  return totalPoints / totalCoefficients;
}

/**
 * Fonction pour déterminer le statut (Admis/Ajourné)
 */
export function getStatus(average: number): {
  status: 'Admis' | 'Ajourné';
  color: string;
} {
  if (average >= 10) {
    return { status: 'Admis', color: 'text-green-600' };
  }
  return { status: 'Ajourné', color: 'text-red-600' };
}

