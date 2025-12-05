const { useState } = React;

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const projects = [
    {
      title: "Prédiction des Prix de Voitures",
      description: "Développement d'un modèle de Machine Learning pour prédire les prix des voitures en fonction de leurs caractéristiques avec une haute précision.",
      tech: ["Python", "Scikit-learn", "Pandas", "XGBoost"],
      icon: "🚗"
    },
    {
      title: "Site Web de Restaurant",
      description: "Création d'un site web moderne et responsive pour un restaurant avec système de réservation en ligne et menu interactif.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      icon: "🍽️"
    },
    {
      title: "Application Trading Alerts",
      description: "Application mobile Flutter pour recevoir des alertes de trading en temps réel et suivre les tendances des marchés financiers.",
      tech: ["Flutter", "Dart", "API REST", "Firebase"],
      icon: "📈"
    }
  ];

  const skills = [
    { 
      category: "Machine Learning", 
      items: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras"],
      icon: "🤖"
    },
    { 
      category: "Data Analyst", 
      items: ["Power BI", "Excel", "SQL", "Tableau"],
      icon: "📊"
    },
    { 
      category: "Programmation", 
      items: ["Python", "JavaScript", "React", "Flutter", "Dart"],
      icon: "💻"
    },
    { 
      category: "Data Science", 
      items: ["Pandas", "NumPy", "Matplotlib", "Jupyter"],
      icon: "🔬"
    },
    { 
      category: "Blockchain", 
      items: ["Smart Contracts", "Ethereum", "Web3", "Solidity"],
      icon: "⛓️"
    },
    { 
      category: "Outils", 
      items: ["Git", "Docker", "Linux", "Google Colab", "Firebase"],
      icon: "🛠️"
    }
  ];

  const experience = [
    {
      year: "2024",
      title: "4ème année Ingénieur IA",
      institution: "Université Abou Bakr Belkaïd",
      description: "Spécialisation en Intelligence Artificielle et Machine Learning"
    },
    {
      year: "2023",
      title: "Projets Blockchain",
      institution: "Développement Personnel",
      description: "Exploration des Smart Contracts et Web3"
    },
    {
      year: "2022",
      title: "Data Analysis",
      institution: "Formation Power BI",
      description: "Maîtrise des outils d'analyse de données"
    }
  ];

  return React.createElement('div', { className: "min-h-screen bg-gray-50" },
    // Navigation
    React.createElement('nav', { className: "fixed w-full bg-white/80 backdrop-blur-lg z-50 shadow-sm" },
      React.createElement('div', { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        React.createElement('div', { className: "flex justify-between items-center h-20" },
          React.createElement('div', { className: "flex items-center space-x-3" },
            React.createElement('div', { className: "w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg" },
              React.createElement('span', { className: "text-white font-bold text-xl" }, "YMI")
            ),
            React.createElement('span', { className: "text-xl font-bold text-gray-800" }, "Portfolio")
          ),
          React.createElement('div', { className: "hidden md:flex space-x-8" },
            React.createElement('a', { href: "#home", className: "text-gray-700 hover:text-blue-600 transition font-medium" }, "Accueil"),
            React.createElement('a', { href: "#about", className: "text-gray-700 hover:text-blue-600 transition font-medium" }, "À propos"),
            React.createElement('a', { href: "#experience", className: "text-gray-700 hover:text-blue-600 transition font-medium" }, "Parcours"),
            React.createElement('a', { href: "#projects", className: "text-gray-700 hover:text-blue-600 transition font-medium" }, "Projets"),
            React.createElement('a', { href: "#skills", className: "text-gray-700 hover:text-blue-600 transition font-medium" }, "Compétences"),
            React.createElement('a', { href: "#contact", className: "text-gray-700 hover:text-blue-600 transition font-medium" }, "Contact")
          ),
          React.createElement('button', { 
            className: "md:hidden text-gray-700",
            onClick: () => setMobileMenuOpen(!mobileMenuOpen)
          }, mobileMenuOpen ? "✕" : "☰")
        )
      ),
      mobileMenuOpen && React.createElement('div', { className: "md:hidden bg-white border-t" },
        React.createElement('div', { className: "px-4 pt-2 pb-4 space-y-3" },
          React.createElement('a', { href: "#home", className: "block py-2 text-gray-700 hover:text-blue-600 transition font-medium" }, "Accueil"),
          React.createElement('a', { href: "#about", className: "block py-2 text-gray-700 hover:text-blue-600 transition font-medium" }, "À propos"),
          React.createElement('a', { href: "#experience", className: "block py-2 text-gray-700 hover:text-blue-600 transition font-medium" }, "Parcours"),
          React.createElement('a', { href: "#projects", className: "block py-2 text-gray-700 hover:text-blue-600 transition font-medium" }, "Projets"),
          React.createElement('a', { href: "#skills", className: "block py-2 text-gray-700 hover:text-blue-600 transition font-medium" }, "Compétences"),
          React.createElement('a', { href: "#contact", className: "block py-2 text-gray-700 hover:text-blue-600 transition font-medium" }, "Contact")
        )
      )
    ),

    // Hero Section
    React.createElement('section', { id: "home", className: "pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50" },
      React.createElement('div', { className: "max-w-7xl mx-auto" },
        React.createElement('div', { className: "grid md:grid-cols-2 gap-12 items-center" },
          React.createElement('div', null,
            React.createElement('div', { className: "inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6" },
              React.createElement('span', null, "✨"),
              React.createElement('span', { className: "text-sm font-medium" }, "Étudiant en IA")
            ),
            React.createElement('h1', { className: "text-5xl md:text-6xl font-bold text-gray-900 mb-4" },
              "YAHIA MAMOUNE",
              React.createElement('span', { className: "block text-4xl md:text-5xl mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" }, 
                "Ismail Abdelrahim"
              )
            ),
            React.createElement('p', { className: "text-xl text-gray-600 mb-4" }, "Ingénieur en Intelligence Artificielle"),
            React.createElement('p', { className: "text-lg text-gray-500 mb-8" },
              "🎓 4ème année à l'Université Abou Bakr Belkaïd - Tlemcen",
              React.createElement('br'),
              "💡 Passionné par le ML, Data Analysis et Blockchain"
            ),
            React.createElement('div', { className: "flex flex-wrap gap-4" },
              React.createElement('a', { href: "#contact", className: "bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition flex items-center space-x-2" },
                React.createElement('span', null, "Me contacter"),
                React.createElement('span', null, "🚀")
              ),
              React.createElement('a', { href: "#projects", className: "bg-white text-gray-800 border-2 border-gray-300 px-8 py-3 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition" }, 
                "Voir mes projets"
              )
            )
          ),
          React.createElement('div', { className: "relative" },
            React.createElement('div', { className: "w-full aspect-square max-w-md mx-auto relative" },
              React.createElement('div', { className: "absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-3xl opacity-20" }),
              React.createElement('div', { className: "relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-full p-1 shadow-2xl" },
                React.createElement('div', { className: "bg-white rounded-full p-8 flex items-center justify-center" },
                  React.createElement('div', { className: "text-center" },
                    React.createElement('div', { className: "text-8xl mb-4" }, "🎓"),
                    React.createElement('div', { className: "text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" }, "IA Student")
                  )
                )
              )
            )
          )
        )
      )
    ),

    // About Section
    React.createElement('section', { id: "about", className: "py-20 px-4 sm:px-6 lg:px-8 bg-white" },
      React.createElement('div', { className: "max-w-7xl mx-auto" },
        React.createElement('div', { className: "text-center mb-16" },
          React.createElement('h2', { className: "text-4xl font-bold text-gray-900 mb-4" }, "À propos de moi"),
          React.createElement('p', { className: "text-xl text-gray-600 max-w-3xl mx-auto" }, 
            "Étudiant passionné et déterminé à faire progresser le domaine de l'Intelligence Artificielle"
          )
        ),
        React.createElement('div', { className: "grid md:grid-cols-2 gap-12 items-center" },
          React.createElement('div', { className: "space-y-6" },
            React.createElement('div', { className: "bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl" },
              React.createElement('p', { className: "text-lg text-gray-700 leading-relaxed" },
                "Je suis étudiant en 4ème année Ingénieur en Intelligence Artificielle à l'Université Abou Bakr Belkaïd de Tlemcen. Mon parcours m'a permis d'explorer diverses facettes de l'IA, du Machine Learning à l'analyse de données."
              )
            ),
            React.createElement('div', { className: "bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl" },
              React.createElement('p', { className: "text-lg text-gray-700 leading-relaxed" },
                "Je m'intéresse particulièrement au développement d'applications innovantes, à l'analyse de données avec Power BI, à la blockchain, et aux solutions basées sur l'IA pour résoudre des problèmes concrets."
              )
            )
          ),
          React.createElement('div', { className: "grid grid-cols-2 gap-4" },
            React.createElement('div', { className: "bg-white border-2 border-blue-100 p-6 rounded-2xl hover:border-blue-400 transition shadow-sm hover:shadow-md" },
              React.createElement('div', { className: "text-4xl mb-3" }, "💻"),
              React.createElement('h3', { className: "font-bold text-gray-900 mb-2" }, "Développement"),
              React.createElement('p', { className: "text-sm text-gray-600" }, "Applications IA innovantes")
            ),
            React.createElement('div', { className: "bg-white border-2 border-purple-100 p-6 rounded-2xl hover:border-purple-400 transition shadow-sm hover:shadow-md" },
              React.createElement('div', { className: "text-4xl mb-3" }, "🤖"),
              React.createElement('h3', { className: "font-bold text-gray-900 mb-2" }, "Machine Learning"),
              React.createElement('p', { className: "text-sm text-gray-600" }, "Modèles prédictifs")
            ),
            React.createElement('div', { className: "bg-white border-2 border-blue-100 p-6 rounded-2xl hover:border-blue-400 transition shadow-sm hover:shadow-md" },
              React.createElement('div', { className: "text-4xl mb-3" }, "📊"),
              React.createElement('h3', { className: "font-bold text-gray-900 mb-2" }, "Data Science"),
              React.createElement('p', { className: "text-sm text-gray-600" }, "Analyse de données")
            ),
            React.createElement('div', { className: "bg-white border-2 border-purple-100 p-6 rounded-2xl hover:border-purple-400 transition shadow-sm hover:shadow-md" },
              React.createElement('div', { className: "text-4xl mb-3" }, "📱"),
              React.createElement('h3', { className: "font-bold text-gray-900 mb-2" }, "Dev Mobile"),
              React.createElement('p', { className: "text-sm text-gray-600" }, "Applications Flutter")
            )
          )
        )
      )
    ),

    // Experience Section
    React.createElement('section', { id: "experience", className: "py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50" },
      React.createElement('div', { className: "max-w-5xl mx-auto" },
        React.createElement('div', { className: "text-center mb-16" },
          React.createElement('h2', { className: "text-4xl font-bold text-gray-900 mb-4" }, "Mon Parcours"),
          React.createElement('p', { className: "text-xl text-gray-600" }, "Une évolution constante vers l'excellence")
        ),
        React.createElement('div', { className: "space-y-8" },
          ...experience.map((exp, index) =>
            React.createElement('div', { key: index, className: "flex gap-6 items-start" },
              React.createElement('div', { className: "flex-shrink-0" },
                React.createElement('div', { className: "w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg" },
                  exp.year
                )
              ),
              React.createElement('div', { className: "flex-grow bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border-2 border-gray-100" },
                React.createElement('h3', { className: "text-xl font-bold text-gray-900 mb-2" }, exp.title),
                React.createElement('p', { className: "text-blue-600 font-medium mb-2" }, exp.institution),
                React.createElement('p', { className: "text-gray-600" }, exp.description)
              )
            )
          )
        )
      )
    ),

    // Projects Section
    React.createElement('section', { id: "projects", className: "py-20 px-4 sm:px-6 lg:px-8 bg-white" },
      React.createElement('div', { className: "max-w-7xl mx-auto" },
        React.createElement('div', { className: "text-center mb-16" },
          React.createElement('h2', { className: "text-4xl font-bold text-gray-900 mb-4" }, "Mes Projets"),
          React.createElement('p', { className: "text-xl text-gray-600" }, "Des réalisations concrètes et innovantes")
        ),
        React.createElement('div', { className: "grid md:grid-cols-3 gap-8" },
          ...projects.map((project, index) =>
            React.createElement('div', { 
              key: index,
              className: "bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-400 hover:shadow-xl transition group"
            },
              React.createElement('div', { className: "text-5xl mb-4" }, project.icon),
              React.createElement('h3', { className: "text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition" }, project.title),
              React.createElement('p', { className: "text-gray-600 mb-6" }, project.description),
              React.createElement('div', { className: "flex flex-wrap gap-2" },
                ...project.tech.map((tech, i) =>
                  React.createElement('span', { 
                    key: i,
                    className: "bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-sm font-medium"
                  }, tech)
                )
              )
            )
          )
        )
      )
    ),

    // Skills Section
    React.createElement('section', { id: "skills", className: "py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-blue-50" },
      React.createElement('div', { className: "max-w-7xl mx-auto" },
        React.createElement('div', { className: "text-center mb-16" },
          React.createElement('h2', { className: "text-4xl font-bold text-gray-900 mb-4" }, "Compétences"),
          React.createElement('p', { className: "text-xl text-gray-600" }, "Un arsenal technologique varié")
        ),
        React.createElement('div', { className: "grid md:grid-cols-3 gap-6" },
          ...skills.map((skillGroup, index) =>
            React.createElement('div', { 
              key: index,
              className: "bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition border-2 border-gray-100 hover:border-blue-400"
            },
              React.createElement('div', { className: "flex items-center space-x-3 mb-6" },
                React.createElement('span', { className: "text-4xl" }, skillGroup.icon),
                React.createElement('h3', { className: "text-xl font-bold text-gray-900" }, skillGroup.category)
              ),
              React.createElement('div', { className: "flex flex-wrap gap-2" },
                ...skillGroup.items.map((skill, i) =>
                  React.createElement('span', { 
                    key: i,
                    className: "bg-gradient-to-br from-blue-50 to-purple-50 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-100 hover:to-purple-100 transition"
                  }, skill)
                )
              )
            )
          )
        )
      )
    ),

    // // Contact Section
    React.createElement('section', { id: "contact", className: "py-20 px-4 sm:px-6 lg:px-8 bg-white" },
      React.createElement('div', { className: "max-w-4xl mx-auto text-center" },
        React.createElement('h2', { className: "text-4xl font-bold text-gray-900 mb-4" }, "Contactez-moi"),
        React.createElement('p', { className: "text-xl text-gray-600 mb-12" },
          "Je suis toujours ouvert à de nouvelles opportunités et collaborations"
        ),
        React.createElement('div', { className: "flex justify-center gap-6" },
          React.createElement('a', { 
            href: "mailto:ismailyahiamamoune@gmail.com",
            className: "bg-gradient-to-br from-blue-600 to-purple-600 text-white p-5 rounded-2xl transition transform hover:scale-110 shadow-lg hover:shadow-xl flex items-center justify-center",
            'aria-label': "Email",
            title: "ismailyahiamamoune@gmail.com"
          },
            React.createElement('svg', {
              className: "w-7 h-7",
              fill: "currentColor",
              viewBox: "0 0 20 20"
            },
              React.createElement('path', {
                d: "M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"
              }),
              React.createElement('path', {
                d: "M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"
              })
            )
          ),
          React.createElement('a', { 
            href: "https://github.com/IsmailYahia-Mamoune",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "bg-gray-800 text-white p-5 rounded-2xl transition transform hover:scale-110 shadow-lg hover:shadow-xl flex items-center justify-center",
            'aria-label': "GitHub",
            title: "GitHub"
          },
            React.createElement('svg', {
              className: "w-7 h-7",
              fill: "currentColor",
              viewBox: "0 0 24 24"
            },
              React.createElement('path', {
                fillRule: "evenodd",
                d: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
                clipRule: "evenodd"
              })
            )
          ),
          React.createElement('a', { 
            href: "https://www.linkedin.com/in/ismail-abdelrahim-yahia-mamoune",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "bg-blue-600 text-white p-5 rounded-2xl transition transform hover:scale-110 shadow-lg hover:shadow-xl flex items-center justify-center",
            'aria-label': "LinkedIn",
            title: "LinkedIn"
          },
            React.createElement('svg', {
              className: "w-7 h-7",
              fill: "currentColor",
              viewBox: "0 0 24 24"
            },
              React.createElement('path', {
                d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              })
            )
          )
        )
      )
    ),

    // Footer
    React.createElement('footer', { className: "py-8 px-4 bg-gray-900 text-white" },
      React.createElement('div', { className: "max-w-7xl mx-auto text-center" },
        React.createElement('p', null, "© 2024 YAHIA MAMOUNE Ismail Abdelrahim. Tous droits réservés.")
      )
    )
  );
}

// Render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));