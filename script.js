const tripForm = document.querySelector('#tripForm');
const results = document.querySelector('#results');
const resultTitle = document.querySelector('#resultTitle');
const tripNights = document.querySelector('#tripNights');

const categoryProfiles = {
  beach: {
    label: 'Beach vacation',
    weather: '82°F, mostly sunny',
    weatherScore: 94,
    activity: 'oceanfront access, pool scene, walkable dining',
  },
  city: {
    label: 'City break',
    weather: '71°F, light breeze',
    weatherScore: 86,
    activity: 'downtown location, restaurants, nightlife',
  },
  romantic: {
    label: 'Romantic luxury',
    weather: '76°F, golden-hour evenings',
    weatherScore: 90,
    activity: 'spa access, fine dining, quiet room category',
  },
  family: {
    label: 'Family-friendly',
    weather: '78°F, low rain risk',
    weatherScore: 88,
    activity: 'suite space, kitchen access, kid-friendly attractions',
  },
  adventure: {
    label: 'Adventure',
    weather: '69°F, clear trail mornings',
    weatherScore: 84,
    activity: 'outdoor excursions, rental car access, gear storage',
  },
};

const lodgingTypes = [
  {
    name: 'Hilton Friends & Family Rate',
    type: 'Hotel',
    nightlyBase: 142,
    feeBase: 84,
    comfort: 92,
    convenience: 90,
    perk: 'free Wi‑Fi, loyalty points, predictable service, easier cancellation',
  },
  {
    name: 'Curated Airbnb Stay',
    type: 'Airbnb',
    nightlyBase: 118,
    feeBase: 228,
    comfort: 82,
    convenience: 78,
    perk: 'larger living space and local neighborhood feel',
  },
  {
    name: 'Flexible Hilton Date Shift',
    type: 'Hotel',
    nightlyBase: 129,
    feeBase: 84,
    comfort: 89,
    convenience: 88,
    perk: 'best savings if you can move the trip by 1–3 days',
  },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const parseDate = (value) => {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
};

const getNights = (departDate, returnDate) => {
  const depart = parseDate(departDate);
  const arrival = parseDate(returnDate);
  if (!depart || !arrival || arrival <= depart) {
    return 0;
  }

  return Math.round((arrival - depart) / (1000 * 60 * 60 * 24));
};

const textSeed = (text) =>
  [...text.toLowerCase()].reduce((total, char) => total + char.charCodeAt(0), 0);

const getPriority = (formData) => formData.get('priority') || 'balanced';

const scoreDeal = ({ total, flight, lodging, profile, priority }) => {
  const priceScore = Math.max(40, 100 - total / 45);
  const flightScore = Math.max(55, 100 - flight / 16);
  const experienceScore = (lodging.comfort + lodging.convenience + profile.weatherScore) / 3;

  const weights = {
    balanced: { price: 0.42, flight: 0.16, experience: 0.42 },
    lowest: { price: 0.68, flight: 0.16, experience: 0.16 },
    comfort: { price: 0.28, flight: 0.12, experience: 0.6 },
    weather: { price: 0.25, flight: 0.1, experience: 0.65 },
  }[priority];

  const weatherBoost = priority === 'weather' ? profile.weatherScore * 0.06 : 0;
  return Math.min(
    99,
    Math.round(
      priceScore * weights.price + flightScore * weights.flight + experienceScore * weights.experience + weatherBoost,
    ),
  );
};

const buildDeals = (formData) => {
  const origin = formData.get('origin').trim();
  const destination = formData.get('destination').trim();
  const category = formData.get('category');
  const profile = categoryProfiles[category];
  const nights = getNights(formData.get('departDate'), formData.get('returnDate'));
  const flexible = formData.get('flexibleDates') === 'on';
  const hasHilton = Boolean(formData.get('hiltonNumber').trim());
  const priority = getPriority(formData);
  const routeSeed = textSeed(`${origin}-${destination}-${category}`);
  const baseFlight = 220 + (routeSeed % 190);
  const flexibleDiscount = flexible ? 0.88 : 1;
  const hiltonDiscount = hasHilton ? 0.82 : 0.94;

  return lodgingTypes
    .map((lodging, index) => {
      const lodgingDiscount = lodging.type === 'Hotel' ? hiltonDiscount : 1;
      const dateDiscount = lodging.name.includes('Flexible') && flexible ? 0.86 : 1;
      const flight = Math.round((baseFlight + index * 24) * flexibleDiscount * (index === 2 ? 0.92 : 1));
      const lodgingTotal = Math.round((lodging.nightlyBase * nights + lodging.feeBase) * lodgingDiscount * dateDiscount);
      const total = flight + lodgingTotal;
      const score = scoreDeal({ total, flight, lodging, profile, priority });

      return {
        ...lodging,
        flight,
        lodgingTotal,
        total,
        score,
        profile,
        reason: `${lodging.name} is strong for ${profile.activity}. ${
          lodging.type === 'Hotel'
            ? hasHilton
              ? 'Your Hilton number unlocks member-style savings in this estimate.'
              : 'Add your Hilton number to estimate deeper loyalty-rate savings.'
            : 'This option can win when extra space matters more than hotel perks.'
        }`,
      };
    })
    .sort((a, b) => b.score - a.score);
};

const renderEmptyState = () => {
  results.innerHTML = `
    <div class="empty-state">
      <p>Enter your route, dates, category, and priorities to see a ranked value comparison.</p>
    </div>
  `;
};

const renderDeals = (deals, formData) => {
  const destination = formData.get('destination').trim();
  const nights = getNights(formData.get('departDate'), formData.get('returnDate'));
  const categoryLabel = categoryProfiles[formData.get('category')].label;
  const best = deals[0];

  resultTitle.textContent = `${best.name} is the best overall value for your ${categoryLabel.toLowerCase()} to ${destination}.`;
  tripNights.textContent = `${nights} night${nights === 1 ? '' : 's'}`;

  results.innerHTML = deals
    .map(
      (deal, index) => `
        <article class="result-card ${index === 0 ? 'best' : ''}">
          <div class="result-top">
            <div>
              <h4>${index === 0 ? '🏆 ' : ''}${deal.name}</h4>
              <p>${deal.type} recommendation • ${deal.perk}</p>
            </div>
            <div class="result-score">${deal.score}/100</div>
          </div>
          <div class="result-metrics">
            <div class="metric"><span>Flight estimate</span><strong>${formatCurrency(deal.flight)}</strong></div>
            <div class="metric"><span>Lodging estimate</span><strong>${formatCurrency(deal.lodgingTotal)}</strong></div>
            <div class="metric"><span>Total trip cost</span><strong>${formatCurrency(deal.total)}</strong></div>
            <div class="metric"><span>Weather outlook</span><strong>${deal.profile.weather}</strong></div>
          </div>
          <p class="result-reason">${deal.reason}</p>
        </article>
      `,
    )
    .join('');
};

tripForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(tripForm);
  const nights = getNights(formData.get('departDate'), formData.get('returnDate'));

  if (nights <= 0) {
    resultTitle.textContent = 'Please choose a return date after the departure date.';
    tripNights.textContent = 'Check dates';
    results.innerHTML = `
      <div class="empty-state">
        <p>Your return date must be at least one day after departure so the AI can price lodging accurately.</p>
      </div>
    `;
    return;
  }

  renderDeals(buildDeals(formData), formData);
});

const today = new Date();
const nextMonth = new Date(today);
nextMonth.setDate(today.getDate() + 30);
const nextMonthPlusFive = new Date(today);
nextMonthPlusFive.setDate(today.getDate() + 35);

document.querySelector('#departDate').valueAsDate = nextMonth;
document.querySelector('#returnDate').valueAsDate = nextMonthPlusFive;
renderEmptyState();
