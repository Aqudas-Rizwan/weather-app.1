require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static("."));
app.get("/api/weather",async(req,res)=>{
    const city = req.query.city;
    const apikey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;
    try{
        const response = await fetch(url);
        const data = await response.json();
        res.status(response.status).json(data);

    }catch(error){
        res.status(500).json({error:"weather api error"});

    }
});
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
});