# Weather API Integration

A Spring Boot application that provides weather information for cities using the OpenWeatherMap API.

## Features

- REST API endpoint to get weather data for any city
- Error handling for invalid cities and API failures
- Configurable API settings
- Input validation

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- OpenWeatherMap API key

## Setup

1. **Get API Key**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key

2. **Configure API Key**
   - Update `src/main/resources/application.properties`
   - Replace the API key with your actual key:
   ```properties
   weather.api.key=your_actual_api_key_here
   ```

3. **Run Application**
   ```bash
   mvn spring-boot:run
   ```

## API Usage

### Get Weather Information

**Endpoint:** `GET /weather/{city}`

**Example:**
```
GET http://localhost:8080/weather/London
```

**Response:**
```
Weather in London: clear sky, Temp: 15.2°C
```

### Example Cities
- `/weather/Mumbai`
- `/weather/NewYork`
- `/weather/Tokyo`
- `/weather/Paris`

## Error Handling

The API handles various error scenarios:
- Invalid city names
- Network connectivity issues
- API authentication failures
- Missing or empty city parameter

## Configuration

Available properties in `application.properties`:

```properties
# Required: Your OpenWeatherMap API key
weather.api.key=your_api_key

# Optional: Custom API URL (defaults to OpenWeatherMap)
weather.api.url=https://api.openweathermap.org/data/2.5/weather
```

## Build

```bash
mvn clean package
```

## Test

```bash
mvn test
```