# Calculateur de Moyenne S1 - L1 Informatique

Application web React + TypeScript pour calculer la moyenne pondérée du Semestre 1 selon le système LMD.

## 🚀 Technologies utilisées

- **React 19** avec hooks fonctionnels
- **TypeScript** pour la sécurité de types
- **Tailwind CSS** pour le design moderne et responsive
- **Vite** comme outil de build

## 📁 Structure du projet

```
src/
├── config/
│   └── modules.ts          # Configuration des modules S1 avec coefficients
├── components/
│   └── GradeCalculator.tsx # Composant principal de l'application
├── App.tsx                 # Point d'entrée de l'application
├── main.tsx                # Initialisation React
└── index.css               # Styles globaux (Tailwind)
```

## 🎯 Fonctionnalités

- ✅ Affichage de tous les modules avec leurs coefficients
- ✅ Saisie de notes (0-20) avec validation
- ✅ Calcul automatique de la moyenne pondérée
- ✅ Affichage du statut (Admis ≥ 10 / Ajourné < 10)
- ✅ Interface responsive et moderne
- ✅ Bouton de réinitialisation
- ✅ Structure extensible pour S2, L2, L3

## 📊 Modules du Semestre 1

| Module | Coefficient |
|--------|-------------|
| Analyse Mathématique 1 | 4 |
| Algorithmique et Structures de Données 1 | 4 |
| Algèbre 1 | 3 |
| Architecture des Ordinateurs | 3 |
| Mécanique du Point (MP) | 2 |
| Langue Étrangère (LE) | 1 |
| Techniques de Communication et d'Expression (TCE) | 1 |

## 🔧 Installation et lancement

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build
```

## 📝 Fonctionnement

### Calcul de la moyenne

La moyenne pondérée est calculée selon la formule :

```
Moyenne = Σ(note × coefficient) / Σ(coefficient)
```

### Statut

- **Admis** : Moyenne ≥ 10/20
- **Ajourné** : Moyenne < 10/20

### Validation

- Les notes doivent être comprises entre 0 et 20
- Les valeurs invalides sont automatiquement rejetées
- Le calcul se fait en temps réel à chaque modification

## 🔮 Extension future

La structure est conçue pour être facilement extensible :

1. Ajouter de nouveaux semestres dans `src/config/modules.ts`
2. Créer une interface de sélection de semestre
3. Adapter le composant `GradeCalculator` pour gérer plusieurs semestres

## 💡 Points techniques

- Utilisation de `useState` pour gérer l'état des notes
- Composants fonctionnels avec hooks React
- TypeScript strict pour la sécurité de types
- Design responsive avec Tailwind CSS
- Calcul optimisé avec `useCallback` pour éviter les re-renders inutiles

