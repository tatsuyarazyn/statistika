export function hitungKuartil(sortedArr, q) {
  if (sortedArr.length === 0) return 0;
  if (sortedArr.length === 1) return sortedArr[0];
  const pos = (sortedArr.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  if (sortedArr[base + 1] !== undefined) {
    return sortedArr[base] + rest * (sortedArr[base + 1] - sortedArr[base]);
  } else {
    return sortedArr[base];
  }
}

export function hitungStatistik(data) {
  if (!data || data.length < 2) {
    throw new Error('Masukkan minimal 2 angka yang valid!');
  }

  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((acc, val) => acc + val, 0);
  const mean = sum / n;

  // Median
  const mid = Math.floor(n / 2);
  const median = n % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

  // Modus
  const freqMap = {};
  let maxFreq = 0;
  sorted.forEach(val => {
    freqMap[val] = (freqMap[val] || 0) + 1;
    if (freqMap[val] > maxFreq) maxFreq = freqMap[val];
  });
  const modusArray = Object.keys(freqMap)
    .filter(k => freqMap[k] === maxFreq)
    .map(Number);
  const modusText = maxFreq === 1 ? 'Tidak ada modus' : modusArray.join(', ');

  // Min, Max, Range
  const min = sorted[0];
  const max = sorted[n - 1];
  const range = max - min;

  // Varians & Standar Deviasi (Sampel: n - 1)
  const variance = sorted.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (n - 1);
  const stdDev = Math.sqrt(variance);

  // Q1, Q3, IQR, Outlier
  const q1 = hitungKuartil(sorted, 0.25);
  const q3 = hitungKuartil(sorted, 0.75);
  const iqr = q3 - q1;
  const lowerBound = q1 - 1.5 * iqr;
  const upperBound = q3 + 1.5 * iqr;
  const outliers = sorted.filter(val => val < lowerBound || val > upperBound);
  const outlierText = outliers.length > 0 ? outliers.join(', ') : 'Tidak ada';

  // 14 Metrics
  const metrics = [
    { id: 1, label: '1. Jumlah Data (n)', value: `${n}`, icon: 'list' },
    { id: 2, label: '2. Total Nilai (Σx)', value: sum.toFixed(2), icon: 'plus' },
    { id: 3, label: '3. Mean (Rata-rata)', value: mean.toFixed(2), icon: 'divide' },
    { id: 4, label: '4. Median (Nilai Tengah)', value: median.toFixed(2), icon: 'align-center' },
    { id: 5, label: '5. Modus', value: modusText, icon: 'repeat' },
    { id: 6, label: '6. Nilai Minimum', value: `${min}`, icon: 'arrow-down' },
    { id: 7, label: '7. Nilai Maksimum', value: `${max}`, icon: 'arrow-up' },
    { id: 8, label: '8. Range (Jangkauan)', value: range.toFixed(2), icon: 'maximize-2' },
    { id: 9, label: '9. Varians (Sampel)', value: variance.toFixed(2), icon: 'percent' },
    { id: 10, label: '10. Standar Deviasi (s)', value: stdDev.toFixed(2), icon: 'activity' },
    { id: 11, label: '11. Kuartil 1 (Q1)', value: q1.toFixed(2), icon: 'corner-down-right' },
    { id: 12, label: '12. Kuartil 3 (Q3)', value: q3.toFixed(2), icon: 'corner-up-right' },
    { id: 13, label: '13. Interquartile Range (IQR)', value: iqr.toFixed(2), icon: 'code' },
    { id: 14, label: '14. Deteksi Outlier', value: outlierText, isOutlier: outliers.length > 0, icon: 'alert-triangle' },
  ];

  // Hitung Bins untuk Histogram
  const binCount = Math.max(3, Math.min(8, Math.ceil(Math.sqrt(n))));
  const binStep = range === 0 ? 1 : (range / binCount);
  const bins = [];

  for (let i = 0; i < binCount; i++) {
    const start = min + i * binStep;
    const end = (i === binCount - 1) ? max : min + (i + 1) * binStep;
    const count = sorted.filter(v => (i === binCount - 1 ? (v >= start && v <= end) : (v >= start && v < end))).length;
    bins.push({
      start,
      end,
      label: `${start.toFixed(1)} - ${end.toFixed(1)}`,
      count,
    });
  }

  return {
    sorted,
    n,
    sum,
    mean,
    median,
    modus: modusText,
    min,
    max,
    range,
    variance,
    stdDev,
    q1,
    q3,
    iqr,
    lowerBound,
    upperBound,
    outliers,
    metrics,
    bins,
  };
}

export function parseCsvText(text) {
  if (!text) return [];
  // Parse comma, semicolon, space, newline
  const numbers = [];
  const tokens = text.split(/[\r\n,;\s\t]+/);
  for (const token of tokens) {
    const trimmed = token.trim();
    if (trimmed !== '') {
      const num = Number(trimmed);
      if (!isNaN(num)) {
        numbers.push(num);
      }
    }
  }
  return numbers;
}
