# My Portfolio - JavaScript Assignment

This is my simple portfolio with a photo, resume sections, hobbies, and a demonstration contact form. It uses plain HTML, CSS, and JavaScript.

## Open the website

1. Download the complete ZIP and extract all seven files into one folder.
2. Open `index.html` in Chrome, Edge, Firefox, or another browser.
3. Keep the exact filenames together. No installation or build command is needed.

Use the ZIP so the files keep their correct names. A file renamed to `style(3).css` will not load when the HTML asks for `style.css`. The same applies to `script.js`, `profile.jpg`, and the HTML pages.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Main portfolio with all six required features |
| `hobbies.html` | Hobbies with clickable details |
| `contact.html` | Separate contact form page |
| `style.css` | Shared styling, phone layout, and dark colors |
| `script.js` | All JavaScript, labeled by assignment requirement |
| `profile.jpg` | The original supplied photo |
| `README.md` | These instructions and feature explanations |

The greeting uses `const studentName = 'Sergio';` near the top of `script.js`. Change that one value if this portfolio needs a different name. The resume keeps the supplied age of 21 and expected graduation of Spring 2028.

## Part A: warm-up tasks

- **A1:** `script.js` is linked in the head with `defer` and logs `JavaScript is connected!`.
- **A2:** A name constant, a study-year number, and a skills array are printed in the console.
- **A3:** A function takes one name and returns a welcome message; it is called with two different names.
- **A4:** Three `querySelector` calls select and log the header, theme button, and greeting paragraph.
- **A5:** Clicking the header prints a message every time.

Open the browser developer tools and choose Console to see these results.

## Part B: required features

- **B1 - Greeting:** My header uses my configured name and the visitor's local hour for morning, afternoon, evening, or late-night greetings.
- **B2 - Dark mode:** The theme button switches the whole page between the blue light theme and dark colors, and its label changes with the mode.
- **B3 - Cards:** Three buttons about soccer, working out, and food reveal extra details when clicked, highlight when open, and close when clicked again.
- **B4 - List:** Visitors can suggest skills for me to learn by clicking Add Skill or pressing Enter, and remove each suggestion with its own button.
- **B5 - Counter:** The contact message shows its current length out of 500 characters and changes color at 450 characters.
- **B6 - Contact form:** A valid submission displays the visitor's name and selected reason without reloading, then clears the form and returns the counter to zero.

## Part C: four bonuses

- **C2 - Likes:** The Likes button counts clicks using a variable outside its listener.
- **C3 - No duplicates:** Skill suggestions are compared without extra outside spaces or differences in capitalization.
- **C4 - One card at a time:** Opening one interest card closes the other open card.
- **C5 - Remember dark mode:** The browser saves the theme with `localStorage` and restores it after a refresh.

C1, the back-to-top button, is not included. These four bonuses cover up to 8 bonus points under the supplied rubric.

## Checks to repeat before submitting

- See the connection message, variables, two function results, and three elements in the Console.
- Click the header several times and confirm that each click is logged.
- Check the greeting; `getGreeting(8)`, `getGreeting(14)`, `getGreeting(19)`, and `getGreeting(23)` in the Console show the four ranges.
- Toggle dark mode, refresh, and confirm the saved mode and matching button label.
- Open and close each card; check that only one stays open.
- Add a skill by clicking and another by pressing Enter; reject blank and repeated entries; remove an item.
- Type 450 characters into the message to see the warning, then delete text to remove the warning.
- Try submitting empty fields, an invalid email, and a short message; the browser should stop them.
- Submit a valid sample and check that the thank-you includes the name and reason, clears the fields, and resets the counter.
- Click Likes several times and check the count.
- Check every page at phone width and desktop width, and check for Console errors.

## Limits and troubleshooting

The contact form is a class demonstration. It checks entries but does not email or save messages. Skill suggestions and likes reset when the page reloads. Only the theme is saved in the browser.

If browser storage is blocked, the theme still switches for the current visit but cannot be remembered after a refresh. The script catches that error. JavaScript must be enabled for the interactive features; the form button stays disabled if the script cannot load.

Earlier individual downloads acquired different filenames, which can break relative links. This ZIP keeps the stylesheet, script, photo, and pages together with matching names. Extract it into a fresh folder before opening it.

## GitHub submission

The assignment allows an existing public repository or a new public repository named `js-portfolio-assignment`. The intended class repository has not been identified or updated from this package yet.

1. Review the files and add them to the root of the intended public repository.
2. Make meaningful commits as you review and make your own changes, such as `Add JavaScript greeting and dark mode` or `Test the skill list and contact form`.
3. Verify the files in GitHub, replace the pending repository URL below, and submit that URL to your class.
4. Optionally enable GitHub Pages under Settings > Pages > Deploy from a branch, selecting the branch containing these files and `/(root)`.

- Repository URL: pending - add the actual public repository URL before submission.
- GitHub Pages URL: optional - add the actual published URL after enabling Pages.

This package does not contain a custom GitHub Actions workflow. If the previous broken `.github/workflows/main.yml` still exists in your repository, it needs a separate review; uploading these files will not remove it.

Publishing instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## AI assistance

ChatGPT helped adapt the existing portfolio, write the JavaScript and CSS, and check the features. Review the code so you can explain it and make changes yourself. Before submitting, add an honest account of your own contributions:

- My changes: [describe the changes I personally made].
- My tests: [describe the checks I personally performed].
