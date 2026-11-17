import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HistogramChart({ bins }) {
  if (!bins || bins.length === 0) return null;

  const maxFreq = Math.max(...bins.map(b => b.count), 1);
  const chartHeight = 150;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Visualisasi Histogram Frekuensi</Text>
      <Text style={styles.subtitle}>Distribusi pengelompokan frekuensi data</Text>

      {/* Chart Canvas */}
      <View style={[styles.chartArea, { height: chartHeight + 40 }]}>
        {/* Horizontal reference guide lines */}
        <View style={[styles.gridLine, { bottom: 40 }]} />
        <View style={[styles.gridLine, { bottom: 40 + chartHeight * 0.5 }]} />
        <View style={[styles.gridLine, { bottom: 40 + chartHeight }]} />

        {/* Bars Container */}
        <View style={styles.barsContainer}>
          {bins.map((bin, index) => {
            const barHeight = (bin.count / maxFreq) * chartHeight;
            const isHighest = bin.count === maxFreq && bin.count > 0;

            return (
              <View key={`bin-${index}`} style={styles.barColumn}>
                {/* Frequency count text */}
                <Text style={[styles.freqText, isHighest && styles.highestFreqText]}>
                  {bin.count > 0 ? bin.count : ''}
                </Text>

                {/* The Bar */}
                <View
                  style={[
                    styles.bar,
                    {
                      height: Math.max(4, barHeight),
                      backgroundColor: isHighest ? '#2563eb' : '#60a5fa',
                    },
                  ]}
                />

                {/* Bin label */}
                <View style={styles.labelWrapper}>
                  <Text style={styles.binLabel} numberOfLines={2}>
                    {bin.label}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* Axis Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Total {bins.reduce((a, b) => a + b.count, 0)} data dalam {bins.length} interval kelas
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 16,
  },
  chartArea: {
    width: '100%',
    position: 'relative',
    justifyContent: 'flex-end',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '100%',
    paddingBottom: 35,
    paddingHorizontal: 4,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 3,
    height: '100%',
    justifyContent: 'flex-end',
  },
  freqText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 4,
  },
  highestFreqText: {
    color: '#1e40af',
  },
  bar: {
    width: '85%',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  labelWrapper: {
    position: 'absolute',
    bottom: -32,
    width: 65,
    alignItems: 'center',
  },
  binLabel: {
    fontSize: 9,
    color: '#64748b',
    textAlign: 'center',
  },
  footer: {
    marginTop: 16,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#f1f5f9',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
});
