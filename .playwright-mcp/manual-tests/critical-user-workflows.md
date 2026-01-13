# Manual Test Cases for Critical User Workflows

This document outlines comprehensive manual test cases for the most critical user workflows on the Elaborate Snickerdoodle web application. Each test case is described in natural language and can be used as part of a formal test plan.

---

## 1. Viewing the Article List

**Steps:**
1. Navigate to the homepage: https://elaborate-snickerdoodle-8745b3.netlify.app/
2. Observe the presence of a banner, user information, and navigation/filter options.
3. Confirm that a list of articles is displayed, each showing the title, author, date, up-votes, comments, and topic.

**Expected Result:**
- The homepage loads successfully and displays a list of articles with all relevant metadata.

---

## 2. Filtering Articles by Topic

**Steps:**
1. On the homepage, locate the topic filter buttons (e.g., "Football", "Cooking", "Coding").
2. Click the "Football" topic button.
3. Observe that the article list updates to show only articles related to the selected topic.
4. Verify that each article in the list is tagged with the "football" topic.

**Expected Result:**
- Only articles matching the selected topic are displayed. The filter is visually indicated as active.

---

## 3. Viewing an Individual Article

**Steps:**
1. From the filtered article list, click on the title of an article (e.g., "Agility Training Drills For Football Players").
2. Confirm that the article detail page loads, displaying the article's title, author, date, image, and full content.
3. Verify the presence of the vote count, voting buttons, and a comment section.

**Expected Result:**
- The article detail page displays all relevant information and interactive elements.

---

## 4. Voting on an Article

**Steps:**
1. On the article detail page, locate the voting section.
2. Click the "Yes" button to up-vote the article.
3. Observe that the vote count increases by one and the "Yes" button is visually activated.

**Expected Result:**
- The vote is registered, the count updates, and the button reflects the user's action.

---

## 5. Adding a Comment to an Article

**Steps:**
1. On the article detail page, scroll to the comment section.
2. Enter a comment in the provided textbox (e.g., "Great article! Very helpful tips.").
3. Click the "Add Comment" button.
4. Observe that a success message appears and the new comment is added to the top of the comment list, showing the correct user and timestamp.

**Expected Result:**
- The comment is posted successfully, appears immediately, and is attributed to the current user.

---

## Notes
- All steps were performed as the user "tickle122".
- The workflows above represent the most critical user interactions for the platform.
- Additional workflows (e.g., sorting, deleting comments, or interacting with other topics) can be added as needed.
