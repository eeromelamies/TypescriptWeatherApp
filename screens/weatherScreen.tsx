import {useState} from 'react';
import { Button, StyleSheet, Text, View, TextInput } from 'react-native';

type Weather = {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
};

export default function WeatherScreen() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState<Weather | null>(null);

    const fetchWeather = async () => {
        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY}&units=metric`);
            const data = await response.json();
            if (response.ok) {
                setWeather(data.main);
            } else {
                alert(data.message);
            }
        } catch (error) {
            alert('Error fetching weather data');
        }
    };

    return (
        <View style={styles.container}>
            <TextInput  
                placeholder="Syötä kaupungin nimi"
                value={city}
                onChangeText={setCity}
                style={styles.input}
            />
            <Button title="Hae säätiedot" onPress={fetchWeather} />
            {weather && (
                <View style={styles.weatherInfo}>
                    <Text>Lämpötila: {weather.temp}°C</Text>
                    <Text>Tuntuu kuin: {weather.feels_like}°C</Text>
                    <Text>Alin lämpötila: {weather.temp_min}°C</Text>
                    <Text>Ylin lämpötila: {weather.temp_max}°C</Text>
                    <Text>kosteus: {weather.humidity}%</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,    
        backgroundColor: '#65a1da',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20, 
    },
    input: {
        height: 40,
        borderColor: '#00ffd0',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 10,
        width: '50%'
    },
    weatherInfo: {
        borderColor: '#00ffd0',
        marginTop: 20,
        alignItems: 'center',
        borderWidth: 3,
        borderRadius: 5,
        padding: 20,
        width: '80%',
        backgroundColor: '#459eb5',
    },
});
