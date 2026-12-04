
# 🌦️ Weather App

A simple and interactive Weather Application built using **HTML, CSS, and JavaScript** that allows users to search for a city and view its current weather information.

The application integrates the **OpenWeatherMap API** to retrieve geographical coordinates and current weather conditions, displaying temperature, weather descriptions, and corresponding weather icons.

---

## 📸 Screenshots

### 🏙️ Homepage
![Weather App Homepage](assets/screenshots/homepage.png)

### 🌤️ Weather Search Result
![Weather Search Result](assets/screenshots/weather-result.png)

### ⚠️ Invalid City Search
![Invalid City Search](assets/screenshots/error-message.png)

---

## ✨ Features

- **City Search** – Search for weather information using a city name.
- **Geolocation Lookup** – Converts the entered city name into geographical coordinates using the OpenWeatherMap Geocoding API.
- **Live Weather Data** – Retrieves current weather information using the OpenWeatherMap Current Weather API.
- **Temperature Conversion** – Converts temperature from Kelvin to Celsius.
- **Weather Description** – Displays the current weather condition.
- **Weather Icons** – Displays an icon corresponding to the current weather condition.
- **Input Validation** – Handles empty search fields and invalid city names.
- **Error Handling** – Displays appropriate messages when weather information cannot be retrieved.
- **New York City Background** – Features a New York City background image.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and background design |
| JavaScript | Application logic and API integration |
| Fetch API | Making asynchronous HTTP requests |
| OpenWeatherMap API | Retrieving geographical and weather information |

## 🌐 API Integration

This application uses two OpenWeatherMap API endpoints.

### 1. Geocoding API

Converts the entered city name into geographical coordinates (latitude and longitude).

```text
https://api.openweathermap.org/geo/1.0/direct
```

### 2. Current Weather API

Uses the geographical coordinates to retrieve current weather information.

```text
https://api.openweathermap.org/data/2.5/weather
```

The application retrieves:

- City name
- Temperature
- Weather description
- Weather icon

## 📂 Project Structure

```text
weather-web/
│
├── index.html
├── styles.css
├── script.js
│
├── assets/
│   └── nyc-background.png
│
├── assets/screenshots/
│   ├── homepage.png
│   ├── weather-result.png
│   └── error-message.png
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Visual Studio Code
- A modern web browser
- Git
- Live Server extension for VS Code
- An OpenWeatherMap API key

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Adithya2788/weather-web.git
```

**2. Navigate to the project directory**

```bash
cd weather-web
```

**3. Open the project in Visual Studio Code**

```bash
code .
```

**4. Configure the API key**

- Create an account at [OpenWeatherMap](https://openweathermap.org/api).
- Generate an API key.
- Configure your key in `script.js` for local testing.

**Security Note:** Never commit a real API key to a public repository. Frontend JavaScript keys are visible to visitors. For production, route API requests through a backend server and store the key in an environment variable. Rotate any key that has already been exposed publicly.

**5. Run the application**

- Open `index.html` in VS Code.
- Right-click inside the editor.
- Select **Open with Live Server**.
- The application will open in your browser.

## ⚙️ How It Works

1. The user enters a city name in the search field.
2. JavaScript validates the input.
3. The Geocoding API retrieves the city's latitude and longitude.
4. The Current Weather API uses those coordinates to fetch weather information.
5. JavaScript processes the API response.
6. The temperature is converted from Kelvin to Celsius.
7. The city name, temperature, weather description, and weather icon are displayed on the page.

## 📚 What I Learned

Through this project, I practised:

- Working with external APIs.
- Making asynchronous requests using `async` and `await`.
- Using JavaScript's Fetch API.
- Handling JSON responses.
- DOM manipulation.
- Validating user input.
- Handling API errors and invalid responses.
- Integrating HTML, CSS, and JavaScript into a functional web application.

## 🔮 Future Improvements

- Display additional weather details such as humidity, wind speed, and pressure.
- Add a five-day weather forecast.
- Add weather-based dynamic background images.
- Improve the mobile browsing experience.
- Add recent city searches.
- Move API requests to a backend to protect the API key.

## 👨‍💻 Author

**Adithya A**

B.Tech Information Technology Student  
Government Engineering College Idukki

### Connect With Me

- **GitHub:** [Adithya2788](https://github.com/Adithya2788)
- **LinkedIn:** [Adithya A](https://www.linkedin.com/in/adithya-a-656b54306/)

---

⭐ If you find this project interesting, feel free to explore the repository!

**Built with curiosity and a passion for learning.**
