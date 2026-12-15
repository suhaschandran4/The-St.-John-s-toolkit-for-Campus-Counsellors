# Campus Care Connect: St. John's Toolkit for Student Counsellors

Version 1.11, December 2026. A website for student counsellors in colleges, universities and coaching centres, made by the Department of Psychiatry, St. John's Medical College, Bengaluru. It goes with the Campus Care Connect handbook (first edition, December 2026, 114 pages), included here as a PDF, and with its fillable A4 working forms as a second PDF.

It is a set of plain files. It needs no server, database or account, and it doesn't send what a user types to any server. What a counsellor enters for a student stays in that browser tab until they press New student or close the tab. Like any web host, GitHub Pages keeps routine records of visits, such as IP addresses.

## Put it on GitHub Pages

1. On GitHub, create a new public repository, for example `Campus-Care-Connect`.
2. Click **Add file**, then **Upload files**. Drag in everything from this folder, including the `fonts` and `img` folders. Drag the folders themselves: the **choose your files** button can't pick folders. Click **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
4. After a minute or two the site is live at `https://<your-user-name>.github.io/Campus-Care-Connect/`.

After uploading, check that the `fonts` and `img` folders sit next to `index.html`. Without them the typefaces and pictures don't load, and the offline copy is incomplete.

## Updating it

Upload the new files over the old ones. From version 1.10 to 1.11, these changed: `index.html`, `sw.js`, `README.md` and the handbook PDF. Coming from 1.9, also upload `NOTICE.md` and the two folders added in 1.10, `film` and `cards`. The forms PDF and the `fonts` and `img` folders are unchanged.

Once a final web address is settled, it can go into the handbook, the forms and the film as a link and a QR code. Test any QR code with an ordinary phone camera before printing.

## Put it on the St. John's website

Copy this folder as it is into any folder on the web server. Keep the file names and the `fonts` and `img` folders. The offline copy works only over https. Two copies on the same website, in different folders, keep separate offline copies.

## What's inside

- `index.html`: the whole toolkit (content, styles and code in one file)
- `Campus Care Connect Handbook.pdf`: the handbook, first edition, December 2026, revised 15 December 2026
- `Campus Care Connect Working Forms.pdf`: the fillable A4 forms that go with it (safety plan, referral note, session note, urgent referral handover, supervision preparation)
- `film/`: Two chairs, the launch film (13 MB), a short upright version for phones, captions, a transcript and the poster frame
- `cards/`: the Five conversations cards (full size and small previews) and the handbook's two pocket cards as phone images
- `fonts/`, `img/`: typefaces and pictures, served from the site itself
- `manifest.webmanifest`, `sw.js`: let phones add it to the home screen and open it offline. In My details, counsellors can check the offline copy and save the handbook and forms for use without internet. The film and the cards are never saved offline: they always come from the website.

## Before you rely on it

Test it on an Android phone and an iPhone, with the internet switched off after the first visit, and on the computers counsellors will actually use. Corrections and feedback go to the Department of Psychiatry, St. John's Medical College, Bengaluru. It isn't an emergency service: in an emergency, call 112.

## For maintainers

The website is built from separate source files: the clinical content, the app's code, its styles and the checks are kept apart, so a reviewer can change the content without touching the code. Ask the Department of Psychiatry for the source package.
