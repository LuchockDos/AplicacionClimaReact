import { useState } from "react"

export const WeatherApp = () => {

    const urlBase = 'https://api.openweathermap.org/data/2.5/weather?q='
    const apiKey = 'e8fcf42f99dc3e37a69e895ad05afec4'
    const difKelvin = 273.15
    const [ciudad, setCiudad] = useState('')
    const [dataClima, setDataClima] = useState(null)

    const handleCambioCiudad = (e) =>{
       setCiudad(e.target.value.trim())
    }

    const handleSubmit = (e)=>{
        e.preventDefault()
        if(ciudad.lenght > 0 ) fetchClima()
    }

    const fetchClima = async() =>{
        try {
            const response = await fetch(`${urlBase}?q=${ciudad}&appid=${apiKey}`)
            const data = await response.json()
            setDataClima(data)
        } catch (error) {
            console.log('Ocurrio el siguiente problema', error)
        }
    }

  return (
    <div className="container">
        <h1>Aplicación del clima</h1>

        <form action="" onSubmit={handleSubmit}>
            <input type="text" value={ciudad} onChange={handleCambioCiudad} />
            <button type="submit">Buscar</button>
        </form>
        {
        dataClima && (
            <div>
                <h2>{dataClima.name}</h2>            
                <p>Temperatura: {parseInt(dataClima.main?.temp - difKelvin)}°C</p>
                <p>Condicion Meteorologica: {dataClima.weather[0].description}</p>
                <img src={`https://openweathermap.org/img/wn/${dataClima.weather[0].icon}`}/>
            </div>
        )
        }
    </div>
  )
}
