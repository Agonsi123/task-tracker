# Redesign of Task Tracker App

* Changed the layout, colors, fonts and spacing to improve the user experience and make the app more visually appealing.

* The Theme for this project is majorly #6d28d9 and #f5b301
Main colours
* Purple: #6D28D9 (title + main buttons)
* Gold: #F5B301 (Add button)
* Red: #DC2626 (Delete button)
* red: Cancel button
* green: Save button


Supporting colours
* Dark text: #1F1B2E (text on the gold button)
* Light purple: #F3EEFF (table header background)
* Border grey: #E5E7EB (table lines)
* White: #FFFFFF (text on buttons)

* Changed the color of the App name to align with the theme of the project.

* Font: Inter

* Spacing: 4/6/8/16/24px
4px for checkbox to task text
6px for button padding
8px between buttons (view/edit/delete)
16px for padding inside task cards and inputs 
24px for between sections (inputs and filters list)


* Redesigned the filter control button, such that when a tab is active, it takes the gold color, when not active it takes the purple color

* Improved part of the form validation, particularly the input field to prevent submitting empty task titles.

# AI tools and prompts used
* Made use of GitHub Copilot
Prompts: 
* Kindly move the inline styles in the App.jsx into an App.css file

* Using the App.jsx and App.css files you created earlier, redesign this tracker app with the following criteria:
*Theme: Purple and Gold (#6d2b29 and #f5b301)
*The table header should have a background of #f3eeff

* Is it okay to have two Class Names in a jsx syntax? If not give me the right code as i need to style the buttons differently after the general style, using Vanilla css

* Style this table such that the content of the table header vertically aligns with the content of the body. Let the backgound of the table header be #f3eeff, let the table border be #e5e7eb. Let the gap between the buttons in the table be 8px, let the padding of each row be 16px. use vanilla css

* You are a senior developer, Look at the App.jsx file i sent to you. The tracker is submitting empty task. Without complicating the already existing code, Improve the form validation, to prevent submitting empty task titles, also validate the priority and due date.
Give me only the new changes and tell me where to insert it in my code.

# How I checked AI responses
I checked the code given by AI line by line. I code it myself so i can see the errors as i do.

Ai got the first design i prompted it to do wrong. So i prompted in stages.