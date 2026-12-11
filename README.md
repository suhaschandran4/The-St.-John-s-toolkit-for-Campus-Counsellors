# Campus Care Connect: St. John's Toolkit for Student Counsellors

A website for student counsellors in colleges, universities and coaching centres, made by the Department of Psychiatry, St. John's Medical College, Bengaluru. It goes with the Campus Care Connect handbook, which is included here as a PDF.

It is a set of plain files. It needs no server, database or account, and nothing a user types leaves their device.

## Put it on GitHub Pages

1. On GitHub, create a new public repository, for example `Campus-Care-Connect`.
2. Click **Add file**, then **Upload files**. Drag in everything from this folder, including the `fonts` and `img` folders. Click **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
4. After a minute or two the site is live at `https://<your-user-name>.github.io/Campus-Care-Connect/`.

To update it later, upload the new files over the old ones.

## Put it on the St. John's website

Copy this folder as it is into any folder on the web server. Keep the file names and the `fonts` and `img` folders. The offline copy works only over https.

## What's inside

- `index.html`: the whole toolkit (content, styles and code in one file)
- `Campus Care Connect Handbook.pdf`: the handbook, first edition, December 2026
- `fonts/`, `img/`: typefaces and pictures, served from the site itself
- `manifest.webmanifest`, `sw.js`: let phones add it to the home screen and open it offline
