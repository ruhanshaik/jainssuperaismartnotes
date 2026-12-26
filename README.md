# JIS Notes

PROJECT: Jains International School — Smart Digital Notebook & Teaching Board



Build a complete, production-ready web application called:



“JIS Smart Notes”



Brand:

Jains International School



Created by:

JIS Teacher

Computer Department



The application is a digital notebook and classroom teaching board for teachers. It should allow a teacher to open the website, select a class/subject/notebook type, and immediately start writing notes exactly like writing in a real school notebook.



IMPORTANT:

This must NOT look like a generic business dashboard or normal text editor.



The core experience should feel like:



REAL SCHOOL NOTEBOOK + DIGITAL WHITEBOARD + WORD/PPT-LIKE EDITOR



The application must be extremely easy for a teacher to use on:



- Classroom projector

- Laptop

- Desktop

- Tablet

- Mobile



Do NOT use unnecessary animations, stock images, AI-generated images, video backgrounds, or heavy visual effects.



Prioritize:



1. Fast loading

2. Simple UI

3. Large readable controls

4. Excellent typing experience

5. Real notebook appearance

6. Multilingual writing

7. PDF export

8. Saving notes

9. Custom formatting



---



1. MAIN USER FLOW



When a teacher opens the website:



Landing screen:



Jains International School



SMART DIGITAL NOTEBOOK



“Write. Teach. Save. Export.”



Buttons:



[ START WRITING ]



[ MY NOTES ]



[ SETTINGS ]



The teacher should be able to start writing without a complicated setup.



After clicking START WRITING:



Show:



SELECT CLASS



Buttons:



Grade 1

Grade 2

Grade 3

Grade 4

Grade 5

Grade 6

Grade 7

Grade 8

Grade 9

Grade 10



Also allow:



[ Custom Class ]



Then:



SELECT SUBJECT



Examples:



English

Kannada

Hindi

Mathematics

Science

EVS

Computer

Social Science

GK

Other



Allow teacher to add custom subjects.



Then:



SELECT NOTEBOOK STYLE



Show large visual cards:



ENGLISH — 4 LINE



Primary English handwriting notebook with four horizontal writing lines.



KANNADA — 2 LINE



Two-line notebook style.



HINDI — 4 LINE



Hindi handwriting practice style.



GENERAL — SINGLE LINE



Normal ruled notebook.



BLANK



Plain white digital page.



CUSTOM



Teacher creates their own line spacing and colors.



Then open the DIGITAL NOTEBOOK EDITOR.



---



2. DIGITAL NOTEBOOK EDITOR



This is the MOST IMPORTANT PART of the application.



The editor should occupy almost the entire screen.



Desktop/projector layout:



TOP:

Small toolbar



CENTER:

Large notebook page



BOTTOM:

Optional page controls



The notebook page should look like an actual school notebook.



Use a clean white/off-white paper background.



Do NOT use glassmorphism or excessive cards.



---



3. NOTEBOOK PAPER SYSTEM



Create a reusable notebook-paper engine.



The teacher can switch between:



1. English 4-line

2. English cursive 4-line

3. Capital/small letter practice

4. Kannada 2-line

5. Kannada handwriting

6. Hindi handwriting

7. Hindi 4-line

8. Single ruled

9. Double ruled

10. Blank

11. Custom



The lines must be rendered cleanly and remain visible while typing.



For English 4-line:



Use the classic primary-school four-line structure:



Line 1 — blue

Line 2 — blue

Line 3 — red/pink baseline

Line 4 — blue



Allow the teacher to customize:



- Line color

- Line thickness

- Line spacing

- Page width

- Page height

- Margin

- Background color

- Paper color



---



4. REAL TYPING EXPERIENCE



The teacher must be able to click on the notebook and type.



Typing should feel like writing on a digital notebook.



Do NOT create a normal textarea floating in a box.



Text should visually align with the notebook lines.



Allow:



- Click anywhere

- Type

- Enter for next line

- Backspace

- Delete

- Arrow keys

- Copy

- Paste

- Undo

- Redo

- Select text

- Move cursor

- Keyboard shortcuts



Support:

CTRL + Z

CTRL + Y

CTRL + C

CTRL + V

CTRL + B

CTRL + I

CTRL + U

CTRL + A

CTRL + S



---



5. TEXT FORMATTING



Make the editor similar to a lightweight combination of Microsoft Word + PowerPoint + digital notebook.



Toolbar:



Font family

Font size

Bold

Italic

Underline

