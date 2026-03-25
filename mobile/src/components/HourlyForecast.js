import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  getWeatherIconName,
  getWeatherIconColor,
  formatHour,
} from '../utils/weatherHelpers';

export default function HourlyForecast({ data, timezone }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hourly Forecast</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {data.map((hour, index) => (
          <View
            key={hour.dt}
            style={[styles.hourCard, index === 0 && styles.hourCardActive]}
          >
            <Text style={styles.hourText}>
              {index === 0 ? 'Now' : formatHour(hour.dt, timezone)}
            </Text>
            <Ionicons
              name={getWeatherIconName(hour.condition, hour.icon)}
              size={28}
              color={getWeatherIconColor(hour.condition, hour.icon)}
            />
            <Text style={styles.tempText}>{hour.temp}°</Text>
            {hour.pop > 0 && (
              <View style={styles.popRow}>
                <Ionicons name="water" size={10} color="#93c5fd" />
                <Text style={styles.popText}>{hour.pop}%</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 24,
    padding: 16,
  },
  title: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  scrollContent: {
    gap: 8,
  },
  hourCard: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  hourCardActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  hourText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
  tempText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  popRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  popText: {
    color: '#93c5fd',
    fontSize: 11,
  },
});
