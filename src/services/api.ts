// Service layer for API calls
// Currently using mock data. Replace with actual Axios calls when backend is ready.

import type {
  ProjectAnalysis,
  ProjectInput,
  Requirement,
  ApiDiscoveryResult,
  DiscoveryProgress,
} from "@/types";
import { generateMockDiscoveryResults } from "@/data/mockApiDiscovery";

// ─── Configuration ──────────────────────────────────────────────────────────
// When the backend is ready, set this via environment variable:
// VITE_API_BASE_URL=http://localhost:8000/api/v1
// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api/v1";

// ─── Module 1: Project Analysis ─────────────────────────────────────────────

const mockScenarios: Record<string, Requirement[]> = {
  weather: [
    {
      name: "Current Weather Information",
      description: "Provide real-time weather conditions for searched locations.",
      api_category: "weather",
    },
    {
      name: "Weather Forecast",
      description: "Deliver multi-day and hourly weather forecasting data.",
      api_category: "weather",
    },
    {
      name: "Location-Based Weather",
      description: "Detect user location to provide contextual weather metrics.",
      api_category: "geolocation",
    },
    {
      name: "Severe Weather Alerts",
      description: "Send automated notifications for hazardous weather conditions.",
      api_category: "notifications",
    },
  ],
  travel: [
    {
      name: "Weather Information",
      description: "Provide weather information for travel destinations.",
      api_category: "weather",
    },
    {
      name: "Location Services",
      description: "Provide maps, navigation, and location information.",
      api_category: "maps",
    },
    {
      name: "Places and Attractions",
      description: "Find tourist attractions, points of interest, and monuments.",
      api_category: "places",
    },
    {
      name: "User Authentication",
      description: "Handle traveler accounts, login, and profile security.",
      api_category: "auth",
    },
    {
      name: "Payment Processing",
      description: "Process payments and manage booking transactions.",
      api_category: "payments",
    },
  ],
  food: [
    {
      name: "Menu & Recipe Search",
      description: "Search restaurant dishes, ingredients, and recipe options.",
      api_category: "food",
    },
    {
      name: "Delivery Tracking & Maps",
      description: "Provide live map tracking for delivery personnel and routes.",
      api_category: "maps",
    },
    {
      name: "Payment Processing",
      description: "Secure digital payments, cards, and UPI for order checkout.",
      api_category: "payments",
    },
    {
      name: "Order Notifications",
      description: "Send SMS and push alerts on order status updates.",
      api_category: "notifications",
    },
  ],
  event: [
    {
      name: "Event Discovery & Ticketing",
      description: "Discover upcoming campus events, venues, and registration.",
      api_category: "events",
    },
    {
      name: "Venue Mapping",
      description: "Provide campus maps and location coordinates for venues.",
      api_category: "maps",
    },
    {
      name: "Student Authentication",
      description: "Authenticate university students and faculty organizers.",
      api_category: "auth",
    },
    {
      name: "Event Notifications",
      description: "Broadcast reminders and schedule updates to attendees.",
      api_category: "notifications",
    },
  ],
  health: [
    {
      name: "Patient & Appointment Booking",
      description: "Manage medical appointments, patient schedules, and practitioner data.",
      api_category: "healthcare",
    },
    {
      name: "Clinic Geolocation",
      description: "Locate nearby medical centers, pharmacies, and clinics.",
      api_category: "maps",
    },
    {
      name: "Secure Authentication",
      description: "HIPAA-compliant patient authentication and access management.",
      api_category: "auth",
    },
    {
      name: "Appointment Reminders",
      description: "Send automated SMS and email notifications for clinic visits.",
      api_category: "notifications",
    },
  ],
  learning: [
    {
      name: "Educational Content & Media",
      description: "Access video lectures, book catalogs, and learning materials.",
      api_category: "education",
    },
    {
      name: "Student Identity & Access",
      description: "Manage learner login, roles, and course enrollment authentication.",
      api_category: "auth",
    },
    {
      name: "Course Payments",
      description: "Process tuition fees, subscriptions, and course enrollments.",
      api_category: "payments",
    },
  ],
  default: [
    {
      name: "Weather Information",
      description: "Provide weather information for travel destinations.",
      api_category: "weather",
    },
    {
      name: "Location Services",
      description: "Provide maps and location information.",
      api_category: "maps",
    },
    {
      name: "Places and Attractions",
      description: "Find attractions and places of interest.",
      api_category: "places",
    },
    {
      name: "User Authentication",
      description: "Handle user registration, login, and profile management.",
      api_category: "auth",
    },
    {
      name: "Payment Processing",
      description: "Process payments and manage billing for bookings.",
      api_category: "payments",
    },
  ],
};

