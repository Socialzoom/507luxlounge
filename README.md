# 507 Lux Lounge Travel Value AI

A responsive web-app prototype for finding the best overall travel value across flights, weather, hotel loyalty pricing, and Airbnb-style stays.

## Why a web app first?

The best launch platform is a responsive web app because travelers can use it from desktop or mobile, share trip results easily, and later reuse the same backend for native iOS and Android apps.

## Prototype features

- Origin, destination, departure date, and return date trip inputs.
- Flexible-date toggle for estimated savings.
- Category sorting for beach, city, romantic, family, and adventure trips.
- Hilton rewards-number field placeholder for future secure loyalty-rate integrations.
- Airbnb-style vs Hilton-style lodging comparison.
- Weather-aware deal scoring and human-readable AI recommendations.

## Run and test locally

This is a static website, so you do not need to install a build tool or run `npm install`.

### 1. Start the local server

From the project folder, run:

```bash
python3 -m http.server 8000
```

### 2. Open the site

Go to this address in your browser:

```text
http://127.0.0.1:8000
```

If that port is already in use, start a different port:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://127.0.0.1:8080
```

### 3. Try the planner

Use the form on the page to test the prototype:

1. Enter a starting city in **Traveling from**.
2. Enter a destination in **Traveling to**.
3. Choose a departure date and a return date.
4. Pick a vacation category, such as **Beach vacation**.
5. Optional: check **Let AI search nearby dates for better value**.
6. Optional: enter any test value in **Hilton rewards number** to see how the prototype estimates loyalty-rate savings.
7. Choose a priority: **Balanced**, **Lowest price**, **Comfort**, or **Best weather**.
8. Click **Compare best values**.

The results panel should show ranked Hilton-style, Airbnb-style, and flexible-date options with estimated flight cost, lodging cost, weather outlook, total price, score, and reasoning.

### 4. Test validation

To confirm the form validation works, set the return date before the departure date and click **Compare best values**. The results panel should ask you to choose a return date after the departure date.

## Production integration plan

The current app uses sample estimates in the browser to demonstrate the user experience. A production version should connect to:

1. Flight data via a licensed flight-search provider or Google Flights-compatible partner API.
2. Weather forecasts and historical averages via a weather API.
3. Airbnb or vacation-rental inventory through approved partner feeds.
4. Hilton loyalty pricing through an approved secure integration; rewards numbers should be encrypted or tokenized and never stored in plain text.
5. An AI scoring service that weighs price, weather, comfort, travel category, location, fees, and cancellation rules.
