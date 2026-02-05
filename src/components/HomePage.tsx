import { useState } from 'react';
import { BRANCHES, type BranchId, type SpecialtyId } from '../config/modules';
import GradeCalculator from './GradeCalculator';
import Footer from './Footer';

/**
 * Page d'accueil pour choisir la branche et la spécialité
 */
export default function HomePage() {
  const [selectedBranch, setSelectedBranch] = useState<BranchId | null>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyId | null>(null);

  // Si une spécialité est sélectionnée, afficher le calculateur
  if (selectedSpecialty) {
    return (
      <div>
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => {
              setSelectedSpecialty(null);
              setSelectedBranch(null);
            }}
            className="group relative px-6 py-3 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 backdrop-blur-xl border border-white/20 rounded-xl text-white font-semibold hover:from-purple-500/30 hover:via-pink-500/30 hover:to-blue-500/30 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/30 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Retour à l'accueil
            </span>
          </button>
        </div>
        <GradeCalculator specialtyId={selectedSpecialty} />
      </div>
    );
  }

  const currentBranch = BRANCHES.find(b => b.id === selectedBranch);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 via-indigo-900 to-slate-900 py-12 px-4 relative overflow-hidden">
      {/* Effets de fond animés améliorés */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
        {/* Grille de fond subtile */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* En-tête amélioré */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-6 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-2xl opacity-50 animate-pulse" />
            <div className="relative bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 p-1 rounded-full">
              <div className="bg-slate-900/90 backdrop-blur-sm rounded-full px-10 py-5 border border-white/10">
                <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-300 via-pink-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-2xl">
                  Calculateur de Moyenne S1
                </h1>
              </div>
            </div>
          </div>
          <p className="text-2xl text-purple-100 font-medium mt-6 drop-shadow-lg">Choisissez votre parcours</p>
          <div className="mt-4 flex justify-center gap-2">
            <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
            <div className="h-1 w-2 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full" />
            <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
          </div>
        </div>

        {/* Sélection de la branche */}
        {!selectedBranch ? (
          <div className="animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Étape 1 : Choisir la branche</h2>
              <p className="text-purple-200">Sélectionnez votre domaine d'études</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {BRANCHES.map((branch, index) => {
                const isInfo = branch.id === 'info';
                const bgClass = isInfo
                  ? 'bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500'
                  : 'bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500';

                return (
                  <button
                    key={branch.id}
                    onClick={() => setSelectedBranch(branch.id)}
                    className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 rounded-3xl shadow-2xl border border-white/20 p-8 hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10 hover:border-white/40 transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 animate-fade-in overflow-hidden"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Effet de brillance au survol */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                    {/* Bordure animée */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/0 via-pink-500/0 to-blue-500/0 group-hover:from-purple-500/20 group-hover:via-pink-500/20 group-hover:to-blue-500/20 transition-all duration-500 -z-10 blur-xl" />

                    <div className="relative z-10">
                      <div className="mb-6 flex justify-center">
                        <div className="relative">
                          {/* Halo autour de l'icône */}
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                          <div
                            className={`relative w-24 h-24 ${bgClass} rounded-2xl flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-2xl`}
                          >
                            {isInfo ? (
                              /* Icône Computer Science - Ordinateur avec code */
                              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8h8M8 12h6" />
                              </svg>
                            ) : (
                              /* Icône Sciences - Flacon de laboratoire */
                              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                              </svg>
                            )}
                          </div>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 transition-all duration-300">
                        {branch.name}
                      </h3>

                      <div className="flex items-center justify-center gap-2 text-purple-200/80 text-sm mb-4">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                          <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                        </svg>
                        <span>
                          {branch.specialties.length} spécialité
                          {branch.specialties.length > 1 ? 's' : ''} disponible
                          {branch.specialties.length > 1 ? 's' : ''}
                        </span>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-purple-300 group-hover:text-white transition-colors">
                        <span className="text-sm font-semibold">Sélectionner</span>
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Sélection de la spécialité */
          <div className="animate-slide-up">
            <div className="text-center mb-8">
              <button
                onClick={() => setSelectedBranch(null)}
                className="inline-flex items-center gap-2 px-4 py-2 mb-4 text-purple-200 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Retour
              </button>

              <h2 className="text-3xl font-bold text-white mb-2">Étape 2 : Choisir la spécialité</h2>
              <p className="text-purple-200">{currentBranch?.name}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {(currentBranch?.specialties ?? []).map((specialty, index) => (
                <button
                  key={specialty.id}
                  onClick={() => setSelectedSpecialty(specialty.id)}
                  className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 rounded-3xl shadow-2xl border border-white/20 p-8 hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10 hover:border-white/40 transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 animate-fade-in overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Effet de brillance au survol */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                  {/* Bordure animée */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/0 via-cyan-500/0 to-teal-500/0 group-hover:from-blue-500/20 group-hover:via-cyan-500/20 group-hover:to-teal-500/20 transition-all duration-500 -z-10 blur-xl" />

                  <div className="relative z-10">
                    <div className="mb-6 flex justify-center">
                      <div className="relative">
                        {/* Halo autour de l'icône */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                        <div className="relative w-20 h-20 bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 rounded-xl flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-2xl">
                          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                            <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-cyan-300 transition-all duration-300">
                      {specialty.name}
                    </h3>

                    <div className="flex items-center justify-center gap-2 text-purple-200/80 text-sm mb-4">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zM7 8a1 1 0 000 2h6a1 1 0 100-2H7zm0 4a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                      </svg>
                      <span>{specialty.semester.modules.length} module{specialty.semester.modules.length > 1 ? 's' : ''}</span>
                    </div>

                    <div className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg group-hover:from-blue-500/20 group-hover:to-cyan-500/20 transition-all duration-300">
                      <span className="text-sm font-semibold text-blue-200 group-hover:text-white transition-colors">Commencer</span>
                      <svg className="w-5 h-5 text-blue-300 group-hover:text-white transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