/**
 * Simulates an API call to analyze project requirements.
 * Replace this function body with an actual Axios POST request
 * when the FastAPI backend is ready.
 *
 * Example future implementation:
 * ```ts
 * import axios from "axios";
 * const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
 *
 * export async function analyzeProject(input: ProjectInput): Promise<ProjectAnalysis> {
 *   const response = await axios.post<ProjectAnalysis>(
 *     `${API_BASE_URL}/analyze`,
 *     input
 *   );
 *   return response.data;
 * }
 * ```
 */
export async function analyzeProject(
  input: ProjectInput
): Promise<ProjectAnalysis> {
  // Simulate network delay (1.5–2.5 seconds)
  const delay = 1500 + Math.random() * 1000;
  await new Promise((resolve) => setTimeout(resolve, delay));

  const title = input.project_title.trim();
  const lowerTitle = title.toLowerCase();

  // Pick requirements based on title keywords, or default to general travel planner
  let requirements: Requirement[] = mockScenarios.default;
  if (lowerTitle.includes("weather")) {
    requirements = mockScenarios.weather;
  } else if (lowerTitle.includes("travel") || lowerTitle.includes("trip") || lowerTitle.includes("tour")) {
    requirements = mockScenarios.travel;
  } else if (lowerTitle.includes("food") || lowerTitle.includes("restaurant") || lowerTitle.includes("delivery")) {
    requirements = mockScenarios.food;
  } else if (lowerTitle.includes("event") || lowerTitle.includes("college") || lowerTitle.includes("campus")) {
    requirements = mockScenarios.event;
  } else if (lowerTitle.includes("health") || lowerTitle.includes("doctor") || lowerTitle.includes("clinic") || lowerTitle.includes("hospital")) {
    requirements = mockScenarios.health;
  } else if (lowerTitle.includes("learn") || lowerTitle.includes("course") || lowerTitle.includes("education")) {
    requirements = mockScenarios.learning;
  }

  return {
    project_title: title,
    project_summary: `A comprehensive system for ${title.toLowerCase()} that integrates multiple APIs to deliver a seamless user experience. The platform identifies and connects with relevant third-party services to fulfill core project requirements.`,
    requirements: requirements.map((req) => ({ ...req })),
  };
}

// ─── Module 2: API Discovery ────────────────────────────────────────────────

/**
 * Discovery stage definitions with display labels and progress percentages.
 */
const DISCOVERY_STAGES: DiscoveryProgress[] = [
  { stage: "analyzing_requirements", message: "Analyzing project requirements...", percent: 10 },
  { stage: "searching_apis", message: "Searching API sources...", percent: 30 },
  { stage: "evaluating_candidates", message: "Evaluating API candidates...", percent: 55 },
  { stage: "ranking_candidates", message: "Ranking candidates by relevance...", percent: 80 },
  { stage: "generating_recommendations", message: "Generating recommendations...", percent: 95 },
  { stage: "complete", message: "Discovery complete!", percent: 100 },
];

/**
 * Simulates the multi-stage API discovery process.
 * Calls onProgress at each stage to update the UI stepper/progress indicator.
 *
 * Replace this function body with an actual Axios POST request
 * when the FastAPI backend is ready.
 *
 * Example future implementation:
 * ```ts
 * import axios from "axios";
 *
 * export async function discoverApis(
 *   requirements: Requirement[],
 *   _onProgress?: (progress: DiscoveryProgress) => void
 * ): Promise<ApiDiscoveryResult[]> {
 *   const response = await axios.post<{ results: ApiDiscoveryResult[] }>(
 *     `${API_BASE_URL}/discover-apis`,
 *     { requirements }
 *   );
 *   return response.data.results;
 * }
 * ```
 */
export async function discoverApis(
  requirements: Requirement[],
  onProgress?: (progress: DiscoveryProgress) => void
): Promise<ApiDiscoveryResult[]> {
  // Simulate multi-stage discovery with progress updates
  for (const stage of DISCOVERY_STAGES) {
    onProgress?.(stage);
    // Simulate processing time per stage (500–900ms)
    const stageDelay = 500 + Math.random() * 400;
    await new Promise((resolve) => setTimeout(resolve, stageDelay));
  }

  // Generate mock results from the local data
  return generateMockDiscoveryResults(requirements);
}
