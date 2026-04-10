import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import "./WeatherApp.css"
import { useState } from "react";

export default function WeatherApp(){
    let [weatherInfo , setWeatherInfo] = useState({
        city : "Delhi",
        feels_like: 24.68,
        humidity: 41,
        temp: 25.05,
        tempmax: 25.05,
        tempmin: 25.05,
        weather: "haze"
    });

    //search box will update info
    //Infobox take newinfo and render it on screen
    let updateInfo = ((newInfo)=>{
        setWeatherInfo(newInfo);
    })
    return(
        <div className="WeatherApp">
            <SearchBox updateInfo = {updateInfo}></SearchBox> 
            <InfoBox data = {weatherInfo}></InfoBox>
        </div>
    );
}