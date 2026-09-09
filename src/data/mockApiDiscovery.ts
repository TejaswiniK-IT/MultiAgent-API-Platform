// Mock API discovery data for frontend demonstration.
// This data is used ONLY for demo/review purposes.
// It will be replaced by real backend responses when the FastAPI service is ready.

import type { ApiCandidate, Requirement, ApiDiscoveryResult } from "@/types";

// ─── Generic candidate pools keyed by API category ──────────────────────────

const candidatesByCategory: Record<string, ApiCandidate[]> = {
  weather: [
    {
      id: "openweather",
      name: "OpenWeatherMap",
      description:
        "Comprehensive weather data API providing current conditions, forecasts, historical data, and weather alerts for any location worldwide.",
      category: "weather",
      relevance_score: 94,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/data/2.5/weather", description: "Current weather data" },
        { method: "GET", path: "/data/2.5/forecast", description: "5-day weather forecast" },
        { method: "GET", path: "/data/2.5/onecall", description: "One Call API for all data" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.openweathermap.org",
      is_recommended: true,
      recommendation_reason:
        "Best overall match — extensive documentation, generous free tier, and wide coverage of weather data endpoints.",
    },
    {
      id: "weatherapi",
      name: "WeatherAPI",
      description:
        "Real-time and forecast weather data API with astronomy, time zone, and sports data. Supports multiple output formats.",
      category: "weather",
      relevance_score: 89,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/v1/current.json", description: "Current weather" },
        { method: "GET", path: "/v1/forecast.json", description: "Weather forecast" },
        { method: "GET", path: "/v1/search.json", description: "Location search" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.weatherapi.com",
      is_recommended: false,
      recommendation_reason:
        "Strong alternative with clean JSON responses and integrated location search.",
    },
    {
      id: "tomorrowio",
      name: "Tomorrow.io",
      description:
        "AI-powered weather intelligence platform offering hyper-local weather data, severe weather alerts, and historical analytics.",
      category: "weather",
      relevance_score: 84,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/v4/timelines", description: "Weather timelines" },
        { method: "GET", path: "/v4/events", description: "Weather events and alerts" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://api.tomorrow.io",
      is_recommended: false,
      recommendation_reason:
        "Advanced AI-powered predictions, but higher integration complexity.",
    },
  ],

  maps: [
    {
      id: "mapbox",
      name: "Mapbox",
      description:
        "Powerful mapping platform offering customizable maps, geocoding, navigation, and spatial analysis APIs.",
      category: "maps",
      relevance_score: 91,
      documentation_available: true,
      authentication: "Access Token",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/geocoding/v5/{endpoint}", description: "Geocoding and reverse geocoding" },
        { method: "GET", path: "/directions/v5/{profile}", description: "Turn-by-turn directions" },
        { method: "GET", path: "/styles/v1/{username}", description: "Map styles" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.mapbox.com",
      is_recommended: true,
      recommendation_reason:
        "Excellent documentation, generous free tier, highly customizable maps with modern design.",
    },
    {
      id: "googlemaps",
      name: "Google Maps Platform",
      description:
        "Industry-standard mapping platform offering maps, routes, places, and geolocation services with global coverage.",
      category: "maps",
      relevance_score: 89,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/maps/api/geocode/json", description: "Geocoding service" },
        { method: "GET", path: "/maps/api/directions/json", description: "Directions service" },
        { method: "GET", path: "/maps/api/place/nearbysearch/json", description: "Nearby places" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://maps.googleapis.com",
      is_recommended: false,
      recommendation_reason:
        "Most widely-used mapping platform with unmatched data quality, but requires billing setup.",
    },
    {
      id: "openstreetmap",
      name: "OpenStreetMap (Nominatim)",
      description:
        "Free, open-source geographic data and geocoding service built by a community of contributors.",
      category: "maps",
      relevance_score: 78,
      documentation_available: true,
      authentication: "None",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/search", description: "Forward geocoding" },
        { method: "GET", path: "/reverse", description: "Reverse geocoding" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://nominatim.openstreetmap.org",
      is_recommended: false,
      recommendation_reason:
        "Completely free and open-source, but rate-limited and less feature-rich.",
    },
  ],

  places: [
    {
      id: "foursquare",
      name: "Foursquare Places API",
      description:
        "Location intelligence platform providing detailed information about places, venues, and points of interest worldwide.",
      category: "places",
      relevance_score: 90,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/v3/places/search", description: "Search places" },
        { method: "GET", path: "/v3/places/{fsq_id}", description: "Place details" },
        { method: "GET", path: "/v3/places/{fsq_id}/photos", description: "Place photos" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.foursquare.com",
      is_recommended: true,
      recommendation_reason:
        "Rich dataset of 100M+ places with detailed categories, tips, and photos. Easy to integrate.",
    },
    {
      id: "googleplaces",
      name: "Google Places API",
      description:
        "Returns detailed information about places and establishments using Google's comprehensive database.",
      category: "places",
      relevance_score: 88,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/maps/api/place/textsearch/json", description: "Text-based search" },
        { method: "GET", path: "/maps/api/place/details/json", description: "Place details" },
        { method: "GET", path: "/maps/api/place/photo", description: "Place photos" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://maps.googleapis.com",
      is_recommended: false,
      recommendation_reason:
        "Backed by Google's vast dataset with reviews and ratings, but requires billing.",
    },
    {
      id: "yelp",
      name: "Yelp Fusion API",
      description:
        "Access to Yelp's dataset of business information, reviews, and ratings for local businesses and attractions.",
      category: "places",
      relevance_score: 82,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/v3/businesses/search", description: "Business search" },
        { method: "GET", path: "/v3/businesses/{id}", description: "Business details" },
        { method: "GET", path: "/v3/businesses/{id}/reviews", description: "Business reviews" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.yelp.com",
      is_recommended: false,
      recommendation_reason:
        "Strong review-centric data, especially for restaurants and local services.",
    },
  ],

  auth: [
    {
      id: "auth0",
      name: "Auth0",
      description:
        "Flexible, drop-in authentication and authorization platform supporting social, enterprise, and passwordless login.",
      category: "auth",
      relevance_score: 93,
      documentation_available: true,
      authentication: "OAuth 2.0",
      api_type: "REST",
      endpoints: [
        { method: "POST", path: "/oauth/token", description: "Get access token" },
        { method: "GET", path: "/userinfo", description: "Get user profile" },
        { method: "POST", path: "/dbconnections/signup", description: "User signup" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://YOUR_DOMAIN.auth0.com",
      is_recommended: true,
      recommendation_reason:
        "Industry-leading auth platform with excellent SDK support, free tier for up to 7,000 users.",
    },
    {
      id: "firebase-auth",
      name: "Firebase Authentication",
      description:
        "Google's authentication service supporting email/password, phone, and federated identity providers.",
      category: "auth",
      relevance_score: 90,
      documentation_available: true,
      authentication: "API Key + SDK",
      api_type: "REST / SDK",
      endpoints: [
        { method: "POST", path: "/v1/accounts:signUp", description: "Create user account" },
        { method: "POST", path: "/v1/accounts:signInWithPassword", description: "Sign in" },
        { method: "POST", path: "/v1/accounts:lookup", description: "Get user data" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://identitytoolkit.googleapis.com",
      is_recommended: false,
      recommendation_reason:
        "Seamless integration with other Firebase/Google services, generous free tier.",
    },
    {
      id: "clerk",
      name: "Clerk",
      description:
        "Modern user management and authentication platform with pre-built UI components and session management.",
      category: "auth",
      relevance_score: 85,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/v1/users", description: "List users" },
        { method: "POST", path: "/v1/users", description: "Create user" },
        { method: "GET", path: "/v1/sessions", description: "List sessions" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.clerk.com",
      is_recommended: false,
      recommendation_reason:
        "Modern developer experience with pre-built React components, but newer platform.",
    },
  ],

  payments: [
    {
      id: "stripe",
      name: "Stripe",
      description:
        "Complete payment infrastructure for the internet, supporting cards, wallets, bank transfers, and subscriptions.",
      category: "payments",
      relevance_score: 95,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "POST", path: "/v1/charges", description: "Create a charge" },
        { method: "POST", path: "/v1/payment_intents", description: "Create payment intent" },
        { method: "GET", path: "/v1/customers", description: "List customers" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://api.stripe.com",
      is_recommended: true,
      recommendation_reason:
        "Industry standard with exceptional documentation, extensive SDK support, and robust test mode.",
    },
    {
      id: "razorpay",
      name: "Razorpay",
      description:
        "Payment gateway supporting cards, UPI, net banking, and wallets with focus on the Indian market.",
      category: "payments",
      relevance_score: 88,
      documentation_available: true,
      authentication: "API Key + Secret",
      api_type: "REST",
      endpoints: [
        { method: "POST", path: "/v1/orders", description: "Create order" },
        { method: "POST", path: "/v1/payments/{id}/capture", description: "Capture payment" },
        { method: "GET", path: "/v1/payments", description: "Fetch payments" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.razorpay.com",
      is_recommended: false,
      recommendation_reason:
        "Strong choice for India-centric applications with UPI and local payment method support.",
    },
    {
      id: "paypal",
      name: "PayPal REST API",
      description:
        "Global payment platform supporting online payments, invoicing, and subscription billing.",
      category: "payments",
      relevance_score: 83,
      documentation_available: true,
      authentication: "OAuth 2.0",
      api_type: "REST",
      endpoints: [
        { method: "POST", path: "/v2/checkout/orders", description: "Create order" },
        { method: "POST", path: "/v2/checkout/orders/{id}/capture", description: "Capture payment" },
        { method: "GET", path: "/v1/payments/payment", description: "List payments" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://api-m.paypal.com",
      is_recommended: false,
      recommendation_reason:
        "Widest global consumer adoption, but more complex integration flow.",
    },
  ],

  geolocation: [
    {
      id: "ipapi",
      name: "IP-API",
      description:
        "Fast, accurate IP geolocation API providing location data based on IP address, including city, region, and coordinates.",
      category: "geolocation",
      relevance_score: 87,
      documentation_available: true,
      authentication: "None (free tier)",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/json/{ip}", description: "IP geolocation lookup" },
        { method: "POST", path: "/batch", description: "Batch IP lookup" },
      ],
      integration_difficulty: "Easy",
      base_url: "http://ip-api.com",
      is_recommended: true,
      recommendation_reason:
        "No authentication required for basic use, fast response times, and accurate location data.",
    },
    {
      id: "ipgeolocation",
      name: "ipgeolocation.io",
      description:
        "IP geolocation and related data services including timezone, currency, and security information.",
      category: "geolocation",
      relevance_score: 82,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/ipgeo", description: "IP geolocation" },
        { method: "GET", path: "/timezone", description: "Timezone info" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.ipgeolocation.io",
      is_recommended: false,
      recommendation_reason:
        "Additional timezone and security data beyond basic geolocation.",
    },
  ],

  transportation: [
    {
      id: "googledirections",
      name: "Google Directions API",
      description:
        "Provides routes, travel times, and distances for driving, walking, cycling, and transit between locations.",
      category: "transportation",
      relevance_score: 92,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/maps/api/directions/json", description: "Get directions" },
        { method: "GET", path: "/maps/api/distancematrix/json", description: "Distance matrix" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://maps.googleapis.com",
      is_recommended: true,
      recommendation_reason:
        "Most comprehensive routing data with real-time traffic, transit schedules, and multi-modal directions.",
    },
    {
      id: "openrouteservice",
      name: "OpenRouteService",
      description:
        "Open-source routing API based on OpenStreetMap data, supporting directions, isochrones, and matrix calculations.",
      category: "transportation",
      relevance_score: 83,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/v2/directions/{profile}", description: "Get directions" },
        { method: "POST", path: "/v2/isochrones/{profile}", description: "Isochrone calculation" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.openrouteservice.org",
      is_recommended: false,
      recommendation_reason:
        "Free and open-source alternative with solid routing capabilities.",
    },
  ],

  food: [
    {
      id: "spoonacular",
      name: "Spoonacular",
      description:
        "Comprehensive food and recipe API covering recipes, ingredients, menu items, and meal planning.",
      category: "food",
      relevance_score: 91,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/recipes/complexSearch", description: "Search recipes" },
        { method: "GET", path: "/recipes/{id}/information", description: "Recipe details" },
        { method: "GET", path: "/food/menuItems/search", description: "Search menu items" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.spoonacular.com",
      is_recommended: true,
      recommendation_reason:
        "Most comprehensive food API with 380,000+ recipes and robust search capabilities.",
    },
    {
      id: "edamam",
      name: "Edamam Recipe API",
      description:
        "Recipe search and nutritional analysis API with diet and health label filtering.",
      category: "food",
      relevance_score: 85,
      documentation_available: true,
      authentication: "API Key + App ID",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/api/recipes/v2", description: "Search recipes" },
        { method: "GET", path: "/api/nutrition-data", description: "Nutrition analysis" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.edamam.com",
      is_recommended: false,
      recommendation_reason:
        "Strong nutritional analysis capabilities and diet-specific filtering.",
    },
  ],

  education: [
    {
      id: "youtube-data",
      name: "YouTube Data API",
      description:
        "Access to YouTube video metadata, search, playlists, and channel information for educational content integration.",
      category: "education",
      relevance_score: 90,
      documentation_available: true,
      authentication: "API Key / OAuth 2.0",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/youtube/v3/search", description: "Search videos" },
        { method: "GET", path: "/youtube/v3/videos", description: "Video details" },
        { method: "GET", path: "/youtube/v3/playlists", description: "List playlists" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://www.googleapis.com",
      is_recommended: true,
      recommendation_reason:
        "Largest video library with extensive educational content, strong search and playlist features.",
    },
    {
      id: "open-library",
      name: "Open Library API",
      description:
        "Free, open API for accessing book metadata, covers, and reading lists from the Internet Archive.",
      category: "education",
      relevance_score: 82,
      documentation_available: true,
      authentication: "None",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/search.json", description: "Search books" },
        { method: "GET", path: "/works/{olid}.json", description: "Work details" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://openlibrary.org",
      is_recommended: false,
      recommendation_reason:
        "Completely free with no authentication required, ideal for book-related content.",
    },
  ],

  healthcare: [
    {
      id: "fhir",
      name: "HL7 FHIR API",
      description:
        "Healthcare interoperability standard for exchanging patient, appointment, and clinical data between systems.",
      category: "healthcare",
      relevance_score: 91,
      documentation_available: true,
      authentication: "OAuth 2.0",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/Patient", description: "Patient records" },
        { method: "POST", path: "/Appointment", description: "Schedule appointment" },
        { method: "GET", path: "/Practitioner", description: "Practitioner info" },
      ],
      integration_difficulty: "Complex",
      base_url: "https://fhir.example.com/r4",
      is_recommended: true,
      recommendation_reason:
        "Industry-standard healthcare interoperability protocol used by major healthcare systems.",
    },
    {
      id: "doctolib",
      name: "Doctolib API",
      description:
        "Appointment scheduling platform API for healthcare practitioners and patient booking management.",
      category: "healthcare",
      relevance_score: 84,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/api/availabilities", description: "Check availability" },
        { method: "POST", path: "/api/appointments", description: "Book appointment" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://api.doctolib.com",
      is_recommended: false,
      recommendation_reason:
        "Streamlined appointment booking, but limited geographic availability.",
    },
  ],

  events: [
    {
      id: "eventbrite",
      name: "Eventbrite API",
      description:
        "Event management and ticketing platform API for creating, managing, and discovering events.",
      category: "events",
      relevance_score: 92,
      documentation_available: true,
      authentication: "OAuth 2.0",
      api_type: "REST",
      endpoints: [
        { method: "GET", path: "/v3/events/search", description: "Search events" },
        { method: "POST", path: "/v3/events", description: "Create event" },
        { method: "GET", path: "/v3/events/{id}", description: "Event details" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://www.eventbriteapi.com",
      is_recommended: true,
      recommendation_reason:
        "Comprehensive event management with ticketing, attendee tracking, and analytics.",
    },
    {
      id: "google-calendar",
      name: "Google Calendar API",
      description:
        "Calendar and scheduling API for creating events, managing attendees, and syncing schedules.",
      category: "events",
      relevance_score: 88,
      documentation_available: true,
      authentication: "OAuth 2.0",
      api_type: "REST",
      endpoints: [
        { method: "POST", path: "/calendars/{calendarId}/events", description: "Create event" },
        { method: "GET", path: "/calendars/{calendarId}/events", description: "List events" },
      ],
      integration_difficulty: "Moderate",
      base_url: "https://www.googleapis.com/calendar/v3",
      is_recommended: false,
      recommendation_reason:
        "Seamless calendar integration for scheduling, widely used across organizations.",
    },
  ],

  notifications: [
    {
      id: "twilio",
      name: "Twilio",
      description:
        "Cloud communications platform for SMS, voice, email, and push notifications via programmable APIs.",
      category: "notifications",
      relevance_score: 93,
      documentation_available: true,
      authentication: "Account SID + Auth Token",
      api_type: "REST",
      endpoints: [
        { method: "POST", path: "/2010-04-01/Accounts/{sid}/Messages.json", description: "Send SMS" },
        { method: "POST", path: "/2010-04-01/Accounts/{sid}/Calls.json", description: "Make call" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.twilio.com",
      is_recommended: true,
      recommendation_reason:
        "Industry-leading communications platform with SMS, voice, and email in a single API.",
    },
    {
      id: "sendgrid",
      name: "SendGrid",
      description:
        "Email delivery service for transactional and marketing emails with templates and analytics.",
      category: "notifications",
      relevance_score: 87,
      documentation_available: true,
      authentication: "API Key",
      api_type: "REST",
      endpoints: [
        { method: "POST", path: "/v3/mail/send", description: "Send email" },
        { method: "GET", path: "/v3/templates", description: "List templates" },
      ],
      integration_difficulty: "Easy",
      base_url: "https://api.sendgrid.com",
      is_recommended: false,
      recommendation_reason:
        "Best-in-class email delivery with high deliverability rates and template management.",
    },
  ],
};

/**
 * Generates mock discovery results for a set of requirements.
 * Looks up candidates from the category pool. If no pool exists for a category,
 * generates generic placeholder candidates.
 */
export function generateMockDiscoveryResults(
  requirements: Requirement[]
): ApiDiscoveryResult[] {
  return requirements.map((req) => {
    const category = req.api_category.toLowerCase();
    const candidates = candidatesByCategory[category];

    if (candidates && candidates.length > 0) {
      const recommended = candidates.find((c) => c.is_recommended);
      return {
        requirement: req,
        candidates: candidates.map((c) => enrichCandidate({ ...c })),
        recommended_api_id: recommended?.id ?? candidates[0].id,
      };
    }

    // Fallback: generate generic candidates for unknown categories
    const fallback: ApiCandidate[] = [
      {
        id: `${category}-api-1`,
        name: `${capitalize(category)} Service API`,
        description: `A comprehensive ${category} API providing relevant data and services for ${req.name.toLowerCase()}.`,
        category,
        relevance_score: 86,
        documentation_available: true,
        authentication: "API Key",
        api_type: "REST",
        endpoints: [
          { method: "GET", path: `/v1/${category}/search`, description: `Search ${category} data` },
          { method: "GET", path: `/v1/${category}/{id}`, description: `Get ${category} details` },
        ],
        integration_difficulty: "Easy",
        base_url: `https://api.${category}service.com`,
        is_recommended: true,
        recommendation_reason: `Best available match for ${req.name} based on relevance and documentation quality.`,
      },
      {
        id: `${category}-api-2`,
        name: `Open ${capitalize(category)} API`,
        description: `Open-source ${category} data API with community-maintained documentation.`,
        category,
        relevance_score: 78,
        documentation_available: true,
        authentication: "API Key",
        api_type: "REST",
        endpoints: [
          { method: "GET", path: `/api/${category}`, description: `List ${category} data` },
        ],
        integration_difficulty: "Easy",
        base_url: `https://open${category}api.org`,
        is_recommended: false,
        recommendation_reason: `Free alternative with basic ${category} data coverage.`,
      },
    ];

    return {
      requirement: req,
      candidates: fallback.map((c) => enrichCandidate(c)),
      recommended_api_id: fallback[0].id,
    };
  });
}

const docUrls: Record<string, string> = {
  openweather: "https://openweathermap.org/api",
  weatherapi: "https://www.weatherapi.com/docs/",
  tomorrowio: "https://docs.tomorrow.io/",
  mapbox: "https://docs.mapbox.com/api/",
  googlemaps: "https://developers.google.com/maps/documentation",
  openstreetmap: "https://nominatim.org/release-docs/latest/api/Search/",
  foursquare: "https://docs.foursquare.com/developer/reference/places-api-overview",
  googleplaces: "https://developers.google.com/maps/documentation/places/web-service",
  yelp: "https://docs.developer.yelp.com/docs/fusion-intro",
  auth0: "https://auth0.com/docs/api/authentication",
  "firebase-auth": "https://firebase.google.com/docs/reference/rest/auth",
  clerk: "https://clerk.com/docs/reference/backend-api",
  stripe: "https://docs.stripe.com/api",
  razorpay: "https://razorpay.com/docs/api/",
  paypal: "https://developer.paypal.com/docs/api/overview/",
  ipapi: "https://ip-api.com/docs/api:json",
  ipgeolocation: "https://ipgeolocation.io/documentation.html",
  googledirections: "https://developers.google.com/maps/documentation/directions",
  openrouteservice: "https://openrouteservice.org/dev/#/api-docs",
  spoonacular: "https://spoonacular.com/food-api/docs",
  edamam: "https://developer.edamam.com/edamam-docs-recipe-api",
  "youtube-data": "https://developers.google.com/youtube/v3/docs",
  "open-library": "https://openlibrary.org/developers/api",
  fhir: "https://hl7.org/fhir/overview.html",
  doctolib: "https://www.doctolib.fr",
  eventbrite: "https://www.eventbrite.com/platform/api/",
  "google-calendar": "https://developers.google.com/calendar/api/v3/reference",
  twilio: "https://www.twilio.com/docs/usage/api",
  sendgrid: "https://docs.sendgrid.com/api-reference",
};

const rateLimits: Record<string, string> = {
  openweather: "60 calls/minute (Free tier)",
  weatherapi: "1,000,000 calls/month (Free tier)",
  tomorrowio: "25 calls/hour (Free tier)",
  mapbox: "100,000 requests/month (Free tier)",
  googlemaps: "Pay-as-you-go ($200 free monthly credit)",
  openstreetmap: "1 request/second (Nominatim Usage Policy)",
  foursquare: "100,000 calls/month (Free tier)",
  googleplaces: "Pay-as-you-go ($200 free monthly credit)",
  yelp: "500 calls/day (Free tier)",
  auth0: "Up to 7,000 active users (Free tier)",
  "firebase-auth": "50,000 monthly active users (Free tier)",
  clerk: "10,000 monthly active users (Free tier)",
  stripe: "100 read requests/second in test mode",
  razorpay: "No rate limit in test mode",
  paypal: "No strict rate limit in sandbox",
  ipapi: "45 requests/minute (Free tier)",
  ipgeolocation: "1,000 requests/day (Free tier)",
  googledirections: "Pay-as-you-go ($200 monthly credit)",
  openrouteservice: "2,000 requests/day (Free tier)",
  spoonacular: "150 requests/day (Free tier)",
  edamam: "10 requests/minute (Free tier)",
  "youtube-data": "10,000 units/day (Free tier)",
  "open-library": "No strict rate limit (Open Library Archive)",
  fhir: "Information unavailable",
  doctolib: "Information unavailable",
  eventbrite: "1,000 calls/hour (Developer tier)",
  "google-calendar": "1,000,000 queries/day (Free tier)",
  twilio: "1 concurrent request (Trial tier)",
  sendgrid: "100 emails/day (Free tier)",
};

function enrichCandidate(c: ApiCandidate): ApiCandidate {
  const docUrl = docUrls[c.id] || "https://example.com/docs";
  const rateLimit = rateLimits[c.id] || "Information unavailable";

  const enrichedEndpoints = c.endpoints.map((ep) => {
    if (ep.parameters && ep.parameters.length > 0) return ep;

    // Generate smart, domain-accurate parameters for the endpoint
    const params = [];

    // Path parameters if any
    const pathMatches = ep.path.match(/\{([^}]+)\}/g);
    if (pathMatches) {
      for (const match of pathMatches) {
        const paramName = match.replace(/[{}]/g, "");
        params.push({
          name: paramName,
          value: paramName === "ip" ? "" : paramName === "id" ? "101" : paramName,
          type: "path" as const,
          required: true,
          description: `Path parameter for ${paramName}`,
        });
      }
    }

    // Query parameters based on API and endpoint
    if (c.id === "openweather") {
      params.push(
        { name: "q", value: "London", type: "query" as const, required: true, description: "City name, state code, or country code" },
        { name: "appid", value: "", type: "query" as const, required: true, isAuth: true, description: "OpenWeatherMap API key" },
        { name: "units", value: "metric", type: "query" as const, required: false, description: "Units of measurement (metric / imperial)" }
      );
    } else if (c.id === "weatherapi") {
      params.push(
        { name: "key", value: "", type: "query" as const, required: true, isAuth: true, description: "WeatherAPI API Key" },
        { name: "q", value: "London", type: "query" as const, required: true, description: "Query location (city, zip, or coordinates)" }
      );
    } else if (c.id === "ipapi") {
      params.push(
        { name: "fields", value: "status,message,country,city,lat,lon,timezone,query", type: "query" as const, required: false, description: "Comma-separated list of fields to return" }
      );
    } else if (c.id === "openstreetmap") {
      params.push(
        { name: "q", value: "Tokyo Tower", type: "query" as const, required: true, description: "Address, landmark or city query" },
        { name: "format", value: "json", type: "query" as const, required: true, description: "Output format (json, jsonv2)" }
      );
    } else if (c.id === "open-library") {
      params.push(
        { name: "q", value: "Computer Science", type: "query" as const, required: true, description: "Book search query" },
        { name: "limit", value: "5", type: "query" as const, required: false, description: "Maximum records to return" }
      );
    } else if (c.authentication.toLowerCase().includes("key") || c.authentication.toLowerCase().includes("token")) {
      params.push(
        { name: "q", value: "sample_query", type: "query" as const, required: true, description: "Query parameter" },
        { name: "apikey", value: "", type: "query" as const, required: true, isAuth: true, description: `${c.name} API Key` }
      );
    } else if (c.authentication.toLowerCase().includes("oauth") || c.authentication.toLowerCase().includes("bearer")) {
      params.push(
        { name: "Authorization", value: "", type: "header" as const, required: true, isAuth: true, description: "Bearer <access_token>" }
      );
    }

    // Expected fields for validation
    let expectedFields = ep.expected_fields;
    if (!expectedFields || expectedFields.length === 0) {
      if (c.category === "weather") expectedFields = ["weather", "main", "temp"];
      else if (c.category === "maps") expectedFields = ["lat", "lon", "display_name"];
      else if (c.category === "places") expectedFields = ["results", "places", "name"];
      else if (c.category === "geolocation") expectedFields = ["country", "city", "lat"];
      else if (c.category === "education") expectedFields = ["docs", "numFound", "title"];
      else if (c.category === "auth") expectedFields = ["access_token", "token_type", "id"];
      else if (c.category === "payments") expectedFields = ["id", "status", "amount"];
      else expectedFields = ["id", "status", "data"];
    }

    return {
      ...ep,
      parameters: params,
      expected_fields: expectedFields,
    };
  });

  return {
    ...c,
    documentation_url: docUrl,
    rate_limit: rateLimit,
    request_format: "JSON / Query Parameters",
    response_format: "JSON",
    endpoints: enrichedEndpoints,
  };
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
