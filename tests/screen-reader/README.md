# Screen-reader tests: Tech Helps application

These scripts drive real screen readers through the 8-step Tech Helps test and log every phrase spoken, word for word. They use [Guidepup](https://www.guidepup.dev).

- `nvda.mjs`: NVDA on Windows, in Chrome
- `voiceover.mjs`: VoiceOver on macOS, in Safari

The GitHub Actions workflow `.github/workflows/screen-reader.yml` runs both against the civic and community copies of the form. It runs on every push that changes a Tech Helps page, form.js or these tests, and you can also start it by hand from the Actions tab. Logs are saved as run artifacts and committed to `tests/screen-reader/results/`.

Pass or fail is for a person to judge from the logs. The scripts record what was spoken; they don't assert.
