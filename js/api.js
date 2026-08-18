// Handles all network requests to the English Janala API endpoints
const API_BASE_URL = "https://openapi.programming-hero.com/api";

// Example base fetch utility for reusable API requests
async function fetchLevels() {
  try {
    const res = await fetch(`${API_BASE_URL}/levels/all`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("API Fetch Error:", error);
    return null;
  }
}
