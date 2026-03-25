import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

function PulseBox({ style }) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.6, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [opacity]);

  return <Animated.View style={[styles.placeholder, style, { opacity }]} />;
}

export default function WeatherSkeleton() {
  return (
    <View style={styles.container}>
      {/* Date */}
      <PulseBox style={styles.datePlaceholder} />
      {/* Icon */}
      <PulseBox style={styles.iconPlaceholder} />
      {/* Temp */}
      <PulseBox style={styles.tempPlaceholder} />
      {/* Description */}
      <PulseBox style={styles.descPlaceholder} />
      <PulseBox style={styles.feelsPlaceholder} />

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        {[1, 2, 3, 4].map((i) => (
          <PulseBox key={i} style={styles.statCard} />
        ))}
      </View>

      {/* Hourly */}
      <View style={styles.sectionCard}>
        <PulseBox style={styles.sectionTitle} />
        <View style={styles.hourlyRow}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <PulseBox key={i} style={styles.hourlyItem} />
          ))}
        </View>
      </View>

      {/* Daily */}
      <View style={styles.sectionCard}>
        <PulseBox style={styles.sectionTitle} />
        <View style={styles.dailyCol}>
          {[1, 2, 3, 4, 5].map((i) => (
            <PulseBox key={i} style={styles.dailyItem} />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 16,
  },
  placeholder: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
  },
  datePlaceholder: {
    width: 120,
    height: 14,
    borderRadius: 7,
  },
  iconPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  tempPlaceholder: {
    width: 150,
    height: 80,
    borderRadius: 16,
  },
  descPlaceholder: {
    width: 90,
    height: 18,
    borderRadius: 9,
  },
  feelsPlaceholder: {
    width: 100,
    height: 14,
    borderRadius: 7,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    width: '100%',
    marginTop: 8,
  },
  statCard: {
    width: '47%',
    height: 85,
    borderRadius: 16,
  },
  sectionCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 24,
    padding: 16,
    width: '100%',
  },
  sectionTitle: {
    width: 100,
    height: 14,
    borderRadius: 7,
    marginBottom: 12,
  },
  hourlyRow: {
    flexDirection: 'row',
    gap: 8,
  },
  hourlyItem: {
    width: 56,
    height: 100,
    borderRadius: 16,
  },
  dailyCol: {
    gap: 8,
  },
  dailyItem: {
    height: 56,
    borderRadius: 16,
    width: '100%',
  },
});
