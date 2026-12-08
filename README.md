# Savor & Crumb

A concept website for a Nigerian restaurant and bakery: meals, grills, small chops and celebration cakes.
Built with plain HTML, CSS and JavaScript (no frameworks, nothing to install).

> Concept / demo project. The menu, prices and reviews are sample content.

## Features
- Responsive layout for phones, tablets and desktops
- Menu with category filters, search and sorting
- Photo slider and quick-look viewer on every dish
- Order basket that sends the finished order to WhatsApp
- Custom cake request and catering quote forms
- Saved basket and favourites (remembered between visits)

## Project structure
```
index.html
style.css
data.js        <- menu, prices, photos and business details
script.js
images/        <- the 8 photos used by the site
```

## Run it
Open `index.html` in a browser, or use the Live Server extension in VS Code.

## Customise
- Menu, prices and business details: edit `data.js`
- Your WhatsApp number: `business.whatsapp` in `data.js` (international format, no plus sign, e.g. `2347052087418`)
- Photos: replace the files in `images/` and keep the same file names (photos are from Pexels, free to use)
- Extra photos for a dish: save them as `images/dishes/<dish-id>-1.jpg`, then raise that dish's `extraPhotos` number in `data.js`

## Deploy free on GitHub Pages
Repo Settings -> Pages -> Deploy from a branch -> `main` / root.
