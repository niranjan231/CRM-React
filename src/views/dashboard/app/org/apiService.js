// src/views/dashboard/app/org/apiService.js

// Example base URL for your API server or external service
const BASE_URL = "https://example.com/api/location";

export async function getCountries() {
  try {
    const response = await fetch(`${BASE_URL}/countries`);
    if (!response.ok) throw new Error("Failed to fetch countries");
    const data = await response.json();
    return data.countries; // assuming API responds with { countries: [...] }
  } catch (error) {
    console.error("Error in getCountries:", error);
    throw error;
  }
}

export async function getState(country) {
  try {
    const response = await fetch(`${BASE_URL}/states?country=${encodeURIComponent(country)}`);
    if (!response.ok) throw new Error("Failed to fetch states");
    const data = await response.json();
    return data.states; // assuming API responds with { states: [...] }
  } catch (error) {
    console.error("Error in getState:", error);
    throw error;
  }
}

export async function getCity(state) {
  try {
    const response = await fetch(`${BASE_URL}/cities?state=${encodeURIComponent(state)}`);
    if (!response.ok) throw new Error("Failed to fetch cities");
    const data = await response.json();
    return data.cities; // assuming API responds with { cities: [...] }
  } catch (error) {
    console.error("Error in getCity:", error);
    throw error;
  }
}
