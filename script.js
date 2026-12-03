"use strict";

const topics = [
    {
        id: "love-unconditional",
        category: "Love",
        title: "The Meaning of Unconditional Love and Kindness",
        description: "Explore how empathy, patience, and selfless care strengthen relationships between family, friends, and communities."
    },
    {
        id: "love-self-love",
        category: "Love",
        title: "Why Self-Love Matters Before Loving Others",
        description: "Discuss how self-respect and personal well-being shape healthy friendships and relationships."
    },
    {
        id: "love-digital-age",
        category: "Love",
        title: "Modern Relationships in the Digital Age",
        description: "Analyze how messaging apps and social media have changed the way people express affection."
    },
    {
        id: "stress-academic-pressure",
        category: "Stress",
        title: "Managing Academic Stress and Exam Pressure",
        description: "Examine the causes of student stress and strategies for balancing schoolwork and personal well-being."
    },
    {
        id: "stress-sleep-habits",
        category: "Stress",
        title: "The Connection Between Sleep and Daily Stress",
        description: "Explain how proper rest and healthy routines help students stay calm and focused."
    },
    {
        id: "stress-mindfulness",
        category: "Stress",
        title: "Healthy Outlets for Overcoming Anxiety",
        description: "Compare stress-relief habits such as exercise, journaling, and music."
    },
    {
        id: "challenges-failure-growth",
        category: "Challenges",
        title: "Turning Failure into a Stepping Stone for Success",
        description: "Reflect on how setbacks build resilience, confidence, and problem-solving skills."
    },
    {
        id: "challenges-stepping-out",
        category: "Challenges",
        title: "Stepping Outside Your Comfort Zone",
        description: "Write about why facing unfamiliar challenges is important for personal growth."
    },
    {
        id: "challenges-time-management",
        category: "Challenges",
        title: "Overcoming Procrastination as a Student",
        description: "Identify why students delay tasks and outline practical habits to stay disciplined."
    },
    {
        id: "science-space-exploration",
        category: "Science",
        title: "Why Humanity Should Continue Exploring Space",
        description: "Debate whether governments should invest in space missions or focus on problems on Earth."
    },
    {
        id: "science-climate-innovation",
        category: "Science",
        title: "Renewable Energy and the Future of Our Planet",
        description: "Discuss how solar, wind, and clean innovations can help address climate change."
    },
    {
        id: "science-human-brain",
        category: "Science",
        title: "How Curiosity Drives Scientific Discovery",
        description: "Explain how asking questions has led to important scientific discoveries."
    },
    {
        id: "tech-ai-education",
        category: "Technology",
        title: "Artificial Intelligence in the Classroom",
        description: "Discuss the benefits and possible drawbacks of students using AI tools."
    },
    {
        id: "tech-screen-time",
        category: "Technology",
        title: "Are Smartphones Helping or Hurting Communication?",
        description: "Evaluate how smartphones affect conversations and concentration."
    },
    {
        id: "tech-future-careers",
        category: "Technology",
        title: "Preparing Students for Jobs of the Future",
        description: "Analyze which skills students need as technology changes the workplace."
    }
];




const $ = (id) => document.getElementById(id);

const authView = $("auth-view");
const appShell = $("app-shell");

const dashboardView = $("dashboard-view");
const editorView = $("editor-view");
const progressView = $("progress-view");

const guestSigninBtn = $("guest-signin-btn");
const signoutBtn = $("signout-btn");

const navDashboard = $("nav-dashboard");
const navEditor = $("nav-editor");
const navProgress = $("nav-progress");

const topicsGrid = $("topics-grid");
const topicsEmptyState = $("topics-empty-state");
const emptyStateMessage = $("empty-state-message");

const topicSearch = $("topic-search");
const resetSearchBtn = $("reset-search-btn");
const emptyResetBtn = $("empty-reset-btn");

const filterPills = document.querySelectorAll(".filter-pill");

