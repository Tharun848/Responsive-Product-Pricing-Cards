# Responsive Product Pricing Cards

A three-plan pricing section built with HTML, CSS and JavaScript. Visitors can switch between Monthly and Yearly billing, and every price and label updates at once. All plans and prices are made up.

## Features

- Three plans: Starter, Pro and Team, each with five features
- Popular and Best Value ribbons on the Pro and Team cards
- Monthly and Yearly toggle made with real buttons and aria-pressed
- Yearly prices are about 20 percent cheaper than twelve monthly payments
- Cards lift on hover with a smooth transition and a stronger shadow
- Hover movement is switched off for visitors who prefer reduced motion
- Single column layout below 800px with the Popular plan first
- Visible keyboard focus and text contrast of at least 4.5 to 1

## How the toggle works

Each price in index.html carries two data attributes, data-monthly and data-yearly. When a toggle button is clicked, setPeriod() in app.js reads the chosen attribute and writes it into the price, changes the label to per month or per year, and updates aria-pressed and the active class on the buttons. No price number is repeated in the script.

## Run it locally

Open the folder in VS Code and start it with the Live Server extension.

## Live page

Paste your GitHub Pages link here after you publish.
