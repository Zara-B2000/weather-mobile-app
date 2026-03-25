import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  getWeatherIconName,
  getWeatherIconColor,
  formatDay,
  formatDate,
} from '../utils/weatherHelpers';

export default function DailyForecast({ data, timezone }) {
  const maxTemp = Math.max(...data.map((d) => d.tempMax));
  const minTemp = Math.min(...data.map((d) => d.tempMin));
  const tempRange = maxTemp - minTemp || 1;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>5-Day Forecast</Text>
      <View style={styles.list}>
        {data.map((day, index) => {
          const barStart = ((day.tempMin - minTemp) / tempRange) * 100;
          const barWidth = Math.max(((day.tempMax - day.tempMin) / tempRange) * 100, 10);

          return (
            <View
              key={day.dt}
              style={[styles.row, index === 0 && styles.rowActive]}
            >
              <View style={styles.dayInfo}>
                <Text style={styles.dayName}>{formatDay(day.dt, index, timezone)}</Text>
                <Text style={styles.dayDate}>{formatDate(day.dt, timezone)}</Text>
              </View>

              <View style={styles.iconBox}>
                <Ionicons
                  name={getWeatherIconName(day.condition, day.icon)}
                  size={24}
                  color={getWeatherIconColor(day.condition, day.icon)}
                />
              </View>

              <View style={styles.popBox}>
                {day.pop > 0 ? (
                  <View style={styles.popRow}>
                    <Ionicons name="water" size={10} color="#93c5fd" />
                    <Text style={styles.popText}>{day.pop}%</Text>
                  </View>
                ) : null}
              </View>

              <View style={styles.tempBarSection}>
                <Text style={styles.tempMin}>{day.tempMin}°</Text>
                <View style={styles.barTrack}>
                  <LinearGradient
                    colors={['#60a5fa', '#facc15', '#f97316']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[
                      styles.barFill,
                      {
                        marginLeft: `${barStart}%`,
                        width: `${barWidth}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.tempMax}>{day.tempMax}°</Text>
              </View>
            </View>
          );
        })}
      </View>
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
  list: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  rowActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  dayInfo: {
    width: 56,
  },
  dayName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  dayDate: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
  },
  iconBox: {
    width: 32,
    alignItems: 'center',
  },
  popBox: {
    width: 40,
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
  tempBarSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tempMin: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    width: 28,
    textAlign: 'right',
  },
  barTrack: {
    flex: 1,
    height: 5,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  tempMax: {
    color: '#fff',
    fontSize: 13,
    width: 28,
  },
});
