const BASE_URL = "https://weather-app-backend-6one.onrender.com";

export async function getWeather(city) {
  const res = await fetch(
    `${BASE_URL}/api/weather?city=${encodeURIComponent(city)}`
  );

  if (!res.ok) {
      throw new Error("City not found");
  }

  const data = await res.json();

  return data;
  
}