Text color

Highlight color

Alignment

Line spacing

Letter spacing



Also:



Superscript

Subscript

Bullet list

Numbered list

Indent

Outdent



---



6. HANDWRITING FONT LIBRARY



Provide at least 15 English handwriting/cursive styles.



IMPORTANT:



Use legally available/open-source fonts where possible.



Do NOT use copyrighted commercial fonts without proper licensing.



Create a font selector with preview.



Categories:



English Cursive



1. Cursive Classic

2. School Handwriting

3. Primary Hand

4. Neat Cursive

5. Simple Cursive

6. Rounded Hand

7. Teacher Hand

8. Notebook Hand

9. Friendly Hand

10. Elegant Cursive

11. Kids Handwriting

12. Print Hand

13. Connected Cursive

14. Soft Hand

15. Practice Hand



Where possible, implement these using suitable open-source web fonts rather than pretending they are unique fonts.



Also provide:



CAPITAL LETTER PRACTICE



A B C D E F...



SMALL LETTER PRACTICE



a b c d e f...



CAPITAL + SMALL



Aa Bb Cc Dd...



---



7. LANGUAGE SUPPORT



The application must fully support Unicode.



Languages:



English

Kannada

Hindi



Also architect the editor so additional Indian languages can be added later.



Do NOT use images for letters.



Text must be real selectable Unicode text.



Support:



English:

A-Z

a-z



Hindi:

देवनागरी



Kannada:

ಕನ್ನಡ



Ensure proper Indic text rendering and cursor behavior.



---



8. HANDWRITING PRACTICE MODE



Add a special mode:



HANDWRITING PRACTICE



Teacher enters:



Letter:

A



Example:

Apple



Then display:



A A A A A



on the selected notebook lines.



Similarly:



a a a a a



Hindi:



अ अ अ अ अ



Kannada:



ಅ ಅ ಅ ಅ ಅ



Allow teachers to create custom practice patterns.



Example:



A A A A A

Apple



a a a a a

apple



---



9. WORD / SENTENCE PRACTICE



Teacher can select:



WORD PRACTICE



or



SENTENCE PRACTICE



Example:



Word:

Computer



The system creates repeated practice lines:



Computer

Computer

Computer

Computer



Teacher can edit every line.



---



10. DRAWING TOOLS



Add a simple drawing/annotation system.



Toolbar buttons:



Pen

Pencil

Highlighter

Eraser

Line

Arrow

Rectangle

Circle

Freehand

Text box



Allow customization:



Pen thickness

Pen color

Opacity



Teacher can draw arrows pointing at words.



Example:



Computer

↑

Important word



---



11. HIGHLIGHTING



Teacher can select any word and highlight it.



Highlight colors:



Yellow

Green

Blue

Pink

Orange



Also allow custom color.



Text color:



Black

Red

Blue

Green

Purple

Custom



---



12. ARROWS AND SHAPES



Allow teachers to add:



→ Arrow

← Arrow

↑ Arrow

↓ Arrow

Curved arrow

Straight line

Circle

Rectangle

Rounded rectangle



Useful for explaining lessons on a projector.



Shapes should be movable and resizable.



---



13. IMAGE INSERTION



Allow:



Insert Image



Sources:



Upload from device

Drag and drop

Paste image



Teacher can resize, move and delete images.



Images should remain inside the notebook page.



Do NOT automatically generate images.



---



14. TABLES



Add simple table support similar to Word.



Teacher can:



Insert table

Choose rows

Choose columns

Resize cells

Type inside cells

Change borders

Change background

Delete rows

Delete columns



---



15. NOTEBOOK PAGE CONTROLS



Bottom toolbar:



Previous Page

Next Page

Add Page

Duplicate Page

Delete Page



Page number:



Page 1 / 10



Allow unlimited pages for a saved note, subject to reasonable browser/storage limits.



---



16. ZOOM



Add:



Zoom -



Zoom percentage



Zoom +



Fit to screen



Fullscreen



For projector mode:



PRESENT / PROJECTOR MODE



This should hide unnecessary UI and show a clean large notebook page.



Keyboard shortcut:



F11 or dedicated fullscreen button where browser permissions allow.



---



17. PRESENTATION / TEACHING MODE



Create a special:



TEACH MODE



In Teach Mode:



Hide:



- Settings

- Editing clutter

- Unnecessary navigation



Show only:



Notebook page

Small toolbar

Page number



Teacher can teach directly from the projector.



Add:



[ Previous ]

[ Next ]



