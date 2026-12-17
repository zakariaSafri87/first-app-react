import {WbSunny, Cloud, Grain, AcUnit, Thunderstorm} from '@mui/icons-material'
import { Typography } from '@mui/material'

function WeatherDetails({ data }) {

    const renderIcon = () => {
        switch (data.icon) {
            case 'Clear':
                return <WbSunny />;
            case 'Clouds':
                return <Cloud />;
            case 'Rain':
                return <Grain />;
            case 'Snow':
                return <AcUnit />;
            case 'Thunderstorm':
                return <Thunderstorm />;
            default:
                return <Cloud />;
        }
    }


    return (
        <div className="weather-result">
            <p>City: {data.city}</p>
            <Typography variant="h4" sx={{ fontSize: "2em", margin: "0.67em 0" }}>{data.temperature} °C {renderIcon()}</Typography>
            <p>Description: {data.description}</p>
            <p>Min Temperature: {data.minTemperature} °C</p>
            <p>Max Temperature: {data.maxTemperature} °C</p>
            <p>Humidity: {data.humidity} %</p>
            <p>Wind Speed: {data.windSpeed} m/s</p>
            {/* <p>Icon: {renderIcon()}</p> */}
        </div>
    )
}

export default WeatherDetails