import * as weatherModel from '../models/weatherModel.js';

export async function getWeather(req, res) {
  try {
    const weatherData = await weatherModel.getWeather(req.params.city);
    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
