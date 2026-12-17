import axios from 'axios';
import { useState } from 'react';

function WeatherSearch({ onSearch, onGetLocation, loading }) {

    const [city, setCity] = useState('');

    const hundleSearch = () => {
        if (city) {
            onSearch(city);
        }
    }

    const hundleGetLocation = async () => {

        // if (navigator.geolocation) {
        //     navigator.geolocation.getCurrentPosition((position) => {
        //         onGetLocation(position.coords.latitude, position.coords.longitude);
        //     });
        // }

        try {
            // ip-api.com (version gratuite) ne supporte pas HTTPS -> bloqué en prod (mixed content)

            // const position = await axios("http://ip-api.com/json");
            // const data = position.data;
            // const { lat, lon } = data;

            const position = await axios("https://get.geojs.io/v1/ip/geo.json");
            const data = position.data;
            const { latitude: lat, longitude: lon } = data;


            //console.log(data.lat, data.lon);

            console.log(data);

            onGetLocation(lat, lon);

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <form >
            {/* {loading && <p role="status">Chargement de la meteo...</p>} */}
            <input type="text" name="city" aria-label="Ville" placeholder="Enter city" value={city} onChange={(e) => setCity(e.target.value)} required disabled={loading} />
            <button type="submit" onClick={(e) => { e.preventDefault(); hundleSearch(); }} disabled={loading || !city.trim()}>{loading ? 'Chargement...' : 'Get Weather'}</button>
            <button type="button" onClick={hundleGetLocation} >{loading ? 'Chargement...' : 'Get Location'}</button>
        </form>
    )
}

export default WeatherSearch