const key = 'c48fc5be1bc633e4512cd0707f305de0';

const requestCity = async (city) => {
    const baseURL = 'https://api.openweathermap.org/data/2.5/';
    
    // Petición clima actual
    const responseCurrent = await fetch(`${baseURL}weather?q=${city}&appid=${key}`);
    const dataCurrent = await responseCurrent.json();

    // Petición pronóstico (forecast)
    const responseForecast = await fetch(`${baseURL}forecast?q=${city}&appid=${key}`);
    const dataForecast = await responseForecast.json();

    // Devolvemos ambos objetos
    return { 
        current: dataCurrent, 
        forecast: dataForecast 
    };
}