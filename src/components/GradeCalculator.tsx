import { useState, useCallback } from 'react';
import { BRANCHES, calculateWeightedAverage, getStatus, calculateModuleAverage, type Module, type ModuleGrades, type SpecialtyId } from '../config/modules';

interface GradeCalculatorProps {
  specialtyId: SpecialtyId;
}

/**
 * Composant principal pour le calculateur de moyenne S1
 */
export default function GradeCalculator({ specialtyId }: GradeCalculatorProps) {
  const [notes, setNotes] = useState<Record<string, ModuleGrades>>({});

  // Récupère la spécialité actuelle depuis toutes les branches
  const currentSpecialtyData = BRANCHES
    .flatMap(branch => branch.specialties)
    .find(s => s.id === specialtyId);

  if (!currentSpecialtyData) {
    return <div>Spécialité non trouvée</div>;
  }

  const currentModules = currentSpecialtyData.semester.modules;

  /**
   * Met à jour la note d'un module
   */
  const handleNoteChange = useCallback((moduleId: string, type: 'examen' | 'td' | 'tp' | 'noteDirecte', value: string) => {
    const numValue = parseFloat(value);
    
    // Validation : valeur entre 0 et 20, ou champ vide
    if (value === '') {
      setNotes((prev) => {
        const newNotes = { ...prev };
        if (newNotes[moduleId]) {
          delete newNotes[moduleId][type];
          // Supprimer l'entrée du module si les deux notes sont vides
          if (!newNotes[moduleId].examen && !newNotes[moduleId].td) {
            delete newNotes[moduleId];
          }
        }
        return newNotes;
      });
      return;
    }

    if (!isNaN(numValue) && numValue >= 0 && numValue <= 20) {
      setNotes((prev) => ({
        ...prev,
        [moduleId]: {
          ...prev[moduleId],
          [type]: numValue,
        },
      }));
    }
  }, []);


  /**
   * Réinitialise toutes les notes
   */
  const handleReset = useCallback(() => {
    setNotes({});
  }, []);

  // Calcul de la moyenne pondérée
  const average = calculateWeightedAverage(notes, currentModules);
  const { status } = getStatus(average);

  // Vérifie si toutes les notes sont saisies selon le type d'évaluation
  const allNotesEntered = currentModules.every((module) => {
    const moduleGrades = notes[module.id];
    if (!moduleGrades) return false;
    
    const evaluationType = module.evaluationType || 'td_examen';
    
    if (evaluationType === 'note_directe') {
      return moduleGrades.noteDirecte !== undefined;
    }
    
    if (evaluationType === 'td_examen_tp') {
      return moduleGrades.examen !== undefined && 
             moduleGrades.td !== undefined && 
             moduleGrades.tp !== undefined;
    }
    
    // td_examen par défaut
    return moduleGrades.examen !== undefined && 
           moduleGrades.td !== undefined;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 via-indigo-900 to-slate-900 py-12 px-4 relative overflow-hidden">
      {/* Effets de fond animés améliorés */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        {/* Grille de fond subtile */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* En-tête moderne amélioré */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-block mb-6 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-2xl opacity-50 animate-pulse"></div>
            <div className="relative bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 p-1 rounded-full">
              <div className="bg-slate-900/90 backdrop-blur-sm rounded-full px-8 py-4 border border-white/10">
                <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-300 via-pink-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-2xl">
                  Calculateur de Moyenne S1
                </h1>
              </div>
            </div>
          </div>
          <p className="text-xl text-purple-100 font-medium mt-4 drop-shadow-lg">
            {currentSpecialtyData.name}
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            <div className="h-1 w-2 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
          </div>
        </div>

        {/* Carte principale avec glassmorphism amélioré */}
        <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 rounded-3xl shadow-2xl border border-white/20 p-6 md:p-10 mb-8 animate-slide-up overflow-hidden">
          {/* Effet de brillance subtil */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-1000"></div>
          {/* Liste des modules */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
              <h2 className="text-3xl font-bold text-white">
                Modules du Semestre 1
              </h2>
            </div>
            
            <div className="grid gap-4">
              {currentModules.map((module, index) => {
                const moduleGrades = notes[module.id] || {};
                const evaluationType = module.evaluationType || 'td_examen';
                const moduleAverage = calculateModuleAverage(moduleGrades, evaluationType);
                return (
                  <div
                    key={module.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <ModuleInput
                      module={module}
                      examenValue={moduleGrades.examen?.toString() || ''}
                      tdValue={moduleGrades.td?.toString() || ''}
                      tpValue={moduleGrades.tp?.toString() || ''}
                      noteDirecteValue={moduleGrades.noteDirecte?.toString() || ''}
                      moduleAverage={moduleAverage}
                      evaluationType={evaluationType}
                      onExamenChange={(value) => handleNoteChange(module.id, 'examen', value)}
                      onTdChange={(value) => handleNoteChange(module.id, 'td', value)}
                      onTpChange={(value) => handleNoteChange(module.id, 'tp', value)}
                      onNoteDirecteChange={(value) => handleNoteChange(module.id, 'noteDirecte', value)}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bouton Réinitialiser moderne amélioré */}
          <div className="flex justify-end mb-8 relative z-10">
            <button
              onClick={handleReset}
              className="group relative px-8 py-3 bg-gradient-to-r from-red-500 via-pink-500 to-red-500 rounded-xl font-semibold text-white shadow-lg hover:shadow-2xl hover:shadow-red-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              {/* Effet de brillance */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-5 h-5 transform group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Réinitialiser
              </span>
            </button>
          </div>

          {/* Résultat avec design moderne amélioré */}
          <div className="relative z-10">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 via-pink-600/30 to-blue-600/30 rounded-2xl blur-2xl animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-purple-500/25 via-pink-500/25 to-blue-500/25 backdrop-blur-xl rounded-2xl p-8 border border-white/40 shadow-2xl overflow-hidden">
              {/* Effet de brillance animé */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-purple-200 mb-2 uppercase tracking-wider">
                    Moyenne du Semestre
                  </p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-5xl md:text-6xl font-black text-white">
                      {average > 0 ? average.toFixed(2) : '--'}
                    </p>
                    <span className="text-2xl text-purple-300 font-bold">/ 20</span>
                  </div>
                </div>
                <div className="md:text-right">
                  <p className="text-sm font-semibold text-purple-200 mb-2 uppercase tracking-wider">
                    Statut
                  </p>
                  <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xl ${
                    average >= 10 
                      ? 'bg-green-500/20 text-green-300 border border-green-400/30' 
                      : average > 0
                      ? 'bg-red-500/20 text-red-300 border border-red-400/30'
                      : 'bg-gray-500/20 text-gray-300 border border-gray-400/30'
                  }`}>
                    {average > 0 ? (
                      <>
                        {average >= 10 ? (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        )}
                        {status}
                      </>
                    ) : (
                      '--'
                    )}
                  </div>
                </div>
              </div>
              
              {allNotesEntered && (
                <div className="mt-6 pt-6 border-t border-white/20">
                  <div className={`flex items-center gap-3 p-4 rounded-xl ${
                    average >= 10 
                      ? 'bg-green-500/10 border border-green-400/20' 
                      : 'bg-red-500/10 border border-red-400/20'
                  }`}>
                    {average >= 10 ? (
                      <>
                        <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <p className="text-green-300 font-semibold">
                          Toutes les notes ont été saisies. Félicitations pour votre travail !
                        </p>
                      </>
                    ) : (
                      <>
                        <svg className="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        <p className="text-red-300 font-semibold">
                          Toutes les notes ont été saisies. Bon courage pour la suite !
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Informations supplémentaires avec design moderne */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8 animate-slide-up animation-delay-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
            <h3 className="text-2xl font-bold text-white">
              Comment ça fonctionne ?
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 bg-purple-400 rounded-full"></div>
                <p className="text-purple-100 text-sm">
                  <span className="font-semibold text-white">Pour chaque module :</span><br />
                  Moyenne = Examen × 0.6 + TD × 0.4
                </p>
              </div>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 bg-pink-400 rounded-full"></div>
                <p className="text-purple-100 text-sm">
                  <span className="font-semibold text-white">Moyenne du semestre :</span><br />
                  Σ(moyenne_module × coefficient) / Σ(coefficient)
                </p>
              </div>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 bg-green-400 rounded-full"></div>
                <p className="text-purple-100 text-sm">
                  <span className="font-semibold text-white">Admis :</span> Moyenne ≥ 10/20
                </p>
              </div>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 bg-red-400 rounded-full"></div>
                <p className="text-purple-100 text-sm">
                  <span className="font-semibold text-white">Ajourné :</span> Moyenne &lt; 10/20
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Composant pour l'input d'un module
 */
interface ModuleInputProps {
  module: Module;
  examenValue: string;
  tdValue: string;
  tpValue: string;
  noteDirecteValue: string;
  moduleAverage: number | null;
  evaluationType: 'td_examen' | 'td_examen_tp' | 'note_directe';
  onExamenChange: (value: string) => void;
  onTdChange: (value: string) => void;
  onTpChange: (value: string) => void;
  onNoteDirecteChange: (value: string) => void;
}

function ModuleInput({ 
  module, 
  examenValue, 
  tdValue,
  tpValue,
  noteDirecteValue,
  moduleAverage,
  evaluationType,
  onExamenChange, 
  onTdChange,
  onTpChange,
  onNoteDirecteChange,
}: ModuleInputProps) {
  const handleExamenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onExamenChange(e.target.value);
  };

  const handleTdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onTdChange(e.target.value);
  };

  const handleTpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onTpChange(e.target.value);
  };

  const handleNoteDirecteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onNoteDirecteChange(e.target.value);
  };

  return (
    <div className="group relative backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border border-white/10 p-6 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-white/30 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1 overflow-hidden">
      {/* Effet de brillance au survol */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      <div className="flex flex-col gap-4">
        {/* En-tête du module */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
              {module.name}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-lg text-xs font-bold text-purple-200">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
                Coef. {module.coefficient}
              </span>
              {moduleAverage !== null && (
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${
                  moduleAverage >= 10
                    ? 'bg-green-500/20 border border-green-400/30 text-green-300'
                    : 'bg-red-500/20 border border-red-400/30 text-red-300'
                }`}>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  {moduleAverage.toFixed(2)}/20
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Champs de saisie selon le type d'évaluation */}
        {evaluationType === 'note_directe' ? (
          <div className="relative">
            <label 
              htmlFor={`${module.id}-note-directe`} 
              className="block text-xs font-semibold text-cyan-200 mb-2 uppercase tracking-wider"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                Note directe
              </span>
            </label>
            <div className="relative">
              <input
                id={`${module.id}-note-directe`}
                type="number"
                min="0"
                max="20"
                step="0.01"
                value={noteDirecteValue}
                onChange={handleNoteDirecteChange}
                placeholder="0.00"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-cyan-300/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 text-sm font-medium backdrop-blur-sm hover:bg-white/15"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-cyan-300/50 text-xs font-bold">
                /20
              </div>
            </div>
          </div>
        ) : evaluationType === 'td_examen_tp' ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="relative">
              <label 
                htmlFor={`${module.id}-examen`} 
                className="block text-xs font-semibold text-purple-200 mb-2 uppercase tracking-wider"
              >
                Examen (60%)
              </label>
              <div className="relative">
                <input
                  id={`${module.id}-examen`}
                  type="number"
                  min="0"
                  max="20"
                  step="0.01"
                  value={examenValue}
                  onChange={handleExamenChange}
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-sm font-medium backdrop-blur-sm hover:bg-white/15"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300/50 text-xs font-bold">
                  /20
                </div>
              </div>
            </div>
            <div className="relative">
              <label 
                htmlFor={`${module.id}-td`} 
                className="block text-xs font-semibold text-pink-200 mb-2 uppercase tracking-wider"
              >
                TD (20%)
              </label>
              <div className="relative">
                <input
                  id={`${module.id}-td`}
                  type="number"
                  min="0"
                  max="20"
                  step="0.01"
                  value={tdValue}
                  onChange={handleTdChange}
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-sm font-medium backdrop-blur-sm hover:bg-white/15"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-pink-300/50 text-xs font-bold">
                  /20
                </div>
              </div>
            </div>
            <div className="relative">
              <label 
                htmlFor={`${module.id}-tp`} 
                className="block text-xs font-semibold text-blue-200 mb-2 uppercase tracking-wider"
              >
                TP (20%)
              </label>
              <div className="relative">
                <input
                  id={`${module.id}-tp`}
                  type="number"
                  min="0"
                  max="20"
                  step="0.01"
                  value={tpValue}
                  onChange={handleTpChange}
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm font-medium backdrop-blur-sm hover:bg-white/15"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-300/50 text-xs font-bold">
                  /20
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <label 
                htmlFor={`${module.id}-examen`} 
                className="block text-xs font-semibold text-purple-200 mb-2 uppercase tracking-wider"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  Examen (60%)
                </span>
              </label>
              <div className="relative">
                <input
                  id={`${module.id}-examen`}
                  type="number"
                  min="0"
                  max="20"
                  step="0.01"
                  value={examenValue}
                  onChange={handleExamenChange}
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-sm font-medium backdrop-blur-sm hover:bg-white/15"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300/50 text-xs font-bold">
                  /20
                </div>
              </div>
            </div>
            <div className="relative">
              <label 
                htmlFor={`${module.id}-td`} 
                className="block text-xs font-semibold text-pink-200 mb-2 uppercase tracking-wider"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                  </svg>
                  TD (40%)
                </span>
              </label>
              <div className="relative">
                <input
                  id={`${module.id}-td`}
                  type="number"
                  min="0"
                  max="20"
                  step="0.01"
                  value={tdValue}
                  onChange={handleTdChange}
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-sm font-medium backdrop-blur-sm hover:bg-white/15"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-pink-300/50 text-xs font-bold">
                  /20
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

