Task Tracker App Improvements
1. Improve the form validation, to prevent submitting empty task titles, also validate the priority and due date. This will help in maintaining accurate data and reduce unnecessary requests to the backend

2. Improve state  management to avoid accidental loss of updates. Current implementation is using existing state values to update tasks, so if multiple updates happen quickly outdated state could be used to update  tasks.

3. Error handling.
    * Handle failed GET, POST, PUT and  DELETE requests
    * Display error messages when an operation fails
    * Check HTTP response statuses  before processing responses.
Users may not know what went wrong if a request fails, as there is no error message. This will make the application user-friendly and more reliable. 

4. Add loading indicators.
    * Disable the Add button while a task is submitting
    * Show a spinner or loading message while tasks are being fetched
    * Provide feedback while editing or deleting tasks.
This is because users may click buttons multiple times, causing duplicate entries, or they think application is frozen. 

## Prompts and AI tools used to explore the App

Used ChatGPT

## First Prompt
As a senior developer, go through the lines of code below and help me understand how it works, tell me like you are speaking to a beginner, what each part of the code does and how each piece fits together. Be concise and straight to the point.

## Second Prompt
List 3 or 4 things that needs to be improved in the application and why it should be improved

## One thing AI missed and how I noticed
The application repeated similar logic in several places breaking the DRY principle (Don't Repeat Yourself)
AI missed to point it out while  explaining the application. I noticed it while i was reviewing the code AI brokedown.