and optional:



[ Show / Hide Toolbar ]



---



18. QUESTION & ANSWER MODE



Create an optional template:



QUESTION:



Answer:



Example:



Q. What is a computer?



A computer is an electronic machine.



The teacher can format:



Q. in blue

A. in green



But allow complete customization.



Do not force these colors.



---



19. NOTES LIBRARY



Create:



MY NOTES



Display saved notes.



Each card:



Note title

Class

Subject

Notebook style

Last edited

Number of pages



Example:



Grade 1 — English

Capital Letters Practice

4-Line Notebook

5 pages



Buttons:



Open

Rename

Duplicate

Export PDF

Delete



Add search.



Add filters:



Class

Subject

Language

Date



---



20. AUTO SAVE



Automatically save changes.



Show:



✓ Saved



or:



Saving...



Do not interrupt typing.



Use local storage/indexedDB for offline-first drafts where practical.



If authentication/backend is enabled, sync notes to the user's account.



---



21. LOGIN SYSTEM



Keep authentication simple.



Teacher login:



Email

Password



Optional:



Google login if easily supported.



After login:



Teacher Dashboard



Do not require login just to test the editor if possible.



Allow:



Guest/Quick Start



Then ask teacher to log in when saving to cloud.



---



22. DATABASE






Tables:



users

teachers

classes

subjects

notes

note_pages

note_settings

saved_templates



Suggested note structure:



notes:

id

teacher_id

title

class_name

subject

language

notebook_type

created_at

updated_at



note_pages:

id

note_id

page_number

content_json

created_at

updated_at



note_settings:

note_id

font_family

font_size

line_color

baseline_color

line_spacing

paper_color

margin

page_size



Store editor content in a structured JSON format so formatting, drawings, images and text can be restored.



---



23. PDF EXPORT



This is a CORE FEATURE.



Teacher clicks:



EXPORT PDF



Show options:



Page size:

A4

A5

Letter

Custom



Orientation:

Portrait

Landscape



Margins:

Normal

Narrow

Custom



Include:



School name

Teacher name

Class

Subject

Note title

Page number



Default school header:



JAINS INTERNATIONAL SCHOOL



Teacher:

JIS Teacher



Department:

COMPUTER DEPARTMENT



Allow teacher to edit these values in Settings.



The generated PDF should preserve:



Text

Fonts where licensing/embedding permits

Notebook lines

Colors

Highlights

Arrows

Shapes

Images

Page layout



The PDF should look like a professionally prepared school notebook.



---



24. PRINT



Add:



PRINT



Use browser print styling.



Print preview should preserve notebook lines and page layout.



---



25. EXPORT OPTIONS



Add:



PDF

Print

PNG page image



Optional future:



DOCX

PPTX



Do not implement DOCX/PPTX unless it can be done reliably without making the core editor unstable.



Prioritize PDF first.



---



26. IMPORT



Allow teacher to import:



PDF/image as a background reference.



Do NOT attempt complex PDF editing initially.



The imported file should be used as a visual reference/background where practical.



---



27. CUSTOM TEMPLATE BUILDER



Create:



CUSTOM NOTEBOOK



Teacher can select:



Number of horizontal lines

Line color

Baseline color

Line spacing

Page color

Margin

Font

Font size



Preset:



English 4-line

Kannada 2-line

Hindi

Single-line

Blank



Save custom templates.



---



28. SCHOOL BRANDING



Use:



JAINS INTERNATIONAL SCHOOL



as the default school name.



Created by:



JIS Teacher



COMPUTER DEPARTMENT



Do not make the branding overpower the notebook.



It should be professional and school-friendly.



---



29. UI DESIGN



Style:



Clean

Professional

Teacher-friendly

Simple

Fast



Primary interface should be white/light.



Use subtle blue accents.



Avoid:



- Excessive gradients

- Glassmorphism everywhere

- Huge hero sections

- Stock photos

- 3D illustrations

- Video backgrounds

- Heavy animations



The editor is the product.



The teacher should be able to start writing within a few seconds.



---



30. RESPONSIVE DESIGN



Desktop:

Full editor



Tablet:

Touch-friendly toolbar



Mobile:

Compact toolbar

Bottom formatting toolbar

Scrollable notebook



Projector:

Fullscreen notebook



Use responsive design throughout.



---



31. ACCESSIBILITY



Ensure:



Large buttons

Good contrast

Keyboard navigation

Readable text

Touch-friendly controls



Minimum comfortable toolbar button size around 40–44px.



