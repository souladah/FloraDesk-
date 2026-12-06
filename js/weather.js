const FROST = 2;
const HEAT = 35;
const WIND = 40;
const RAIN_PROBABILITY = 50;


function getAdvice(temperature, wind, precipitation, probability) {

    if (temperature <= FROST) {
        return "Risque de gel : protéger les plantes fragiles.";
    }

    if (temperature >= HEAT) {
        return "Forte chaleur : surveiller l'hydratation.";
    }

    if (wind >= WIND) {
        return "Vent fort : tuteurer les jeunes plants.";
    }

    if (precipitation > 0 || probability >= RAIN_PROBABILITY) {
        return "Pluie prévue : réduire l'arrosage extérieur.";
    }

    return "Conditions normales : arrosage habituel.";
}


export async function fetchWeather(city) {
    const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name="
        + encodeURIComponent(city)
        + "&count=1&language=fr";

    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) {
        throw new Error("Erreur lors de la recherche de la ville.");
    }
    const geo = await geoResponse.json();
    console.log(geo)
    if (!geo.results || geo.results.length === 0) {
        throw new Error("Ville introuvable : " + city);
    }
    console.log(geo.results[0]);
    const place = geo.results[0];


    const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude="
        + place.latitude
        + "&longitude=" + place.longitude
        + "&current=temperature_2m,wind_speed_10m"
        + "&daily=precipitation_sum,precipitation_probability_max"
        + "&forecast_days=1&timezone=auto";


    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
        throw new Error("Erreur lors de la récupération de la météo.");
    }

    const data = await weatherResponse.json();


    const temperature = data.current.temperature_2m;
    const wind = data.current.wind_speed_10m;

    const precipitation = data.daily.precipitation_sum[0];
    const probability = data.daily.precipitation_probability_max[0];


    const weather = {
        city: place.name,
        country: place.country || "",
        temperature: temperature,
        wind: wind,
        precipitation: precipitation,
        probability: probability,
        advice: getAdvice(temperature, wind, precipitation, probability)
    };

    return weather;
}
