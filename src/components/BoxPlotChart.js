import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BoxPlotChart({ data }) {
  if (!data || !data.sorted || data.sorted.length === 0) return null;

  const { min, max, q1, median, q3, outliers, lowerBound, upperBound } = data;
  const range = max - min === 0 ? 1 : max - min;

  // Non-outlier min and max (adjacent values)
  const nonOutliers = data.sorted.filter(v => v >= lowerBound && v <= upperBound);
  const whiskerMin = nonOutliers.length > 0 ? nonOutliers[0] : min;
  const whiskerMax = nonOutliers.length > 0 ? nonOutliers[nonOutliers.length - 1] : max;

  // Percentage positions along the 0% - 100% axis
  const getPercent = (val) => {
    const pct = ((val - min) / range) * 100;
    return Math.max(0, Math.min(100, pct));
  };

  const leftWhiskerPct = getPercent(whiskerMin);
  const rightWhiskerPct = getPercent(whiskerMax);
  const q1Pct = getPercent(q1);
  const q3Pct = getPercent(q3);
  const medianPct = getPercent(median);
  const boxWidthPct = Math.max(2, q3Pct - q1Pct);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Visualisasi Boxplot (Deteksi Outlier)</Text>
      <Text style={styles.subtitle}>
        Rentang data: {min} s/d {max}
      </Text>

      {/* Boxplot Graphic Area */}
      <View style={styles.plotArea}>
        {/* Horizontal Whisker Line */}
        <View
          style={[
            styles.whiskerLine,
            {
              left: `${leftWhiskerPct}%`,
              width: `${Math.max(1, rightWhiskerPct - leftWhiskerPct)}%`,
            },
          ]}
        />

        {/* Left Whisker End Cap */}
        <View style={[styles.whiskerCap, { left: `${leftWhiskerPct}%` }]} />

        {/* Right Whisker End Cap */}
        <View style={[styles.whiskerCap, { left: `${rightWhiskerPct}%` }]} />

        {/* The IQR Box (Q1 to Q3) */}
        <View
          style={[
            styles.box,
            {
              left: `${q1Pct}%`,
              width: `${boxWidthPct}%`,
            },
          ]}
        >
          {/* Median Bar Inside Box */}
          <View
            style={[
              styles.medianLine,
              {
                left: `${((median - q1) / (q3 - q1 || 1)) * 100}%`,
              },
            ]}
          />
        </View>

        {/* Outliers as red dots */}
        {outliers &&
          outliers.map((outlierVal, idx) => {
            const outPct = getPercent(outlierVal);
            return (
              <View
                key={`outlier-${idx}`}
                style={[
                  styles.outlierDot,
                  { left: `${outPct}%` },
                ]}
              >
                <View style={styles.outlierBadge}>
                  <Text style={styles.outlierText}>{outlierVal}</Text>
                </View>
              </View>
            );
          })}
      </View>

      {/* Axis markers */}
      <View style={styles.axisLabels}>
        <Text style={styles.axisText}>Min: {min}</Text>
        <Text style={styles.axisText}>Q1: {q1.toFixed(1)}</Text>
        <Text style={[styles.axisText, styles.medianText]}>Med: {median.toFixed(1)}</Text>
        <Text style={styles.axisText}>Q3: {q3.toFixed(1)}</Text>
        <Text style={styles.axisText}>Max: {max}</Text>
      </View>

      {/* Info Legend */}
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendBox, { backgroundColor: '#3b82f6' }]} />
          <Text style={styles.legendLabel}>Kotak IQR (Q1-Q3)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendBox, { backgroundColor: '#1e3a8a' }]} />
          <Text style={styles.legendLabel}>Median</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendBox, { backgroundColor: '#ef4444', borderRadius: 4 }]} />
          <Text style={styles.legendLabel}>Outlier ({outliers.length})</Text>
        </View>
      </View>

      {outliers.length > 0 && (
        <View style={styles.alertBox}>
          <Text style={styles.alertText}>
            💡 Terdeteksi {outliers.length} outlier: {outliers.join(', ')} (di luar batas [{lowerBound.toFixed(1)}, {upperBound.toFixed(1)}])
          </Text>
        </View>
      )}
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
    marginBottom: 24,
  },
  plotArea: {
    height: 70,
    position: 'relative',
    justifyContent: 'center',
    marginBottom: 16,
  },
  whiskerLine: {
    position: 'absolute',
    height: 3,
    backgroundColor: '#64748b',
    top: '50%',
    marginTop: -1.5,
  },
  whiskerCap: {
    position: 'absolute',
    width: 3,
    height: 24,
    backgroundColor: '#64748b',
    top: '50%',
    marginTop: -12,
    marginLeft: -1.5,
  },
  box: {
    position: 'absolute',
    height: 44,
    backgroundColor: '#dbeafe',
    borderColor: '#2563eb',
    borderWidth: 2,
    borderRadius: 6,
    top: '50%',
    marginTop: -22,
    overflow: 'visible',
  },
  medianLine: {
    position: 'absolute',
    width: 3,
    height: '100%',
    backgroundColor: '#1e3a8a',
    marginLeft: -1.5,
  },
  outlierDot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#ef4444',
    borderWidth: 2,
    borderColor: '#ffffff',
    top: '50%',
    marginTop: -7,
    marginLeft: -7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlierBadge: {
    position: 'absolute',
    top: -20,
    backgroundColor: '#ef4444',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  outlierText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: 'bold',
  },
  axisLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#f1f5f9',
  },
  axisText: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
  },
  medianText: {
    color: '#1e40af',
    fontWeight: '700',
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 14,
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendBox: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  legendLabel: {
    fontSize: 11,
    color: '#475569',
  },
  alertBox: {
    marginTop: 12,
    backgroundColor: '#fef2f2',
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
    padding: 10,
    borderRadius: 6,
  },
  alertText: {
    fontSize: 12,
    color: '#991b1b',
    lineHeight: 16,
  },
});
