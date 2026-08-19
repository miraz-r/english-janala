// js/ui.js - Complete File Replacement

/**
 * Renders lesson buttons dynamically based on API level data
 */
function renderLessonButtons(levels) {
  const container = document.getElementById("lesson-buttons-container");
  if (!container) return;

  container.innerHTML = "";

  if (!levels || levels.length === 0) {
    container.innerHTML = `
      <p class="text-red-500 font-poppins text-sm">
        Failed to load lessons. Please check your connection.
      </p>
    `;
    return;
  }

  levels.forEach((level) => {
    const button = document.createElement("button");
    button.className =
      "btn btn-outline border-indigo-500 text-indigo-600 hover:bg-indigo-600 hover:border-indigo-600 hover:text-white font-poppins text-sm btn-sm md:btn-md gap-2 rounded-lg transition-colors";

    button.dataset.levelId = level.level_no || level.id;

    button.innerHTML = `
      <i class="fa-solid fa-book-open"></i>
      <span>Lesson -${level.level_no || level.id}</span>
    `;

    container.appendChild(button);
  });
}

/**
 * Highlights active lesson button
 */
function setActiveLessonButton(activeBtn) {
  const allButtons = document.querySelectorAll(
    "#lesson-buttons-container button",
  );

  allButtons.forEach((btn) => {
    btn.classList.remove("bg-indigo-600", "text-white", "border-indigo-600");
    btn.classList.add("btn-outline", "text-indigo-600");
  });

  activeBtn.classList.remove("btn-outline");
  activeBtn.classList.add("bg-indigo-600", "text-white", "border-indigo-600");
}

/**
 * Displays loading spinner
 */
function renderLoadingState() {
  const container = document.getElementById("lesson-content-container");
  if (!container) return;

  container.innerHTML = `
    <div class="flex flex-col items-center justify-center gap-3 py-10">
      <span class="loading loading-spinner loading-lg text-primary"></span>
      <p class="font-poppins text-slate-500 text-sm">Loading vocabulary...</p>
    </div>
  `;
}

/**
 * Uses Web Speech API to pronounce text
 */
function speakWord(word) {
  if (!word) return;
  if ("speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  } else {
    alert("Audio speech synthesis is not supported in your browser.");
  }
}

/**
 * Populates and opens the word modal
 */
function openWordModal(word, meaning, pronunciation, example) {
  document.getElementById("modal-word-title").innerText = word || "N/A";
  document.getElementById("modal-word-meaning").innerText =
    `অর্থ: ${meaning || "N/A"}`;
  document.getElementById("modal-word-pronunciation").innerText =
    pronunciation || "N/A";
  document.getElementById("modal-word-example").innerText =
    example || "No usage context provided.";

  const modal = document.getElementById("word_modal");
  if (modal) modal.showModal();
}

/**
 * Renders vocabulary cards
 */
function renderVocabularyCards(words) {
  const container = document.getElementById("lesson-content-container");
  if (!container) return;

  container.innerHTML = "";

  if (!words || words.length === 0) {
    container.innerHTML = `
      <div class="text-center py-10">
        <p class="font-hind text-gray-400 text-sm md:text-base mb-2">কোন শব্দ পাওয়া যায়নি</p>
        <h3 class="font-hind text-slate-800 text-2xl md:text-3xl font-bold">No Words Found</h3>
      </div>
    `;
    return;
  }

  const grid = document.createElement("div");
  grid.className =
    "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full text-left";

  words.forEach((item) => {
    const card = document.createElement("div");
    card.className =
      "bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between space-y-4";

    card.innerHTML = `
      <div>
        <h4 class="text-xl font-bold text-slate-900 font-poppins">${item.word || "N/A"}</h4>
        <p class="text-slate-500 text-sm font-poppins mt-1">Meaning / অর্থ: <span class="font-hind text-slate-800 font-semibold">${item.meaning || "N/A"}</span></p>
        <p class="text-slate-400 text-xs font-poppins mt-1">Pronunciation: /${item.pronunciation || "N/A"}/</p>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-slate-100">
        <button 
          class="btn-audio btn btn-circle btn-ghost btn-sm text-sky-500 hover:bg-sky-50" 
          data-word="${item.word || ""}"
          aria-label="Listen Pronunciation">
          <i class="fa-solid fa-volume-high text-base pointer-events-none"></i>
        </button>

        <button 
          class="btn-details btn btn-ghost btn-xs font-poppins text-indigo-600 hover:text-indigo-800"
          data-word="${item.word || ""}"
          data-meaning="${item.meaning || ""}"
          data-pronunciation="${item.pronunciation || ""}"
          data-example="${item.when_to_use || item.example || ""}">
          When to use <i class="fa-solid fa-circle-info ml-1 pointer-events-none"></i>
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  container.appendChild(grid);
}