---



32. PERFORMANCE



IMPORTANT FOR CREDIT AND PERFORMANCE:



Do not generate unnecessary assets.



Do not create decorative images.



Use CSS for notebook lines.



Use lightweight SVG/icons.



Lazy-load heavy components.



Avoid unnecessary npm packages.



Use one reusable editor architecture.



Do not duplicate code for each language.



Use configuration-driven notebook styles.



---



33. TECHNICAL ARCHITECTURE



Preferred:



React

TypeScript

Tailwind CSS

shadcn/ui where useful

Supabase if backend is required



Use a robust rich-text/editor approach.



Choose a reliable editor architecture that supports:



Text selection

Formatting

Undo/redo

Keyboard shortcuts

Custom rendering

Drawings/annotations



Do not build an unnecessarily complicated editor from scratch if a stable open-source editor library can handle the core requirements.



For PDF:

Use a reliable client/server PDF generation approach that preserves page layout.



---



34. IMPORTANT EDITOR ARCHITECTURE



Separate these layers:



1. Notebook background

2. Text/editor layer

3. Drawing layer

4. Image layer

5. Selection/interaction layer



The notebook background must NOT interfere with text selection.



The teacher must be able to select and edit text normally.



Drawing objects must be movable.



Text must remain real text, not screenshots.



---



35. TOOLBAR



Create a compact toolbar.



Example:



[Undo] [Redo] | [Font] [Size] | [B] [I] [U] | [Text Color] [Highlight] | [Pen] [Highlighter] [Arrow] | [Image] [Table] | [Zoom] | [Save] [PDF] [Teach]



Use tooltips.



---



36. FONT SELECTOR



The font selector should show:



Normal

Cursive

Handwriting

Print

Capital Practice

Small Letter Practice



Each font option should show a live preview.



Do not load 50+ fonts unnecessarily.



Start with 15 carefully selected handwriting/cursive fonts plus normal system fonts.



Fonts should be loaded only when selected where possible.



---



37. LANGUAGE SELECTOR



Top toolbar:



English

ಕನ್ನಡ

हिन्दी



Selecting a language should:



- Change recommended fonts

- Change notebook style suggestions

- Keep the editor Unicode-compatible



Do NOT automatically translate the content.



---



38. TEACHER SETTINGS



Settings page:



School Name

Teacher Name

Department

Default Class

Default Subject

Default Language

Default Notebook

Default Font

Default Font Size

Default Paper Color

Default Line Colors



Save settings.



Defaults:



School:

Jains International School



Teacher:

JIS Teacher



Department:

Computer Department



---



39. HOME DASHBOARD



Dashboard should show:



Good morning, Teacher 👋



[ + New Note ]



Recent Notes



My Templates



Quick Start:



English 4-Line

Kannada 2-Line

Hindi

Blank

Computer



Keep it extremely simple.



---



40. QUICK START



The fastest flow should be:



New Note

↓

Select Class

↓

Select Subject

↓

Select Notebook

↓

Start Writing



Do not force unnecessary configuration.



---



41. DEMO CONTENT



Include sample notes for testing only:



Grade 1 English:



Q. What is your name?



My name is ________.



Grade 1 Computer:



Q. What is a computer?



A computer is a machine.



Kannada:



ಅ ಆ ಇ ಈ



Hindi:



अ आ इ ई



These are demonstration examples and should be easily deleted.



---



42. DATA SAFETY



Teacher notes are private.



A teacher should only see their own saved notes unless a sharing feature is explicitly added later.



Do not expose note content publicly.



Use proper authentication and database security rules.



---



43. FUTURE-READY FEATURES



Architect the application so these can be added later:



Teacher collaboration

Student accounts

School admin

Shared notes

Assignment mode

Homework mode

Student practice mode

Voice typing

AI lesson assistance

Handwriting recognition

Attendance

Class timetable

Digital whiteboard

Cloud backup



Do NOT implement these now.



Keep the first version focused.



---



44. CREDIT-SAVING IMPLEMENTATION RULES



VERY IMPORTANT:



Build the project in a focused MVP.



Do NOT:



- Generate images

- Generate videos

- Add unnecessary animations

- Install unnecessary libraries

- Build unused pages

- Create complex admin systems

- Build AI features now



Reuse components.



Use configuration objects for notebook types instead of creating separate pages.



Use one editor with different notebook configurations.



Use CSS for lines.



Use open-source fonts.



Keep the architecture modular.



---



45. DEVELOPMENT ORDER