const activeTopicCategory = $("active-topic-category");
const activeTopicTitle = $("active-topic-title");
const activeTopicDesc = $("active-topic-desc");

const essayTitle = $("essay-title");
const introInput = $("intro-input");
const bodyInput = $("body-input");
const conclusionInput = $("conclusion-input");

const wordCountEl = $("word-count");
const charCountEl = $("char-count");

const feedbackList = $("feedback-list");
const saveStatus = $("save-status");

const reviewResult = $("review-result");


/* 3. APPLICATION SETTINGS */

const DRAFT_PREFIX = "essayminder_draft_";
const HISTORY_KEY = "essayminder_completed_essays";
const GUEST_KEY = "essayminder_guest_active";

let currentTopicId = "general";
let currentTopic = null;
let selectedCategory = "All";


function getHistory() {
    try {
        const saved = JSON.parse(localStorage.getItem(HISTORY_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        console.error("Unable to load essay history:", error);
        return [];
    }
}


function saveHistory(history) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}


function getDraftKey() {
    return DRAFT_PREFIX + currentTopicId;
}


function saveDraft() {
    const draft = {
        title: essayTitle.value,
        intro: introInput.value,
        body: bodyInput.value,
        conclusion: conclusionInput.value,
        updatedAt: new Date().toISOString()
    };

    try {
        localStorage.setItem(
            getDraftKey(),
            JSON.stringify(draft)
        );

        saveStatus.textContent = "Draft saved automatically";
        updateDashboardStats();

    } catch (error) {
        saveStatus.textContent = "Unable to save draft";
        console.error("Draft saving error:", error);
    }
}


function loadDraft() {
    let draft = null;

    try {
        draft = JSON.parse(localStorage.getItem(getDraftKey()));
    } catch (error) {
        console.error("Unable to load draft:", error);
    }

    essayTitle.value = draft?.title || "";
    introInput.value = draft?.intro || "";
    bodyInput.value = draft?.body || "";
    conclusionInput.value = draft?.conclusion || "";

    updateStatsAndFeedback();
}


function clearCurrentDraft() {
    localStorage.removeItem(getDraftKey());

    essayTitle.value = "";
    introInput.value = "";
    bodyInput.value = "";
    conclusionInput.value = "";

    updateStatsAndFeedback();

    saveStatus.textContent = "Draft cleared";
    updateDashboardStats();
}


function enterAsGuest() {
    localStorage.setItem(GUEST_KEY, "true");

    authView.classList.add("hidden");
    appShell.classList.remove("hidden");

    showView(dashboardView);
    renderTopics();
    updateDashboardStats();
}


guestSigninBtn.addEventListener("click", enterAsGuest);


signoutBtn.addEventListener("click", () => {
    localStorage.removeItem(GUEST_KEY);

    appShell.classList.add("hidden");
    authView.classList.remove("hidden");
});



function showView(view) {
    dashboardView.classList.add("hidden");
    editorView.classList.add("hidden");
    progressView.classList.add("hidden");

    view.classList.remove("hidden");

    navDashboard.classList.toggle(
        "active",
        view === dashboardView
    );

    navEditor.classList.toggle(
        "active",
        view === editorView
    );

    navProgress.classList.toggle(
        "active",
        view === progressView
    );

    if (view === dashboardView) {
        updateDashboardStats();
    }

    if (view === progressView) {
        renderProgress();
    }
}


navDashboard.addEventListener("click", () => {
    showView(dashboardView);
});


navEditor.addEventListener("click", () => {
    openEditor(null);
});


navProgress.addEventListener("click", () => {
    showView(progressView);
});


$("back-to-dashboard").addEventListener("click", () => {
    showView(dashboardView);
});


$("progress-write-btn").addEventListener("click", () => {
    openEditor(null);
});


$("history-start-btn").addEventListener("click", () => {
    openEditor(null);
});


function renderTopics() {
    topicsGrid.innerHTML = "";

    const query = topicSearch.value.trim().toLowerCase();

    const filteredTopics = topics.filter(topic => {
        const matchesCategory =
            selectedCategory === "All" ||
            topic.category === selectedCategory;

        const searchableText = (
            topic.title + " " +
            topic.description + " " +
            topic.category
        ).toLowerCase();

        const matchesSearch = searchableText.includes(query);

        return matchesCategory && matchesSearch;
    });

    resetSearchBtn.classList.toggle(
        "hidden",
        !query && selectedCategory === "All"
    );

    if (filteredTopics.length === 0) {
        topicsEmptyState.classList.remove("hidden");

        emptyStateMessage.textContent =
            "No matching topics found.";

        return;
    }

    topicsEmptyState.classList.add("hidden");

    filteredTopics.forEach(topic => {
        const card = document.createElement("article");
        card.className = "topic-card";

        const content = document.createElement("div");

        const tag = document.createElement("span");
        tag.className = "topic-tag tag-" + topic.category;
        tag.textContent = topic.category;

        const title = document.createElement("h3");
        title.textContent = topic.title;

        const description = document.createElement("p");
        description.textContent = topic.description;

        content.append(tag, title, description);

        const button = document.createElement("button");
        button.className = "btn btn-primary";
        button.textContent = "Start Writing →";

        button.addEventListener("click", () => {
            openEditor(topic);
        });

        card.append(content, button);

        topicsGrid.appendChild(card);
    });
}


topicSearch.addEventListener("input", renderTopics);


filterPills.forEach(pill => {
    pill.addEventListener("click", () => {

        filterPills.forEach(button => {
            button.classList.remove("active");
        });

        pill.classList.add("active");

        selectedCategory = pill.dataset.category;

        renderTopics();
    });
});


function resetFilters() {
    topicSearch.value = "";
    selectedCategory = "All";

    filterPills.forEach(pill => {
        pill.classList.toggle(
            "active",
            pill.dataset.category === "All"
        );
    });

    renderTopics();
}


resetSearchBtn.addEventListener("click", resetFilters);
emptyResetBtn.addEventListener("click", resetFilters);



function openEditor(topic = null) {
    currentTopic = topic;

    currentTopicId = topic ? topic.id : "general";

    if (topic) {
        activeTopicCategory.textContent =
            topic.category + " Prompt";

        activeTopicTitle.textContent = topic.title;

        activeTopicDesc.textContent =
            topic.description;

    } else {
        activeTopicCategory.textContent =
            "Free Writing Mode";

        activeTopicTitle.textContent =
            "General Practice";

        activeTopicDesc.textContent =
            "Write about any topic you choose. Organize your ideas into an introduction, body, and conclusion.";
    }

    reviewResult.classList.add("hidden");

    loadDraft();

    showView(editorView);
}




function getEssayText() {
    return [
        introInput.value,
        bodyInput.value,
        conclusionInput.value
    ].filter(Boolean).join("\n\n");
}


function countWords(text) {
    return text.trim()
        ? text.trim().split(/\s+/).length
        : 0;
}


function updateStatsAndFeedback() {
    const text = getEssayText();

    const words = countWords(text);
    const characters = text.length;

    wordCountEl.textContent = words;
    charCountEl.textContent = characters;

    const tips = [];

    if (!introInput.value.trim()) {
        tips.push(
            "Add an introduction with a clear opening and thesis statement."
        );
    }

    if (!bodyInput.value.trim()) {
        tips.push(
            "Develop your main ideas in the body paragraph."
        );
    }

    if (!conclusionInput.value.trim()) {
        tips.push(
            "Add a conclusion to summarize your ideas."
        );
    }

    if (text && !/^[A-Z]/.test(text.trim())) {
        tips.push(
            "Start your essay with a capital letter."
        );
    }

    if (text && !/[.!?]$/.test(text.trim())) {
        tips.push(
            "Check the punctuation at the end of your essay."
        );
    }

    if (/\s{2,}/.test(text)) {
        tips.push(
            "Check for extra spaces between words."
        );
    }

    if (words > 0 && words < 100) {
        tips.push(
            "Your essay has fewer than 100 words. Add more supporting details."
        );
    }

    if (
        words >= 100 &&
        introInput.value.trim() &&
        bodyInput.value.trim() &&
        conclusionInput.value.trim()
    ) {
        tips.push(
            "Great work! All three essay sections have content."
        );
    }

    if (words === 0) {
        tips.push(
            "Start writing to receive writing reminders."
        );
    }

    feedbackList.innerHTML = "";

    tips.forEach(tip => {
        const li = document.createElement("li");
        li.textContent = tip;
        feedbackList.appendChild(li);
    });
}



[
    essayTitle,
    introInput,
    bodyInput,
    conclusionInput
].forEach(field => {

    field.addEventListener("input", () => {
        saveDraft();
        updateStatsAndFeedback();

        reviewResult.classList.add("hidden");
    });

});
function reviewEssay() {
    const text = getEssayText().trim();

    if (!text) {
        alert("Please write your essay before submitting.");
        return false;
    }

    updateStatsAndFeedback();

    const words = countWords(text);
    const issues = [];

    if (!introInput.value.trim()) {
        issues.push("Your introduction is missing.");
    }

    if (!bodyInput.value.trim()) {
        issues.push("Your body paragraph is missing.");
    }

    if (!conclusionInput.value.trim()) {
        issues.push("Your conclusion is missing.");
    }

    if (words < 100) {
        issues.push(
            "Consider adding more details. Your essay has fewer than 100 words."
        );
    }

    if (!/[.!?]$/.test(text)) {
        issues.push(
            "Check the punctuation at the end of your essay."
        );
    }

    reviewResult.classList.remove("hidden");
    reviewResult.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Essay Review";

    const count = document.createElement("p");
    count.textContent =
        "Your essay contains " + words +
        " words and " + text.length + " characters.";

    reviewResult.append(heading, count);

    if (issues.length > 0) {
        const message = document.createElement("p");
        message.textContent = "Suggestions to improve your essay:";
        message.style.marginTop = "10px";

        const ul = document.createElement("ul");
        ul.style.paddingLeft = "20px";

        issues.forEach(issue => {
            const li = document.createElement("li");
            li.textContent = issue;
            ul.appendChild(li);
        });

        reviewResult.append(message, ul);

    } else {
        const success = document.createElement("p");

        success.textContent =
            "Great job! Your essay has all three sections and meets the 100-word practice goal.";

        success.style.color = "var(--success)";

        reviewResult.appendChild(success);
    }

    return true;
}


$("review-essay-btn").addEventListener("click", reviewEssay);
$("clear-draft-btn").addEventListener("click", () => {

    if (confirm("Are you sure you want to clear this draft?")) {

        clearCurrentDraft();

        reviewResult.classList.add("hidden");
    }

});


function finishEssay() {
    const text = getEssayText().trim();

    if (!text) {
        alert("Please write your essay before submitting.");
        return;
    }

    const title = essayTitle.value.trim() ||
        (currentTopic ? currentTopic.title : "Untitled Essay");

    if (
        !introInput.value.trim() ||
        !bodyInput.value.trim() ||
        !conclusionInput.value.trim()
    ) {
        const proceed = confirm(
            "Some essay sections are empty. Do you still want to save this essay?"
        );

        if (!proceed) {
            return;
        }
    }

    const history = getHistory();

    const completedEssay = {
        id: Date.now().toString(),
        title: title,
        topic: currentTopic ? currentTopic.title : "Free Writing",
        category: currentTopic ? currentTopic.category : "General",

        intro: introInput.value,
        body: bodyInput.value,
        conclusion: conclusionInput.value,

        words: countWords(text),
        characters: text.length,

        completedAt: new Date().toISOString()
    };

    history.unshift(completedEssay);

    saveHistory(history);

    localStorage.removeItem(getDraftKey());

    alert("Your essay has been saved successfully!");

    clearCurrentDraft();

    showView(progressView);
}


$("save-essay-btn").addEventListener("click", finishEssay);


function getDraftCount() {
    let count = 0;

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);

        if (key && key.startsWith(DRAFT_PREFIX)) {
            try {
                const draft = JSON.parse(
                    localStorage.getItem(key)
                );

                if (
                    draft &&
                    [
                        draft.intro,
                        draft.body,
                        draft.conclusion
                    ].some(value => value && value.trim())
                ) {
                    count++;
                }

            } catch (error) {
                console.error("Draft counting error:", error);
            }
        }
    }

    return count;
}


