import React, { useState } from 'react';
import './App.css';
import CarTable from './CarTable';

function App() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToHome = () => {
    setCurrentStep(0);
  };

  const steps = [
    {
      title: "Bienvenue au Data Frame de collection de voiture de Paul",
      content: (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '2rem' }}>
            <img 
              src="https://github.com/Paulcioban1997.png" 
              alt="Paul Cioban" 
              style={{ width: '100px', height: '100px', borderRadius: '50%', border: '3px solid #DC143C' }}
            />
            <h2 style={{ color: '#DC143C', margin: 0 }}>Mircea Paul Cioban</h2>
          </div>
          
          <div className="objective-box">
            <h2>Objectif du Projet</h2>
            <p>
              Bienvenue dans mon projet de visualisation de données automobiles ! 
              Ce projet utilise R pour analyser et visualiser des données de voitures classiques.
            </p>
            <h3>Ce que vous allez découvrir :</h3>
            <ul>
              <li>Manipulation de données avec dplyr</li>
              <li>Visualisations avec ggplot2</li>
              <li>Fonctions personnalisées en R</li>
              <li>Programmation orientée objet avec R6</li>
              <li>Graphiques interactifs avec Plotly</li>
            </ul>
          </div>

          <CarTable />
        </div>
      )
    },
    {
      title: "Étape 2 : Manipulation avec dplyr",
      content: (
        <div>
          <h2>Filtrage et transformation des données</h2>
          <p>Dans cette étape, nous utilisons <strong>dplyr</strong> pour manipuler notre jeu de données.</p>
          
          <h3>Code :</h3>
          <div className="code-block">
            <pre>{`# Filtrer les voitures avec plus de 4 cylindres et mpg > 18
cars_efficaces <- df_cars |>
    filter(cyl > 4 & mpg > 18) |>
    select(mpg, cyl, hp, wt) |>
    mutate(efficacite = mpg / hp) |>
    arrange(desc(efficacite))

print(cars_efficaces)

# Etape 2 : Manipulation avec dplyr 
df_cars |>
    group_by(cyl) |>
    summarize(consom_moyenne = mean(mpg, na.rm = TRUE),
              horsepower_moyen = mean(hp, na.rm = TRUE))`}</pre>
          </div>

          <h3>Résultat :</h3>
          <div className="result-highlight">
            <pre>{`                   mpg cyl  hp    wt efficacite
Hornet 4 Drive    21.4   6 110 3.215  0.1945455
Mazda RX4         21.0   6 110 2.620  0.1909091
Mazda RX4 Wag     21.0   6 110 2.875  0.1909091
Valiant           18.1   6 105 3.460  0.1723810
Merc 280          19.2   6 123 3.440  0.1560976
Ferrari Dino      19.7   6 175 2.770  0.1125714
Pontiac Firebird  19.2   8 175 3.845  0.1097143
Hornet Sportabout 18.7   8 175 3.440  0.1068571`}</pre>
          </div>

          <h3>Résultat du group_by :</h3>
          <div className="result-highlight">
            <pre>{`# A tibble: 3 × 3
    cyl consom_moyenne horsepower_moyen
  <dbl>          <dbl>            <dbl>
1     4           26.7             82.6
2     6           19.7            122. 
3     8           15.1            209.`}</pre>
          </div>
        </div>
      )
    },
    {
      title: "Étape 3 : Visualisations avec ggplot2",
      content: (
        <div>
          <h2>Création de graphiques</h2>
          
          <h3>Graphique 1 : Nuage de points (HP vs MPG)</h3>
          <div className="code-block">
            <pre>{`# Graphique de points
library(ggplot2)

ggplot(data = df_cars, aes(x = wt, y = mpg, color = factor(cyl))) +
  geom_point(size = 3) +
  labs(
    title = "Relation entre puissance et consommation",
    x = "Puissance (hp)",
    y = "Consommation (mpg)",
    color = "Cylindres"
  ) +
  theme_minimal()`}</pre>
          </div>
          <img src="/VisualisationGEOM_POINT.png.png" alt="Nuage de points" className="visualization-image" />

          <h3>Graphique 2 : Boxplot par transmission</h3>
          <div className="code-block">
            <pre>{`# Boxplot avec transmission
ggplot(mtcars, aes(x = factor(am), y = mpg, fill = factor(am))) +
  geom_boxplot() +
  labs(title = "Consommation selon la Transmission",
       x = "Transmission (0 = Auto, 1 = Manuelle)",
       y = "Miles par Gallon (MPG)") +
  theme_minimal()`}</pre>
          </div>
          <img src="/VisualisationGEOM_BOXPLOT.png.png" alt="Boxplot" className="visualization-image" />

          <h3>Graphique 3 : Facettes par cylindres</h3>
          <div className="code-block">
            <pre>{`# Facettes 
df_cars <- mtcars
ggplot(data = df_cars, aes(x = hp, y = mpg, color = factor(cyl))) +
    geom_point(size = 3) +
    facet_wrap(~ cyl) +
    labs(
        title = "Puissance vs Consommation selon le nombre de cylindres",
        x = "Puissance (hp)",
        y = "Consommation (mpg)",
        color = "Cylindres") +
    theme_minimal()`}</pre>
          </div>
          <img src="/VisualisationFacettes.png" alt="Facettes" className="visualization-image" />
        </div>
      )
    },
    {
      title: "Étape 4 : Fonction de catégorisation",
      content: (
        <div>
          <h2>Création d'une fonction personnalisée</h2>
          
          <h3>Code :</h3>
          <div className="code-block">
            <pre>{`# Fonction pour catégoriser la puissance
categoriser_puissance <- function(hp) {
  if (hp < 100) {
    return("Faible")
  } else if (hp < 200) {
    return("Moyenne")
  } else {
    return("Forte")
  }
}

# Application de la fonction
df_cars <- df_cars |>
    mutate(categorie_hp = sapply(hp, categoriser_puissance))
print(df_cars[, c("hp", "categorie_hp")])`}</pre>
          </div>

          <h3>Résultat :</h3>
          <div className="result-highlight">
            <pre>{`                     hp categorie_hp
Mazda RX4           110      Moyenne
Mazda RX4 Wag       110      Moyenne
Datsun 710           93       Faible
Hornet 4 Drive      110      Moyenne
Hornet Sportabout   175      Moyenne
Valiant             105      Moyenne
Duster 360          245        Forte
Merc 240D            62       Faible
Merc 230             95       Faible
Merc 280            123      Moyenne
Merc 280C           123      Moyenne
Merc 450SE          180      Moyenne
Merc 450SL          180      Moyenne
Merc 450SLC         180      Moyenne
Cadillac Fleetwood  205        Forte
Lincoln Continental 215        Forte
Chrysler Imperial   230        Forte
Fiat 128             66       Faible
Honda Civic          52       Faible
Toyota Corolla       65       Faible
Toyota Corona        97       Faible
Dodge Challenger    150      Moyenne
AMC Javelin         150      Moyenne
Camaro Z28          245        Forte
Pontiac Firebird    175      Moyenne
Fiat X1-9            66       Faible
Porsche 914-2        91       Faible
Lotus Europa        113      Moyenne
Ford Pantera L      264        Forte
Ferrari Dino        175      Moyenne
Maserati Bora       335        Forte
Volvo 142E          109      Moyenne`}</pre>
          </div>
        </div>
      )
    },
    {
      title: "Étape 5 : Programmation orientée objet avec R6",
      content: (
        <div>
          <h2>Classe R6 pour l'analyse</h2>
          
          <h3>Code :</h3>
          <div className="code-block">
            <pre>{`# Creation de la classe AnalyseResultat avec R6Class
library(R6)
AnalyseResultat <- R6Class("AnalyseResultat",
                           
    private = list(
        date_analyse = NULL
    ),
    
    public = list(
        description = NULL,
        resultat = NULL,
        
        
        initialize = function(description, resultat) {
            self$description <- description
            self$resultat <- resultat
            private$date_analyse <- Sys.Date()
        },    
        
        afficher = function() {
            cat("Description :", self$description, "\\n")
            cat("Date d'analyse :", private$date_analyse, "\\n")
            print(head(self$resultat))
        }
    )
)
    
analyse_cars <- AnalyseResultat$new(
    "Analyse de la consommation et puissance moyennes par cylindre",
    df_cars
)
analyse_cars$afficher()`}</pre>
          </div>

          <h3>Résultat :</h3>
          <div className="result-highlight">
            <pre>{`Description : Analyse de la consommation et puissance moyennes par cylindre 
Date d'analyse : 20379 
                   mpg cyl disp  hp drat    wt  qsec vs am gear carb categorie_puissance
Mazda RX4         21.0   6  160 110 3.90 2.620 16.46  0  1    4    4             Moyenne
Mazda RX4 Wag     21.0   6  160 110 3.90 2.875 17.02  0  1    4    4             Moyenne
Datsun 710        22.8   4  108  93 3.85 2.320 18.61  1  1    4    1              Faible
Hornet 4 Drive    21.4   6  258 110 3.08 3.215 19.44  1  0    3    1             Moyenne
Hornet Sportabout 18.7   8  360 175 3.15 3.440 17.02  0  0    3    2             Moyenne
Valiant           18.1   6  225 105 2.76 3.460 20.22  1  0    3    1             Moyenne`}</pre>
          </div>
        </div>
      )
    },
    {
      title: "Étape 6 : Graphique interactif avec Plotly",
      content: (
        <div>
          <h2>Visualisation interactive</h2>
          
          <h3>Étape 6 (Bonus) - Nettoyage des données :</h3>
          <div className="code-block">
            <pre>{`# Etape 6 (Bonus)

library(dplyr)
library(tidyr)

df_cars2 <- df_cars 
df_cars2$mpg[c(2,5)] <- NA

 # Supprimer les lignes avec NA dans la colonne mpg

df_cars_clean <- df_cars2 |>
    drop_na(mpg)

# Affiche le resultat 
print(df_cars2)    # Avant le nettoyage des NA
print(df_cars_clean)   # Apres le nettoyage des NA`}</pre>
          </div>
          
          <h3>Résultat :</h3>
          <div className="result-highlight">
            <pre>{`                    mpg cyl  disp  hp drat    wt  qsec vs am gear carb categorie_puissance
Mazda RX4           21.0   6 160.0 110 3.90 2.620 16.46  0  1    4    4             Moyenne
Mazda RX4 Wag         NA   6 160.0 110 3.90 2.875 17.02  0  1    4    4             Moyenne
Datsun 710          22.8   4 108.0  93 3.85 2.320 18.61  1  1    4    1              Faible
Hornet 4 Drive      21.4   6 258.0 110 3.08 3.215 19.44  1  0    3    1             Moyenne
Hornet Sportabout     NA   8 360.0 175 3.15 3.440 17.02  0  0    3    2             Moyenne
Valiant             18.1   6 225.0 105 2.76 3.460 20.22  1  0    3    1             Moyenne
Duster 360          14.3   8 360.0 245 3.21 3.570 15.84  0  0    3    4               Forte
Merc 240D           24.4   4 146.7  62 3.69 3.190 20.00  1  0    4    2              Faible
Merc 230            22.8   4 140.8  95 3.92 3.150 22.90  1  0    4    2              Faible
Merc 280            19.2   6 167.6 123 3.92 3.440 18.30  1  0    4    4             Moyenne
Merc 280C           17.8   6 167.6 123 3.92 3.440 18.90  1  0    4    4             Moyenne
Merc 450SE          16.4   8 275.8 180 3.07 4.070 17.40  0  0    3    3             Moyenne
Merc 450SL          17.3   8 275.8 180 3.07 3.730 17.60  0  0    3    3             Moyenne
Merc 450SLC         15.2   8 275.8 180 3.07 3.780 18.00  0  0    3    3             Moyenne
Cadillac Fleetwood  10.4   8 472.0 205 2.93 5.250 17.98  0  0    3    4               Forte
Lincoln Continental 10.4   8 460.0 215 3.00 5.424 17.82  0  0    3    4               Forte
Chrysler Imperial   14.7   8 440.0 230 3.23 5.345 17.42  0  0    3    4               Forte
Fiat 128            32.4   4  78.7  66 4.08 2.200 19.47  1  1    4    1              Faible
Honda Civic         30.4   4  75.7  52 4.93 1.615 18.52  1  1    4    2              Faible
Toyota Corolla      33.9   4  71.1  65 4.22 1.835 19.90  1  1    4    1              Faible
Toyota Corona       21.5   4 120.1  97 3.70 2.465 20.01  1  0    3    1              Faible
Dodge Challenger    15.5   8 318.0 150 2.76 3.520 16.87  0  0    3    2             Moyenne
AMC Javelin         15.2   8 304.0 150 3.15 3.435 17.30  0  0    3    2             Moyenne
Camaro Z28          13.3   8 350.0 245 3.73 3.840 15.41  0  0    3    4               Forte
Pontiac Firebird    19.2   8 400.0 175 3.08 3.845 17.05  0  0    3    2             Moyenne
Fiat X1-9           27.3   4  79.0  66 4.08 1.935 18.90  1  1    4    1              Faible
Porsche 914-2       26.0   4 120.3  91 4.43 2.140 16.70  0  1    5    2              Faible
Lotus Europa        30.4   4  95.1 113 3.77 1.513 16.90  1  1    5    2             Moyenne
Ford Pantera L      15.8   8 351.0 264 4.22 3.170 14.50  0  1    5    4               Forte
Ferrari Dino        19.7   6 145.0 175 3.62 2.770 15.50  0  1    5    6             Moyenne
Maserati Bora       15.0   8 301.0 335 3.54 3.570 14.60  0  1    5    8               Forte
Volvo 142E          21.4   4 121.0 109 4.11 2.780 18.60  1  1    4    2             Moyenne`}</pre>
          </div>
          
          <h3>Résultat après nettoyage :</h3>
          <div className="result-highlight">
            <pre>{`                    mpg cyl  disp  hp drat    wt  qsec vs am gear carb categorie_puissance
Mazda RX4           21.0   6 160.0 110 3.90 2.620 16.46  0  1    4    4             Moyenne
Datsun 710          22.8   4 108.0  93 3.85 2.320 18.61  1  1    4    1              Faible
Hornet 4 Drive      21.4   6 258.0 110 3.08 3.215 19.44  1  0    3    1             Moyenne
Valiant             18.1   6 225.0 105 2.76 3.460 20.22  1  0    3    1             Moyenne
Duster 360          14.3   8 360.0 245 3.21 3.570 15.84  0  0    3    4               Forte
Merc 240D           24.4   4 146.7  62 3.69 3.190 20.00  1  0    4    2              Faible
Merc 230            22.8   4 140.8  95 3.92 3.150 22.90  1  0    4    2              Faible
Merc 280            19.2   6 167.6 123 3.92 3.440 18.30  1  0    4    4             Moyenne
Merc 280C           17.8   6 167.6 123 3.92 3.440 18.90  1  0    4    4             Moyenne
Merc 450SE          16.4   8 275.8 180 3.07 4.070 17.40  0  0    3    3             Moyenne
Merc 450SL          17.3   8 275.8 180 3.07 3.730 17.60  0  0    3    3             Moyenne
Merc 450SLC         15.2   8 275.8 180 3.07 3.780 18.00  0  0    3    3             Moyenne
Cadillac Fleetwood  10.4   8 472.0 205 2.93 5.250 17.98  0  0    3    4               Forte
Lincoln Continental 10.4   8 460.0 215 3.00 5.424 17.82  0  0    3    4               Forte
Chrysler Imperial   14.7   8 440.0 230 3.23 5.345 17.42  0  0    3    4               Forte
Fiat 128            32.4   4  78.7  66 4.08 2.200 19.47  1  1    4    1              Faible
Honda Civic         30.4   4  75.7  52 4.93 1.615 18.52  1  1    4    2              Faible
Toyota Corolla      33.9   4  71.1  65 4.22 1.835 19.90  1  1    4    1              Faible
Toyota Corona       21.5   4 120.1  97 3.70 2.465 20.01  1  0    3    1              Faible
Dodge Challenger    15.5   8 318.0 150 2.76 3.520 16.87  0  0    3    2             Moyenne
AMC Javelin         15.2   8 304.0 150 3.15 3.435 17.30  0  0    3    2             Moyenne
Camaro Z28          13.3   8 350.0 245 3.73 3.840 15.41  0  0    3    4               Forte
Pontiac Firebird    19.2   8 400.0 175 3.08 3.845 17.05  0  0    3    2             Moyenne
Fiat X1-9           27.3   4  79.0  66 4.08 1.935 18.90  1  1    4    1              Faible
Porsche 914-2       26.0   4 120.3  91 4.43 2.140 16.70  0  1    5    2              Faible
Lotus Europa        30.4   4  95.1 113 3.77 1.513 16.90  1  1    5    2             Moyenne
Ford Pantera L      15.8   8 351.0 264 4.22 3.170 14.50  0  1    5    4               Forte
Ferrari Dino        19.7   6 145.0 175 3.62 2.770 15.50  0  1    5    6             Moyenne
Maserati Bora       15.0   8 301.0 335 3.54 3.570 14.60  0  1    5    8               Forte
Volvo 142E          21.4   4 121.0 109 4.11 2.780 18.60  1  1    4    2             Moyenne`}</pre>
          </div>
          
          <h3>Code Plotly avec Facettes :</h3>
          <div className="code-block">
            <pre>{`#Facettes
df_cars <- mtcars
p <- ggplot(data = df_cars, aes(x = hp, y = mpg, color = factor(cyl))) +
    geom_point(size = 3) +
    facet_wrap(~ cyl) +
    labs(
        title = "Puissance vs Consommation selon le nombre de cylindres",
        x = "Puissance (hp)",
        y = "Consommation (mpg)",
        color = "Cylindres") +
    theme_minimal()
ggplotly(p)`}</pre>
          </div>

          <h3>Résultat - Graphique avec Facettes :</h3>
          <img src="/VisualisationFacettes.png" alt="Facettes Plotly" className="visualization-image" />

          <div className="objective-box" style={{ marginTop: '2rem' }}>
            <h2>🎉 Félicitations !</h2>
            <p>
              Vous avez terminé ce tutoriel sur l'analyse de données automobiles avec R !
              Vous maîtrisez maintenant les bases de dplyr, ggplot2, les fonctions, R6 et Plotly.
            </p>
          </div>

          <button onClick={goToHome} className="next-step-button" style={{ marginTop: '1rem' }}>
            🏠 Accueil
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="App">
      <header className="header">
        <h1>{steps[currentStep].title}</h1>
      </header>

      <div className="container">
        <div className="step-section">
          {steps[currentStep].content}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
          {currentStep > 0 && (
            <button onClick={previousStep} className="next-step-button" style={{ background: 'linear-gradient(135deg, #DC143C, #8B0000)' }}>
              ⬅️ Étape précédente
            </button>
          )}
          
          {currentStep < steps.length - 1 && (
            <button onClick={nextStep} className="next-step-button">
              Passer à la prochaine étape ➡️
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
