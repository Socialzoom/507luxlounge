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

## Production integration plan

The current app uses sample estimates in the browser to demonstrate the user experience. A production version should connect to:

1. Flight data via a licensed flight-search provider or Google Flights-compatible partner API.
2. Weather forecasts and historical averages via a weather API.
3. Airbnb or vacation-rental inventory through approved partner feeds.
4. Hilton loyalty pricing through an approved secure integration; rewards numbers should be encrypted or tokenized and never stored in plain text.
5. An AI scoring service that weighs price, weather, comfort, travel category, location, fees, and cancellation rules.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server:

```bash
python3 -m http.server 8000
```
