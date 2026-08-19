// js/script.js - Complete File Replacement

document.addEventListener("DOMContentLoaded", async () => {
  await loadAndDisplayLevels();
  setupLessonButtonListeners();
  setupVocabularyCardListeners();
});

async function loadAndDisplayLevels() {
  const levels = await fetchAllLevels();
  renderLessonButtons(levels);
}

function setupLessonButtonListeners() {
  const container = document.getElementById("lesson-buttons-container");
  if (!container) return;

  container.addEventListener("click", async (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const levelId = button.dataset.levelId;
    if (!levelId) return;

    setActiveLessonButton(button);
    renderLoadingState();

    const words = await fetchWordsByLevel(levelId);
    renderVocabularyCards(words);
  });
}

function setupVocabularyCardListeners() {
  const container = document.getElementById("lesson-content-container");
  if (!container) return;

  container.addEventListener("click", (event) => {
    const audioBtn = event.target.closest(".btn-audio");
    if (audioBtn) {
      speakWord(audioBtn.dataset.word);
      return;
    }

    const detailsBtn = event.target.closest(".btn-details");
    if (detailsBtn) {
      const { word, meaning, pronunciation, example } = detailsBtn.dataset;
      openWordModal(word, meaning, pronunciation, example);
    }
  });
}