Build in this order:



PHASE 1:

App shell

Dashboard

New Note flow

Notebook editor

English 4-line notebook



PHASE 2:

Kannada 2-line

Hindi notebook

Language support

Font selector



PHASE 3:

Formatting toolbar

Highlight

Colors

Arrows

Shapes

Pen

Eraser



PHASE 4:

Multi-page notes

Auto-save

Notes library

Search/filter



PHASE 5:

PDF export

Print

PNG export



PHASE 6:

Supabase authentication/database/cloud saving



PHASE 7:

Responsive/mobile/projector mode

Testing

Performance optimization



Do NOT attempt all advanced features at once if it risks breaking the core editor.



---



46. TESTING REQUIREMENTS



Before declaring the application complete, test:



1. Create note

2. Select Grade 1

3. Select English

4. Select 4-line notebook

5. Type text

6. Edit text

7. Select text

8. Change font

9. Change font size

10. Change color

11. Highlight

12. Add arrow

13. Add drawing

14. Add image

15. Add page

16. Delete page

17. Save

18. Reload

19. Reopen note

20. Export PDF

21. Print

22. Projector/fullscreen mode

23. Kannada text

24. Hindi text

25. Mobile layout



Fix functional issues before adding cosmetic improvements.



---



47. FINAL QUALITY REQUIREMENT



The finished application should feel like:



Microsoft Word

+

PowerPoint

+

Digital Whiteboard

+

Real Primary School Notebook



but much simpler for a teacher.



The most important interaction is:



OPEN WEBSITE → SELECT SUBJECT → SELECT NOTEBOOK → START TYPING.



A Grade 1 teacher should understand it without training.



---



48. FIRST BUILD INSTRUCTION



Before making changes, understand this entire specification.



Create the first working MVP with:



- Dashboard

- New Note

- Class selector

- Subject selector

- English 4-line notebook

- Kannada 2-line notebook

- Hindi notebook

- Real editable text

- Font selector

- Basic formatting

- Save

- Multi-page

- Fullscreen/Teach Mode

- PDF export



Do NOT spend credits on decorative landing-page artwork.



Use a clean, functional interface.



After the first build, verify the core typing experience before expanding advanced features.



If something is uncertain, choose the simplest reliable implementation rather than adding unnecessary complexity.



Do not remove working features when implementing later features.



Keep the application maintainable and modular.Update the existing digital notebook only — do not redesign the whole app.



Make it work exactly like a real school notebook based on my reference images.



1. Language support: English, Kannada (ಕನ್ನಡ), Hindi (हिन्दी), and Maths. Kannada typing MUST show Kannada characters, not English letters. Hindi typing MUST show Devanagari characters. Use proper Unicode fonts such as Noto Sans Kannada and Noto Sans Devanagari.



2. English 4-line handwriting: Make cursive letters align exactly like real 4-line handwriting. Letters should start from the correct blue baseline and touch the correct upper line, with proper ascenders and descenders. The writing must look like real student handwriting, not normal typed text.



3. Notebook page: Add realistic 4-line ruled pages with blue lines and a red/pink left margin. Add editable fields for School Name, Chapter Name, Date, Subject and Page Number.



4. Colours: Questions/headings should be red ink and answers blue ink. Allow the teacher to change ink colour.



5. Kannada: Add proper Kannada handwriting-friendly fonts and correct positioning on Kannada ruled lines.



6. Hindi: Add proper Devanagari handwriting-friendly fonts and correct positioning on Hindi ruled lines.



7. Maths: Add Maths mode with graph/grid paper, numbers, equations, fractions, symbols, shapes and arrows.



8. Writing tools: Keep everything editable — font, handwriting style, size, colour, bold, underline, highlight, arrows, shapes, eraser, alignment and spacing.



9. Export: Teacher must be able to Save, Print and Export the completed page as a high-quality PDF while preserving the notebook lines, handwriting, colours, margins and layout.



IMPORTANT: The final result must look like real handwritten school notes, not typed text placed over lines. Typing/rendering must align perfectly with the notebook lines shown in my reference images.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys `dist/` whenever
changes are pushed to `main`. In the repository settings, set **Pages → Build and
deployment → Source** to **GitHub Actions**.

The deployed site uses `jainsainotes.gmitech.in` from `public/CNAME`. At your DNS
provider, create a CNAME record for `jainsainotes` pointing to
`ruhanshaik.github.io`, then add or confirm the same custom domain in the
repository's **Pages** settings and enable HTTPS when available.
