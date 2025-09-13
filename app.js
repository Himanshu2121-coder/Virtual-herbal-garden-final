// AYUSH Virtual Herbal Garden - Main application logic

// App state
const appState = {
  currentSection: 'home',
  language: 'english',
  plants: [], // Will load real data below
  badgesEarned: new Set(),
  quizProgress: {
    currentQuestionIndex: 0,
    score: 0
  }
};

// Initialize the app on DOM load
document.addEventListener('DOMContentLoaded', () => {
  // Load plant data (hardcoded for demo; replace with fetch for API)
  loadPlantData();

  // Set up event listeners on navigation buttons
  document.querySelectorAll('.nav-btn').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('onclick').match(/showSection\('(\w+)'\)/)[1];
      showSection(target);
    });
  });

  // Language selector
  document.getElementById('languageSelect').addEventListener('change', (e) => {
    appState.language = e.target.value;
    refreshCurrentSection();
  });

  // Start by showing the home section
  showSection('home');
});

// Function to load plant data
function loadPlantData() {
  appState.plants = [
    {
      id: 'tulsi',
      names: {
        english: 'Holy Basil',
        hindi: 'तुलसी',
        tamil: 'துளசி',
        bengali: 'তুলসী'
      },
      description: 'Sacred plant revered for immunity and stress relief.',
      traditionalUses: ['Cold, flu', 'Respiratory health', 'Stress relief'],
      modernResearch: ['Antimicrobial properties', 'Immunomodulatory effects'],
      category: 'immunity'
    },
    {
      id: 'ashwagandha',
      names: {
        english: 'Ashwagandha',
        hindi: 'अश्वगंधा',
        tamil: 'அஸ்வகந்தா',
        bengali: 'অশ্বগন্ধা'
      },
      description: 'Adaptogen improving strength, stamina, and stress resilience.',
      traditionalUses: ['Anxiety reduction', 'Strength building'],
      modernResearch: ['Cortisol reduction', 'Neuroprotection'],
      category: 'stress_relief'
    },
    {
      id: 'neem',
      names: {
        english: 'Neem',
        hindi: 'नीम',
        tamil: 'வேம்பு',
        bengali: 'নিম'
      },
      description: 'Antibacterial and detoxifying plant.',
      traditionalUses: ['Skin diseases', 'Blood purification'],
      modernResearch: ['Broad antimicrobial activity'],
      category: 'skincare'
    },
    // Add more plants as needed
  ];
}

// Show a section by ID
function showSection(id) {
  appState.currentSection = id;
  const main = document.getElementById('main-content');

  switch (id) {
    case 'home':
      main.innerHTML = `
        <section class="active">
          <h1>Welcome to the AYUSH Virtual Herbal Garden</h1>
          <p>Explore medicinal plants through 3D, AR, AI assistant and gamification.</p>
          <div class="btn-group">
            <button class="btn-primary" onclick="showSection('garden')">Enter 3D Garden</button>
            <button class="btn-primary" onclick="showSection('library')">Explore Plant Library</button>
            <button class="btn-primary" onclick="showSection('gamification')">Take Quiz</button>
          </div>
        </section>
      `;
      break;

    case 'garden':
      main.innerHTML = `
        <section>
          <h2>3D Garden</h2>
          <p>3D exploration coming soon. Enjoy this demo placeholder.</p>
          <button class="btn-secondary" onclick="showSection('home')">Back to Home</button>
        </section>
      `;
      break;

    case 'library':
      main.innerHTML = generatePlantLibraryHtml();
      setupPlantLibrarySearch();
      break;

    case 'ar':
      main.innerHTML = `
        <section>
          <h2>AR Experience</h2>
          <p>Simulated plant scanning and placement using AR.</p>
          <button class="btn-secondary" onclick="showSection('home')">Back to Home</button>
        </section>
      `;
      break;

    case 'gamification':
      main.innerHTML = generateQuizHtml();
      setupQuizListeners();
      break;

    case 'growing':
      main.innerHTML = `
        <section>
          <h2>Home Growing Guide & Sustainability</h2>
          <p>Steps to grow your own herbal garden sustainably at home.</p>
          <button class="btn-secondary" onclick="showSection('home')">Back to Home</button>
        </section>
      `;
      break;

    default:
      main.innerHTML = `<section><h2>Section not found</h2></section>`;
  }
}

// Refresh current section (used when language changes)
function refreshCurrentSection() {
  showSection(appState.currentSection);
}

