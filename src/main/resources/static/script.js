document.addEventListener('DOMContentLoaded', function() {
    const cityInput = document.getElementById('cityInput');
    const searchBtn = document.getElementById('searchBtn');
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');
    const error = document.getElementById('error');

    searchBtn.addEventListener('click', getWeather);
    cityInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            getWeather();
        }
    });

    async function getWeather() {
        const city = cityInput.value.trim();
        
        if (!city) {
            showError('Please enter a city name');
            return;
        }

        showLoading();
        hideResult();
        hideError();

        try {
            console.log('Fetching weather for:', city);
            const response = await fetch(`http://localhost:8080/weather/${encodeURIComponent(city)}`);
            console.log('Response status:', response.status);
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('Error response:', errorText);
                throw new Error(`Server error: ${response.status} - ${errorText}`);
            }
            
            const weatherData = await response.text();
            console.log('Weather data:', weatherData);
            showResult(weatherData);
            
        } catch (err) {
            console.error('Error fetching weather:', err);
            showError(`Error: ${err.message}`);
        } finally {
            hideLoading();
        }
    }

    function showLoading() {
        loading.classList.remove('hidden');
        searchBtn.disabled = true;
    }

    function hideLoading() {
        loading.classList.add('hidden');
        searchBtn.disabled = false;
    }

    function showResult(data) {
        result.textContent = data;
        result.classList.remove('hidden');
    }

    function hideResult() {
        result.classList.add('hidden');
    }

    function showError(message) {
        error.textContent = message;
        error.classList.remove('hidden');
        result.classList.add('hidden');
    }

    function hideError() {
        error.classList.add('hidden');
    }
});