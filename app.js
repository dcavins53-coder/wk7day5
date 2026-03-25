'use strict';

const PROXY_URL = "https://proxy-key-2-tyfw.onrender.com"; 

async function fetchDataWithProxy() {
    const display = document.getElementById('result');
    display.innerHTML = "Loading..."; 

    try {

        const proxyResponse = await fetch(PROXY_URL, { method: 'Get' });

        if (!proxyResponse.ok) throw new Error("Proxy error: " + proxyResponse.status);
        
        const { key } = await proxyResponse.json();

        
        const lat = 51.5074;
        const lon = 0.1278;
        
        const apiResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric`);
        
        if (!apiResponse.ok) throw new Error("Weather API error: " + apiResponse.status);

        const data = await apiResponse.json();


        display.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;

    } catch (error) {
        display.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
        console.error(error);
    }
}