// Generate Plant Library HTML dynamically
function generatePlantLibraryHtml() {
  const plants = appState.plants;
  const lang = appState.language;
  let html = `
    <section>
      <h2>Plant Library</h2>
      <input id="searchInput" type="search" placeholder="Search plants..." aria-label="Search plants" />
      <div id="plantCards" class="plants-grid">
  `;
  plants.forEach(plant => {
    html += `
      <div class="plant-card" tabindex="0" onclick="showPlantDetails('${plant.id}')">
        <h3>${plant.names[lang] || plant.names.english}</h3>
        <p class="plant-description">${plant.description}</p>
      </div>
    `;
  });
  html += `</div>
      <button class="btn-secondary" onclick="showSection('home')">Back to Home</button>
    </section>
  `;
  return html;
}

// Setup Plant Library search functionality
function setupPlantLibrarySearch() {
  const searchInput = document.getElementById('searchInput');
  const plantCards = document.getElementById('plantCards');
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    Array.from(plantCards.children).forEach(card => {
      const name = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();
      card.style.display = (name.includes(query) || desc.includes(query)) ? '' : 'none';
    });
  });
}

// Show detailed plant info in a modal
function showPlantDetails(plantId) {
  const plant = appState.plants.find(p => p.id === plantId);
  if (!plant) return alert('Plant not found.');
  const lang = appState.language;
  const modalContent = `
    <div class="modal" id="plantModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabindex="-1">
      <div class="modal-content">
        <button class="modal-close" aria-label="Close" onclick="closeModal()">×</button>
        <h2 id="modalTitle">${plant.names[lang] || plant.names.english}</h2>
        <p><strong>Botanical Name:</strong> ${plant.botanical_name || 'N/A'}</p>
        <p>${plant.description}</p>
        <section>
          <h3>Traditional Uses</h3>
          <ul>${plant.traditionalUses.map(u => `<li>${u}</li>`).join('')}</ul>
        </section>
        <section>
          <h3>Scientific Validation</h3>
          <ul>${plant.modernResearch.map(r => `<li>${r}</li>`).join('')}</ul>
        </section>
        <button class="btn-primary" onclick="closeModal()">Close</button>
      </div>
    </div>`;
  document.body.insertAdjacentHTML('beforeend', modalContent);
  const modal = document.getElementById('plantModal');
  modal.focus();
}

function closeModal() {
  const modal = document.getElementById('plantModal');
  if (modal) modal.remove();
}

// Generate Quiz HTML
function generateQuizHtml() {
  return `
    <section>
      <h2>Herbal Quiz</h2>
      <p>Test your knowledge about Ayurvedic herbs and traditional medicine!</p>
      <div id="quizContainer"></div>
      <button class="btn-primary" id="startQuizBtn">Start Quiz</button>
      <button class="btn-secondary" onclick="showSection('home')">Back to Home</button>
    </section>
  `;
}

// Sample quiz data
const quizData = [
  {
    question: "Which plant is known as the 'Queen of Herbs'?",
    options: ["Neem", "Tulsi", "Aloe Vera"],
    answerIndex: 1,
    explanation: "Tulsi (Holy Basil) is widely revered for its medicinal properties."
  },
  {
    question: "Which herb is an adaptogen that reduces stress?",
    options: ["Ashwagandha", "Neem", "Brahmi"],
    answerIndex: 0,
    explanation: "Ashwagandha helps the body resist stress and builds vitality."
  }
];

// Setup Quiz listeners
function setupQuizListeners() {
  const startBtn = document.getElementById('startQuizBtn');
  const container = document.getElementById('quizContainer');
  let currentQuestion = 0;
  let score = 0;

  startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    showQuestion();
  });

  function showQuestion() {
    if(currentQuestion >= quizData.length) {
      container.innerHTML = `<p>Quiz completed! Your score: ${score} / ${quizData.length}</p>
      <button class="btn-primary" onclick="showSection('home')">Back to Home</button>`;
      return;
    }
    const q = quizData[currentQuestion];
    container.innerHTML = `
      <div class="quiz-question">${q.question}</div>
      <div class="quiz-options">${q.options.map((o,i) => `<button class="btn-secondary" data-index="${i}">${o}</button>`).join('')}</div>
      <div id="explanation"></div>
    `;
    container.querySelectorAll('.quiz-options button').forEach(button => {
      button.addEventListener('click', e => {
        const idx = parseInt(e.target.dataset.index);
        const explanationDiv = document.getElementById('explanation');
        if(idx === q.answerIndex) {
          score++;
          explanationDiv.textContent = "Correct! " + q.explanation;
        } else {
          explanationDiv.textContent = "Incorrect. " + q.explanation;
        }
        currentQuestion++;
        setTimeout(showQuestion, 3000);
      });
    });
  }
}

// Change language (stub)
function changeLanguage() {
  const select = document.getElementById('languageSelect');
  appState.language = select.value;
  refreshCurrentSection();
}

// Refresh current section (re-render)
function refreshCurrentSection() {
  showSection(appState.currentSection);
}