function updateDashboardStats() {
    const history = getHistory();

    const totalWords = history.reduce(
        (sum, essay) => sum + (Number(essay.words) || 0),
        0
    );

    $("dashboard-completed").textContent = history.length;
    $("dashboard-words").textContent = totalWords;
    $("dashboard-drafts").textContent = getDraftCount();
}

function renderProgress() {
    const history = getHistory();

    const totalWords = history.reduce(
        (sum, essay) => sum + (Number(essay.words) || 0),
        0
    );

    const average = history.length
        ? Math.round(totalWords / history.length)
        : 0;

    $("progress-completed").textContent = history.length;
    $("progress-words").textContent = totalWords;
    $("progress-average").textContent = average;

    const goal = Math.min(100, average);

    $("goal-progress").style.width = goal + "%";

    $("goal-text").textContent = history.length
        ? "Average essay length: " + average +
          " words. Your practice goal is 100 words per essay."
        : "Complete your first essay to start tracking your goal.";

    const historyList = $("history-list");

    historyList.innerHTML = "";

    $("history-empty").classList.toggle(
        "hidden",
        history.length > 0
    );

    history.forEach(essay => {
        const card = document.createElement("article");
        card.className = "history-card";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = essay.title;

        const topic = document.createElement("p");
        topic.textContent =
            essay.topic + " • " + essay.words + " words";

        const date = document.createElement("p");

        date.textContent =
            "Completed: " +
            new Date(essay.completedAt).toLocaleString();

        details.append(title, topic, date);

        const actions = document.createElement("div");
        actions.className = "history-actions";

        const reviewButton = document.createElement("button");
        reviewButton.className = "btn btn-secondary btn-sm";
        reviewButton.textContent = "Review";

        reviewButton.addEventListener("click", () => {
            reviewSavedEssay(essay.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn btn-danger btn-sm";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteEssay(essay.id);
        });

        actions.append(reviewButton, deleteButton);

        card.append(details, actions);

        historyList.appendChild(card);
    });

    updateDashboardStats();
}

function reviewSavedEssay(id) {
    const essay = getHistory().find(
        item => item.id === id
    );

    if (!essay) {
        alert("Essay not found.");
        return;
    }

    currentTopicId = "review-" + essay.id;
    currentTopic = null;

    activeTopicCategory.textContent = "Saved Essay";
    activeTopicTitle.textContent = essay.title;

    activeTopicDesc.textContent =
        "Reviewing a previously completed essay.";

    essayTitle.value = essay.title;
    introInput.value = essay.intro;
    bodyInput.value = essay.body;
    conclusionInput.value = essay.conclusion;

    reviewResult.classList.add("hidden");

    updateStatsAndFeedback();

    showView(editorView);

    saveStatus.textContent = "Viewing saved essay";
}

function deleteEssay(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this completed essay?"
    );

    if (!confirmed) {
        return;
    }

    const updatedHistory = getHistory().filter(
        essay => essay.id !== id
    );

    saveHistory(updatedHistory);

    renderProgress();
}
if (localStorage.getItem(GUEST_KEY) === "true") {
    enterAsGuest();
}
