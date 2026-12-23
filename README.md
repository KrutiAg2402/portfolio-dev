# Skybound Flight · Kruti Y Agarwal

An interactive developer portfolio. Fly an airship between three islands, explore five projects, or play Sky Sprint. The source files **are** the deployable site. No installation or build required.

## Publish on GitHub Pages

1. Extract the ZIP. Open the extracted folder, not the ZIP itself. Double-click `index.html` to preview it.
2. Before publishing, review the résumé (including its contact details), email address, social links, employment dates and project descriptions. Replace the PDF if needed. Files served by Pages can be public.
3. Create a new GitHub repository (public on GitHub Free). Use any name, e.g. `portfolio`, or use `YOUR-USERNAME.github.io` for an account homepage. When updating an existing site, back it up first.
4. Upload the **contents** to the top level of the `main` branch, preserving the `assets/images/` folder. In the GitHub web editor, choose **Add file → Upload files**, drag the files and the `assets` folder together, then commit. `index.html` must be at the top level, not inside another folder. GitHub does not unpack ZIPs. The empty `.nojekyll` file turns off Jekyll; if your file picker hides it, you can add it with **Add file → Create new file** or use Git. No special paths in this project require Jekyll.
5. Under **Settings → Pages → Build and deployment**, set **Source → Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**. If you use another branch, choose that branch instead.
6. Once deployment finishes, click **Visit site** in Pages settings. The usual project address is `https://YOUR-USERNAME.github.io/portfolio/` (replace `portfolio` with your repo name). An account homepage uses `https://YOUR-USERNAME.github.io/`.

To update, commit the edited files to the publishing branch. If you get a 404, check the Pages deployment in Actions and the location and capitalization of `index.html`. If images are missing, check `assets/images/` and preserve filename case. Keep asset paths relative, without a leading slash.

[GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## What to edit

| File | Contents |
| --- | --- |
| `index.html` | Homepage, project cards, timeline, skills, navigation and footer |
| `styles.css` | Layout, colors, responsive rules, motion and scene backgrounds |
| `portfolio.js` | Pixel sprites, map, filters, sound, project descriptions and links (`projects`), contact and résumé dialogs (`openPanel`), Sky Sprint |
| `flight.js` | Procedural 3D models, renderer, controls, star collection and island dialogs (`land`). Load after `portfolio.js`. |
| `assets/images/` | Five WebP project illustrations and three WebP backgrounds |
| `Resume-Kruti Agarwal.pdf` | Local copy of the public résumé linked in the mock. Keep the same name when replacing it, or update links in HTML and JavaScript. |
| `favicon.png` | Pixel airship browser icon |
| `requirements.txt` | Browser and hosting requirements; no package dependencies |

Match the numbered `data-open` buttons to the order of the `projects` array when changing projects. If updating experience, check the timeline, quick résumé, map and flight summaries as well as the PDF. The name graphic is drawn in JavaScript. The game models and sounds are generated in the browser; no separate Unity build or 3D library is needed. External social profiles, videos and repositories require internet access; email links use the visitor’s configured mail app.

## Try the site

- Choose **Fly in 3D**. Select an island for autopilot, tap the sky, or steer with WASD / arrow keys and hold Shift to boost. Collect nine stars to turn the ship gold. Use **Help** or **Exit flight** to return to the controls or site.
- On the homepage, visit the three map pins or scroll directly to a section. Open the project filters and detail cards. Check the résumé and contact links.
- Start Sky Sprint below the project cards. Tap the game or use Space to jump.

For an optional HTTP preview, run `python3 -m http.server 8000 --bind 127.0.0.1` in the extracted folder and open `http://127.0.0.1:8000/`. Stop with Ctrl+C. Python is not required for publishing.

## Credits

The backgrounds and project covers are illustrations from the original mock, not screenshots of the projects. The inline Material Symbols icons are by Google, licensed under Apache 2.0 (see `LICENSE-material-icons.txt`).
