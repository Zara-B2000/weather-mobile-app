import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  getWeatherIconName,
  getWeatherIconColor,
  formatTime,
  getCurrentTime,
} from '../utils/weatherHelpers';

export default function CurrentWeather({ data }) {
  return (
    <View style={styles.container}>
      <Text style={styles.dateTime}>{getCurrentTime(data.timezone)}</Text>

      <View style={styles.iconContainer}>
        <Ionicons
          name={getWeatherIconName(data.condition, data.icon)}
          size={72}
          color={getWeatherIconColor(data.condition, data.icon)}
        />
      </View>

      <View style={styles.tempRow}>
        <Text style={styles.tempValue}>{data.temp}</Text>
        <Text style={styles.tempUnit}>°C</Text>
      </View>

      <Text style={styles.description}>{data.description}</Text>
      <Text style={styles.feelsLike}>Feels like {data.feelsLike}°C</Text>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={styles.statHeader}>
            <Ionicons name="water" size={18} color="#93c5fd" />
            <Text style={styles.statLabel}>Humidity</Text>
          </View>
          <Text style={styles.statValue}>{data.humidity}%</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statHeader}>
            <MaterialCommunityIcons name="weather-windy" size={18} color="#5eead4" />
            <Text style={styles.statLabel}>Wind</Text>
          </View>
          <Text style={styles.statValue}>{data.windSpeed} km/h</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statHeader}>
            <Ionicons name="eye" size={18} color="#c4b5fd" />
            <Text style={styles.statLabel}>Visibility</Text>
          </View>
          <Text style={styles.statValue}>{data.visibility} km</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statHeader}>
            <MaterialCommunityIcons name="gauge" size={18} color="#fdba74" />
            <Text style={styles.statLabel}>Pressure</Text>
          </View>
          <Text style={styles.statValue}>{data.pressure} hPa</Text>
        </View>
      </View>

      {/* Sunrise / Sunset */}
      <View style={styles.sunRow}>
        <View style={styles.sunItem}>
          <Ionicons name="sunny" size={18} color="#fbbf24" />
          <Text style={styles.sunText}>{formatTime(data.sunrise, data.timezone)}</Text>
        </View>
        <View style={styles.sunItem}>
          <Ionicons name="moon" size={18} color="#f97316" />
          <Text style={styles.sunText}>{formatTime(data.sunset, data.timezone)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  dateTime: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    marginBottom: 8,
  },
  iconContainer: {
    marginBottom: 12,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  tempValue: {
    color: '#fff',
    fontSize: 96,
    fontWeight: '200',
    lineHeight: 100,
    letterSpacing: -4,
  },
  tempUnit: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '300',
    marginTop: 10,
  },
  description: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 20,
    textTransform: 'capitalize',
    marginBottom: 2,
  },
  feelsLike: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 28,
    width: '100%',
  },
  statCard: {
    width: '47%',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
  },
  statValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
  },
  sunRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32,
    marginTop: 20,
  },
  sunItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sunText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
  },
});
