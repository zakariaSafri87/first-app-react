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
            const position = await fetch("http://ip-api.com/json");
            const data = await position.json();
            const { lat, lon } = data;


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