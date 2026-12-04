const FROST = 2;
const HEAT = 35;
const WIND = 40;
const RAIN = 60;

async function getJson(url) {
  let response;
  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error("Erreur réseau : vérifiez votre connexion Internet.");
  }
  if (!response.ok) {
    throw new Error("Service indisponible (" + response.status + ")");
  }
  return response.json();
}

function getAdvice(temperature, wind, precipitation, rainProbability) {
  if (temperature <= FROST) return "Risque de gel : protéger les plantes fragiles.";
  if (temperature >= HEAT) return "Forte chaleur : surveiller l'hydratation.";
  if (wind >= WIND) return "Vent fort : tuteurer les jeunes plants.";
  if (rainProbability >= RAIN || precipitation > 0) return "Risque de pluie : réduire l'arrosage extérieur.";
  return "Conditions normales : arrosage habituel.";
}

function getLabel(code) {
  if (code === 0) return "Ciel clair";
  if (code >= 1 && code <= 3) return "Nuageux";
  if (code === 45 || code === 48) return "Brouillard";
  if (code >= 51 && code <= 67) return "Pluie";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "Neige";
  if (code >= 80 && code <= 82) return "Averses";
  if (code >= 95 && code <= 99) return "Orage";
  return "Conditions inconnues";
}

export async function fetchWeather(city) {
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1&language=fr&countryCode=MA";
  const geo = await getJson(geoUrl);

  if (!geo.results) {
    throw new Error("Ville introuvable au Maroc : " + city);
  }
  const place = geo.results[0];

  const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude + "&longitude=" + place.longitude + "&current=temperature_2m,wind_speed_10m,precipitation,weather_code&daily=precipitation_probability_max&forecast_days=1&timezone=auto";
  const data = await getJson(weatherUrl);

  const temperature = data.current.temperature_2m;
  const wind = data.current.wind_speed_10m;
  const precipitation = data.current.precipitation;
  const rainProbability = data.daily.precipitation_probability_max[0] || 0;

  return {
    city: place.name,
    temperature: temperature,
    wind: wind,
    precipitation: precipitation,
    rainProbability: rainProbability,
    label: getLabel(data.current.weather_code),
    advice: getAdvice(temperature, wind, precipitation, rainProbability)
  };
}