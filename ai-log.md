# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: [Date]
- **User story:**
- **What I asked:**
- **What the AI suggested:**
- **What I changed or rejected, and why:**
- **How I tested it:**
- **What I learned:**

## Entry 1: November 21, 2026
- **User story:** US1: Viewing Essay Topics & US2: Choosing a Practice Exercise
- **What I asked:** I shared my user stories and acceptance criteria for EssayMinder and asked for help setting up `index.html`, `style.css`, and `script.js`.
- **What the AI suggested:** Breaking the project into 4 steps, starting with a basic single-page HTML layout using `<main id="dashboard-section">` and a `<div id="topics-container">` for topic cards.
- **What I changed or rejected, and why:** I decided to keep everything in `index.html` using hidden views (`#dashboard-view` and `#editor-view`) instead of separate HTML pages, and added a Guest welcome screen (`#auth-view`) and category filter pills so students can filter topics by Love, Stress, Challenges, Science, and Technology.
- **How I tested it:** AC1.1 passed (all 15 topic cards render with category tags, titles, and descriptions). AC2.1 passed (clicking "Start Writing" opens the editor with the selected prompt).
- **What I learned:** Using CSS `.hidden` classes with JavaScript `classList.add()` and `classList.remove()` lets me switch views on a single HTML page without reloading.

## Entry 2: November 25, 2026
- **User story:** US1: Viewing Essay Topics (Edge Case AC1.2) & Accessibility
- **What I asked:** I pasted my initial `index.html` with inline CSS/JS and asked for enhancements to cover all my user stories.
- **What the AI suggested:** Fixing a CSS syntax typo (`- { box-sizing: border-box; }` to `* { box-sizing: border-box; }`), adding `aria-label` to the search input, and checking `topics.length === 0` before filtering in `renderTopics()`.
- **What I changed or rejected, and why:** I applied the `topics.length === 0` check in `script.js` so it shows `"No essay topics available right now."` and hides the reset button when the array is empty. I also separated my inline CSS and JS into `style.css` and `script.js`.
- **How I tested it:** AC1.2 passed when I temporarily emptied the `topics` array. AC2.2 passed when searching a random keyword showed `"No matching topics found."` and the reset button.
- **What I learned:** The `*` universal selector in CSS applies rules to all elements, whereas a dash `-` is invalid syntax and gets ignored by the browser.

## Entry 3: November 26, 2026
- **User story:** US1: Topic & Outline Setup
- **What I asked:** How to add the paragraph guide requirement from my user stories into the text editor view.
- **What the AI suggested:** Adding a `.sidebar-card` titled "Paragraph Outline Guide" above the Live Writing Stats card in `#editor-view` with bullet points explaining Introduction, Body, and Conclusion.
- **What I changed or rejected, and why:** I reused my existing `.sidebar-card` and `.feedback-list` CSS classes so the new guide matched my sidebar layout without writing extra CSS.
- **How I tested it:** Checked the editor view on both desktop and mobile screen widths; the Paragraph Outline Guide displays clearly above the word/character stats.
- **What I learned:** Reusing existing CSS classes keeps the UI consistent and avoids duplicate styling rules.

## Entry 4: November 28, 2026
- **User story:** US3: Drafting and Organizing an Essay & Receiving Basic Grammar Reminders
- **What I asked:** I shared my `script.js` with live word/character counting and basic capitalization/punctuation checks and asked how to improve it.
- **What the AI suggested:** Expanding `updateStatsAndFeedback()` to check for extra spaces and common mistakes, and validating that the editor is not empty before submitting.
- **What I changed or rejected, and why:** I kept my regex checks for starting capital letters, ending punctuation (`.!?`), extra spaces (`/\s{2,}/`), and a 100-word draft goal, plus an alert `"Please write your essay before submitting."` when the fields are blank.
- **How I tested it:** AC3.1 passed (word and character counts update live while typing across Intro, Body, and Conclusion). AC3.2 passed (clicking Review with empty boxes shows the alert and stays on the editor).
- **What I learned:** Regular expressions like `/^[A-Z]/` and `/[.!?]$/` in JavaScript can check the start and end of a string for basic grammar rules.

## Entry 5: November 30, 2026
- **User story:** US2: Progress Tracking
- **What I asked:** How to let students save completed essays and review their past writing activity over time.
- **What the AI suggested:** Adding a "Save Completed Essay" button that saves the essay title, word count, date, and text into `localStorage`, and a `renderSavedEssays()` function to display them on the dashboard.
- **What I changed or rejected, and why:** I stored completed essays under a separate `localStorage` key (`essayminder_completed_essays`) so they don't overwrite the auto-saved active drafts (`essayminder_draft_...`).
- **How I tested it:** Saved a completed test essay in the editor, returned to the dashboard, and verified that the saved essay card displayed with the correct title, date, and word count even after refreshing the page.
- **What I learned:** `JSON.stringify()` converts JavaScript arrays/objects into strings for `localStorage`, and `JSON.parse()` turns them back into usable arrays when loading the page.