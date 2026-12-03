# Acceptance Criteria
<!--
Acceptance criteria tell you when a user story is DONE. Each one must be testable: pass or fail.
Write 2–3 criteria for every user story using this format:

Given [a situation], when [the user does something], then [this should happen].

Tips:
- Number them under their story: AC1.1 and AC1.2 belong to US1.
- Describe what the user SEES, not how the code works.
- Include at least one "what if it goes wrong" case per story (empty input, no results).
- Avoid vague words like "fast," "nice," or "easy." Could a classmate test it and agree it passed?

Example:
## US1: View today's menu
- AC1.1: Given I open the App page, when it loads, then I see each dish with its name, photo and price.
- AC1.2: Given no dishes are added yet, when I open the menu, then I see "No dishes today yet."

AC - Acceptance Criteria
-->

### Feature: Dashboard
US1:Viewing Essay Topics 
As a student, I want to see a list of essay topics on the dashboard, so that I can explore the writing subjects available to me. 
- AC1.1: (Scenario 1 · Happy Path – Topics load successfully): Given I am on the EssayMinder dashboard and topics are available When the dashboard finishes loading Then I see a list of available essay writing topics And each topic displays its title and brief prompt description
- AC1.2: (Scenario 2 · Edge Case – No topics available): Given no essay topics have been added to the system yet When I open the EssayMinder dashboard Then I see a message saying "No essay topics available right now" And no broken or empty topic cards are displayed

### Feature: Dashboard
US2:Choosing a Practice Exercise
As a student, I want to browse and select a practice essay exercise that redirects me to a text editor, so that I can quickly begin practicing and organizing my thoughts around a chosen prompt
- AC2.1: (Scenario 1 · Happy Path – Selecting a topic redirects to editor): Given I am viewing the list of essay topics on the dashboard When I click on a specific topic exercise Then I am redirected to the text editor page And the selected topic prompt is displayed at the top of the editor
 
- AC2.2:  (Scenario 2 · Edge Case – Filtering or browsing with no matching topics): Given I am browsing the topics on the dashboard When I filter or search for a keyword that matches no available exercises Then I see a "No matching topics found" message And I see an option to reset my search and view all topics 


### Feature: Text Editor 
US3:Drafting and Organizing an Essay 
As a student, I want to use a text editor to draft and structure my writing, so that I can practice creating a well-organized essay.
- AC3.1: (Scenario 1 · Happy Path – Typing and organizing essay sections): Given I am on the text editor page for a chosen topic When I type my ideas into the structured essay sections (e.g., Introduction, Body, Conclusion) Then my text appears cleanly inside the editor And my live word and character counts update automatically as I writ 
- AC3.2: (Scenario 2 · Edge Case – Attempting to finish with an empty editor): Given I am on the text editor page and the writing area is empty When I click the button to finish or review my essay Then I see a reminder message saying "Please write your essay before submitting" And my session remains on the editor page so I can start writing 

