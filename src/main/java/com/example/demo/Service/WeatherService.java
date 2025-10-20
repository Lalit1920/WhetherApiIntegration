package com.example.demo.Service;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.RestClientException;

@Service
public class WeatherService {

    @Value("${weather.api.key}")
    private String apiKey;

    @Value("${weather.api.url:https://api.openweathermap.org/data/2.5/weather}")
    private String apiUrl;

    public String getWeather(String city) {
        if (city == null || city.trim().isEmpty()) {
            throw new IllegalArgumentException("City name cannot be null or empty");
        }

        if (apiKey == null || apiKey.trim().isEmpty()) {
            throw new IllegalStateException("Weather API key is not configured");
        }

        try {
            String url = apiUrl + "?q=" + city.trim() + "&appid=" + apiKey + "&units=metric";
            
            RestTemplate restTemplate = new RestTemplate();
            String response = restTemplate.getForObject(url, String.class);
            
            if (response == null) {
                throw new RuntimeException("No response from weather API");
            }

            JSONObject json = new JSONObject(response);
            
            if (json.has("cod") && json.getInt("cod") != 200) {
                String message = json.optString("message", "Unknown error");
                throw new RuntimeException("Weather API error: " + message);
            }
            
            String weather = json.getJSONArray("weather").getJSONObject(0).getString("description");
            double temp = json.getJSONObject("main").getDouble("temp");

            return "Weather in " + city + ": " + weather + ", Temp: " + temp + "°C";
            
        } catch (RestClientException e) {
            throw new RuntimeException("Failed to connect to weather service: " + e.getMessage(), e);
        } catch (Exception e) {
            throw new RuntimeException("Error processing weather data: " + e.getMessage(), e);
        }
    }
}

