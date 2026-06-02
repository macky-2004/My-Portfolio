# Asset Status — `image/` Folder

All images go in: `C:\Users\acer\Desktop\My-Portfolio\image\`

## Currently Available

| # | File | Status | Used In |
|---|---|---|---|
| 1 | `profile.jpeg` | ✅ Available | Hero section, About page |

## Future Assets (add later — no website breakage)

| # | File | Purpose | When to Add |
|---|---|---|---|
| 2 | `project-jewellery-1.jpg` | TYM Jewellery screenshot | When screenshot ready |
| 3 | `project-events-1.jpg` | TYM Events screenshot | When screenshot ready |
| 4 | `project-electricals-1.jpg` | TYM Electricals screenshot | When screenshot ready |
| 5 | `resume.pdf` | Resume download | When resume ready |
| 6 | `favicon.ico` | Browser tab icon | Optional (emoji fallback active) |

## How It Works Today

- **profile.jpeg** — loaded in hero & about sections; if missing, a gradient + "MR" initials display automatically
- **Project cards** — show colored gradient placeholders with project names (no images needed)
- **Favicon** — uses inline emoji `💻` (no .ico file needed)
- **Icons** — Font Awesome 6.5.1 loaded via CDN (no local files needed)
- **Resume** — download link present; gracefully inactive until resume.pdf is added

To add an image later, just place the file in `image/` and update the `src` attribute in the corresponding HTML — the structure is ready.
