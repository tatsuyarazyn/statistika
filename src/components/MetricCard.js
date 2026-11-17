import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MetricCard({ label, value, isOutlier }) {
  const isOutlierAlert = isOutlier && value !== 'Tidak ada';

  return (
    <View style={[styles.card, isOutlierAlert && styles.cardOutlier]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, isOutlierAlert && styles.valueOutlier]} numberOfLines={2}>
        {value}
      </Text>
      {isOutlierAlert && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>⚠️ Outlier Terdeteksi</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    minHeight: 80,
    justifyContent: 'center',
  },
  cardOutlier: {
    borderColor: '#fca5a5',
    backgroundColor: '#fef2f2',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  valueOutlier: {
    color: '#dc2626',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#fee2e2',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#b91c1c',
  },
});
