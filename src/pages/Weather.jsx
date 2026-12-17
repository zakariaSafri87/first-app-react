import { Typography } from '@mui/material'
import WeatherSearch from '../component/WeatherSearch'
import WeatherDetails from '../component/WeatherDetails'
import { useState } from 'react'
import axios from 'axios'


function Weather() {

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    // const [error, setError] = useState('');

    // const hundelSubmit = async (city) => {
    //     setLoading(true);
    //     setError('');
    //     setWeather(null);

    //     try {
    //         const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
    //         if (!apiKey) {
    //             throw new Error('La cle OpenWeatherMap est manquante.');
    //         }

    //         const params = new URLSearchParams({
    //             q: city,
    //             appid: apiKey,
    //             units: 'metric',
    //             lang: 'fr'
    //         });
    //         const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`);

    //         if (!response.ok) {
    //             if (response.status === 404) {
    //                 throw new Error('Ville introuvable. Verifiez le nom saisi.');
    //             }
    //             if (response.status === 401) {
    //                 throw new Error('Cle OpenWeatherMap invalide ou pas encore active.');
    //             }
    //             throw new Error('Le service meteo est indisponible. Reessayez plus tard.');
    //         }

    //         const data = await response.json();
    //         setWeather({
    //             city: `${data.name}, ${data.sys.country}`,
    //             temperature: data.main.temp,
    //             minTemperature: data.main.temp_min,
    //             maxTemperature: data.main.temp_max,
    //             humidity: data.main.humidity,
    //             windSpeed: data.wind.speed
    //         });
    //     } catch (error) {
    //         setError(error instanceof TypeError
    //             ? 'Impossible de recuperer la meteo. Verifiez votre connexion.'
    //             : error.message);
    //     } finally {
    //         setLoading(false);
    //     }
    // }


    const fetchWeather = async (city) => {

        try {
            setLoading(true);

            const apiKey = "c8262f8fd78fd8c9f8a80f6e9fc99053"
            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather`, {
                params: {
                    q: city,
                    appid: apiKey,
                    units: 'metric',
                    lang: 'fr'
                }
            })

            console.log(response.data);

            const { name, weather, main, wind } = response.data;
            const weatherData = {
                city: `${name}, ${response.data.sys.country}`,
                temperature: main.temp,
                description: weather[0].description,
                minTemperature: main.temp_min,
                maxTemperature: main.temp_max,
                humidity: main.humidity,
                windSpeed: wind.speed,
                icon: weather[0].main
            };

            setWeatherData(weatherData);

            return response.data;

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        } 
        

        // alert(`Fetching weather for ${city}`)
    }  
    
    // fetch Weather by location
    const fetchWeatherByLocation = async (lat , long) => {

        try {
            setLoading(true);

            const apiKey = "c8262f8fd78fd8c9f8a80f6e9fc99053"
            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather`, {
                params: {
                    lat: lat,
                    lon: long,
                    appid: apiKey,
                    units: 'metric',
                    lang: 'fr'
                }
            })

            //console.log(response.data);

            const { name, weather, main, wind } = response.data;
            const weatherData = {
                city: `${name}, ${response.data.sys.country}`,
                temperature: main.temp,
                description: weather[0].description,
                minTemperature: main.temp_min,
                maxTemperature: main.temp_max,
                humidity: main.humidity,
                windSpeed: wind.speed,
                icon: weather[0].main
            };

            setWeatherData(weatherData);

            return response.data;

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        } 
        
    }

    return (
        <div>
            <Typography variant="h1" sx={{ fontSize: "2em", margin: "0.67em 0" }}>Weather API</Typography>

            <WeatherSearch onSearch={fetchWeather} onGetLocation={fetchWeatherByLocation} loading={loading} />

            {loading && <p role="status">Chargement de la meteo...</p>}

            {weatherData && (
                <WeatherDetails data={weatherData} />
            )}

        </div>
    )
}

export default Weather