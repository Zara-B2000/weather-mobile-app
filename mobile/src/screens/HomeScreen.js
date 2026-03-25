import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

import { fetchWeatherData } from '../services/weatherApi';
import { getWeatherGradient } from '../utils/weatherHelpers';

import CurrentWeather from '../components/CurrentWeather';
import HourlyForecast from '../components/HourlyForecast';
import DailyForecast from '../components/DailyForecast';
import LocationSearch from '../components/LocationSearch';
import WeatherSkeleton from '../components/WeatherSkeleton';

export default function HomeScreen() {
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchWeather = useCallback(async (params) => {
    try {
      setError(null);
      const data = await fetchWeatherData(params);
      setWeatherData(data);
    } catch (err) {
      console.error('[HomeScreen] fetchWeather Error:', err);
      setError(err.message);
    }
  }, []);


  

  const fetchWeatherByCoords = useCallback(
    async (lat, lon) => {
      setIsLoading(true);
      await fetchWeather({ lat, lon });
      setIsLoading(false);
    },
    [fetchWeather]
  );

  const fetchWeatherByCity = useCallback(
    async (city) => {
      setIsLoading(true);
      await fetchWeather({ city });
      setIsLoading(false);
    },
    [fetchWeather]
  );

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          const servicesEnabled = await Location.hasServicesEnabledAsync();
          if (!servicesEnabled) {
            console.log('[HomeScreen] Location services disabled, prompting user.');
            Alert.alert(
              'Location Disabled',
              'Please enable location services to view your local weather.',
              [
                {
                  text: 'Cancel',
                  style: 'cancel',
                  onPress: () => fetchWeatherByCity('New York'),
                },
                {
                  text: 'Enable',
                  onPress: async () => {
                    try {
                      if (Platform.OS === 'android') {
                        await Location.enableNetworkProviderAsync();
                      }
                      const location = await Location.getCurrentPositionAsync({
                        accuracy: Location.Accuracy.Balanced,
                      });
                      await fetchWeatherByCoords(location.coords.latitude, location.coords.longitude);
                    } catch (e) {
                      console.warn('Could not fetch position after prompt:', e.message);
                      await fetchWeatherByCity('New York');
                    }
                  },
                },
              ]
            );
            return;
          }

          let location;
          try {
            location = await Location.getCurrentPositionAsync({
              accuracy: Location.Accuracy.Balanced,
            });
          } catch (locationErr) {
            console.warn('[HomeScreen] Could not get current position, trying last known position:', locationErr.message);
            location = await Location.getLastKnownPositionAsync();
            if (!location) {
              throw new Error('Current and last known position unavailable');
            }
          }
          await fetchWeatherByCoords(location.coords.latitude, location.coords.longitude);
        } else {
          console.log('[HomeScreen] Location permission denied, defaulting to New York');
          await fetchWeatherByCity('New York');
        }
      } catch (err) {
        console.warn('[HomeScreen] Location/Permission Error:', err.message || err);
        await fetchWeatherByCity('New York');
      }
    })();
  }, [fetchWeatherByCoords, fetchWeatherByCity]);

  const handleLocationSelect = (location) => {
    fetchWeatherByCoords(location.lat, location.lon);
  };

  const handleRefresh = async () => {
    if (!weatherData || isRefreshing) return;
    setIsRefreshing(true);
    await fetchWeather({
      lat: weatherData.location.lat,
      lon: weatherData.location.lon,
    });
    setIsRefreshing(false);
  };

  const gradient = weatherData
    ? getWeatherGradient(weatherData.current.condition, weatherData.current.icon)
    : ['#38bdf8', '#3b82f6', '#4f46e5'];

  return (
    <LinearGradient colors={gradient} style={styles.gradient}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor="#fff"
              colors={['#fff']}
              progressBackgroundColor="rgba(255,255,255,0.2)"
            />
          }
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Weather</Text>
            <TouchableOpacity
              onPress={handleRefresh}
              disabled={isRefreshing || isLoading}
              style={styles.refreshBtn}
              activeOpacity={0.7}
            >
              <Ionicons
                name="refresh"
                size={20}
                color="#fff"
              />
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View style={styles.searchSection}>
            <LocationSearch
              onLocationSelect={handleLocationSelect}
              currentLocation={weatherData?.location}
            />
          </View>

          {/* Error */}
          {error && (
            <View style={styles.errorCard}>
              <Ionicons name="alert-circle" size={22} color="#fca5a5" />
              <View style={{ flex: 1 }}>
                <Text style={styles.errorTitle}>Unable to load weather</Text>
                <Text style={styles.errorMessage}>{error}</Text>
              </View>
            </View>
          )}

          {/* Content */}
          {isLoading ? (
            <WeatherSkeleton />
          ) : (
            weatherData && (
              <View style={styles.content}>
                <CurrentWeather data={weatherData.current} />
                <HourlyForecast data={weatherData.hourly} timezone={weatherData.current.timezone} />
                <DailyForecast data={weatherData.daily} timezone={weatherData.current.timezone} />
              </View>
            )
          )}

          {/* Footer */}
          <Text style={styles.footer}>Powered by Custom Backend</Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
  },
  refreshBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchSection: {
    marginBottom: 20,
    zIndex: 50,
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(239,68,68,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(248,113,113,0.3)',
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  errorTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  errorMessage: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    marginTop: 2,
  },
  content: {
    gap: 20,
  },
  footer: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.3)',
    fontSize: 11,
    marginTop: 32,
  },
});
