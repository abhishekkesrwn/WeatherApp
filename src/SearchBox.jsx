import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'

export default function SearchBox({updateInfo}) { //updateInfo passed as props 
    //we should initialize city with "" not as null value
    let [city, setCity] = useState("");
    let [error , setError] = useState(false);

    const URL = "https://api.openweathermap.org/data/2.5/weather";
    const key = "736ecd7cf3bde0120068e9ccd2b872ce"; //error : after creating new key wait for 1-2 hours to respond
    const coordinateUrl = "http://api.openweathermap.org/geo/1.0/direct"

    let getWeatherInfo = async () => {
        try {
          let getcoordinates = await fetch(`${coordinateUrl}?q=${city}&appid=${key}`);
        let cityCoordinates = await getcoordinates.json();
        const citylat = cityCoordinates[0].lat;
        const citylon = cityCoordinates[0].lon;

        let response = await fetch(`${URL}?lat=${citylat}&lon=${citylon}&appid=${key}&units=metric`)
        let jsonResponse = await response.json();
        //database
        let result = {
            city : city,
            temp: jsonResponse.main.temp,
            tempmax: jsonResponse.main.temp_max,
            tempmin: jsonResponse.main.temp_min,
            humidity : jsonResponse.main.humidity,
            weather : jsonResponse.weather[0].description,
            feels_like : jsonResponse.main.feels_like
        }
        console.log(result);
        //return the result object so that it will store in newInfo
        return result;  
        } catch (error) {
            throw error; // throw inbuilt error in console
        }
        
    }
    //onChange property triggers setCity which city name to wrtten input value
    let handleCityName = ((event) => {
        setCity(event.target.value);
    })

    let handleSubmit = async (event) => {
        try {
           event.preventDefault();
        console.log(city)
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo); 
        } catch (error) {
            setError(true); //set error to true then we will show it below button
        }
        
    }
    return (
        <div className='SearchBox'>
            <h1>Search for the Weather</h1>
            <form action="" onSubmit={handleSubmit}>
                <TextField id="searchBox" label="Search" variant="outlined"
                    value={city} //value changes to new city name
                    required
                    onChange={handleCityName}
                />
                <br /><br />
                <Button variant="contained" type='submit'>Submit</Button>
                {error && <p style={{color : "red"}}>No Such Place Exist</p>}
            </form>
        </div>
    )
}