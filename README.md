# TeamUp

A responsive React and Vite prototype for finding hackathon teammates in Kazakhstan. It connects two demo roles in one browser.

[Figma Slides](https://www.figma.com/slides/zQcWUE6ITk7XhTW179YWri/TeamUp-UX-UI-Final-Defense?node-id=3-2) · [Two-speaker defense script and 13 questions](./DEFENSE.md)

[Participant prototype](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=62-7&node-id=64-683&starting-point-node-id=64%3A683&scaling=contain&content-scaling=fixed) · [Captain prototype](https://www.figma.com/proto/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?page-id=5-5&node-id=26-2&starting-point-node-id=26%3A2&scaling=contain&content-scaling=fixed) · [Design file](https://www.figma.com/design/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?node-id=64-683) · [Event components](https://www.figma.com/design/MaUDyi53fVNGWNaPuBI1fT/UX-UI-Final?node-id=79-42)

## Run the demo

Use Node.js 22.12+ or a compatible newer release and npm. The project was built with Node.js 26.

On Windows, double-click `Start-TeamUp.cmd` to install missing dependencies and open the demo on port 5173. Keep the terminal open for the local demo link on slide 13. For a manual start, use the following commands.

```sh
npm ci
npm run dev
```

Open the local Vite URL. For a production build run `npm run build`, then `npm run preview`. Keep the same host, port and browser profile throughout a demonstration. Local storage is isolated by origin.

1. Open **Create team** and enter the captain demo. Try **Continue** on the blank form. Select **Use example** for Steppe Lab at YouthEra. Qazaq Coders is already a published example.
2. Save and resume a draft or continue through Skills and Review. Publish and view the announcement.
3. Click **Discover**. Search for Steppe Lab, inspect the captain and apply as a UI/UX designer. Reopen the team to see the duplicate guard.
4. Click **My teams** and choose **Applicants** on Steppe Lab. View the profile, decline, restore from Archive, then accept. The accepted role consumes one spot.
5. Click **Discover** to switch to the participant. Open **Applications**, refresh, and check the accepted status. To start over, choose **My profile** and **Reset demo data**.

The two Figma flows use independent presentation sessions with preset values. The web app supports typed input, editable profiles, a saved draft, multiple published listings and a shared application record. The captain can review applications across the sample teams for demonstration. An application contains a snapshot of the profile at submission.

No backend, real authentication, event registration, email delivery, chat or cross-device sync is included. Avoid entering personal data. The app uses localStorage under `teamup.demo.v1`. Fonts and artwork are served locally. Following an external event or portfolio link leaves the demo.

## Verification

```sh
npm test
npx playwright install chromium
npm run test:e2e
```

The browser checks use Chromium at 1440 × 960 and mobile emulation at 390 × 844. Set CHROMIUM_PATH to a compatible executable to use an existing installation. Tests cover filtering, empty states, profiles, validation, drafts, publication, role selection, duplicate protection, archiving, restoration, acceptance and reload.

## Sources and acknowledgements

- The supplied TeamUp project brief, original Figma screens, UI Kit and captain HTML informed the implementation. The wordmark, pixel trophy and workspace glyphs follow that file. The event card variants are on the UI Kit page. No external presentation or UI template was used.
- December 2026 event data and original posters come from [hackathon.kz](https://hackathon.kz/). [PITCH UP](https://hackathon.kz/hackathon?slug=pitchup-startup-battle-2026) is a startup pitch by Pitch Up. [YouthEra](https://hackathon.kz/hackathon?slug=youthera-hackathon-2026) is a hackathon by Youth Pitch Hub. [CADATHON](https://hackathon.kz/hackathon?slug=cadathon-international-2026) is an individual competition by Delta.ftc. Poster rights remain with their respective creators. This is a fixed educational sample, independent of the organizers. Teams, profiles and applications are fictional.
- Fonts via [Fontsource](https://fontsource.org/) include Pixelify Sans and Inter (SIL OFL). Supplemental controls use [Lucide](https://lucide.dev/license). Development tools include React, Vite, Playwright, Prettier and Figma.
- OpenAI Codex assisted with Figma edits, interaction logic, event verification, implementation, automated checks, slides and the defense script. The research consists of a brief review and comparison with the public event catalogue. No interviews or user study results are claimed.
