import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { hitungStatistik, parseCsvText } from '../utils/statistics';
import MetricCard from '../components/MetricCard';
import BoxPlotChart from '../components/BoxPlotChart';
import HistogramChart from '../components/HistogramChart';

const CONTOH_DATA = '45, 50, 52, 55, 58, 60, 60, 62, 65, 68, 70, 72, 75, 120';
const CONTOH_CSV_TEXT = '12;16;15;19;14;18;22;20;17;15;21;35';

export default function DescriptiveStatsScreen() {
  const [inputMode, setInputMode] = useState('manual'); // 'manual' | 'csv'
  const [inputText, setInputText] = useState('');
  const [csvFileName, setCsvFileName] = useState('');
  const [csvNumbers, setCsvNumbers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statsResult, setStatsResult] = useState(null);

  const handleMuatContoh = () => {
    setInputMode('manual');
    setInputText(CONTOH_DATA);
  };

  const handlePickCsv = async () => {
    try {
      setLoading(true);
      const res = await DocumentPicker.getDocumentAsync({
        type: ['text/csv', 'text/comma-separated-values', 'text/plain', '*/*'],
        copyToCacheDirectory: true,
      });

      if (!res.canceled && res.assets && res.assets.length > 0) {
        const file = res.assets[0];
        setCsvFileName(file.name);

        let content = '';
        if (Platform.OS === 'web') {
          // Web File API
          if (file.file) {
            content = await file.file.text();
          } else {
            const resp = await fetch(file.uri);
            content = await resp.text();
          }
        } else {
          // Mobile (iOS / Android)
          content = await FileSystem.readAsStringAsync(file.uri);
        }

        const nums = parseCsvText(content);
        if (nums.length < 2) {
          Alert.alert('Peringatan', 'File CSV tidak memiliki cukup data numerik (minimal 2 angka)!');
          return;
        }
        setCsvNumbers(nums);
        Alert.alert('Sukses', `Berhasil membaca ${nums.length} angka dari file ${file.name}`);
      }
    } catch (err) {
      Alert.alert('Error', 'Gagal membaca file CSV: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGunakanContohCsv = () => {
    const nums = parseCsvText(CONTOH_CSV_TEXT);
    setCsvFileName('Book1.csv (Contoh)');
    setCsvNumbers(nums);
    Alert.alert('Info', `Berhasil memuat ${nums.length} data dari Book1.csv`);
  };

  const handleProses = () => {
    let numbers = [];
    if (inputMode === 'manual') {
      numbers = parseCsvText(inputText);
    } else {
      numbers = csvNumbers;
    }

    if (numbers.length < 2) {
      Alert.alert('Peringatan', 'Masukkan atau pilih minimal 2 angka yang valid!');
      return;
    }

    try {
      const result = hitungStatistik(numbers);
      setStatsResult(result);
    } catch (err) {
      Alert.alert('Error Perhitungan', err.message);
    }
  };

  const handleReset = () => {
    setInputText('');
    setCsvFileName('');
    setCsvNumbers([]);
    setStatsResult(null);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      {/* Mode Selection Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Input Data Numerik</Text>
        <Text style={styles.cardSubtitle}>
          Pilih metode input manual atau upload berkas CSV
        </Text>

        <View style={styles.tabSelector}>
          <TouchableOpacity
            style={[styles.tabButton, inputMode === 'manual' && styles.tabButtonActive]}
            onPress={() => setInputMode('manual')}
          >
            <Text style={[styles.tabButtonText, inputMode === 'manual' && styles.tabButtonTextActive]}>
              ✍️ Input Manual
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, inputMode === 'csv' && styles.tabButtonActive]}
            onPress={() => setInputMode('csv')}
          >
            <Text style={[styles.tabButtonText, inputMode === 'csv' && styles.tabButtonTextActive]}>
              📁 Upload CSV
            </Text>
          </TouchableOpacity>
        </View>

        {/* Input Groups */}
        {inputMode === 'manual' ? (
          <View style={styles.inputGroup}>
            <TextInput
              style={styles.textArea}
              placeholder="Masukkan angka dipisahkan koma, spasi, atau titik koma (contoh: 12, 15, 18, 20, 22, 25, 25, 30, 85)"
              placeholderTextColor="#94a3b8"
              multiline
              numberOfLines={4}
              value={inputText}
              onChangeText={setInputText}
              keyboardType="numbers-and-punctuation"
            />
          </View>
        ) : (
          <View style={styles.csvContainer}>
            <TouchableOpacity style={styles.filePickerBtn} onPress={handlePickCsv} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.filePickerBtnText}>📂 Pilih File CSV dari Perangkat</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.sampleCsvBtn} onPress={handleGunakanContohCsv}>
              <Text style={styles.sampleCsvBtnText}>📄 Gunakan Contoh (Book1.csv)</Text>
            </TouchableOpacity>

            {csvFileName ? (
              <View style={styles.selectedFileBox}>
                <Text style={styles.selectedFileText}>
                  File terpilih: <Text style={styles.boldText}>{csvFileName}</Text> ({csvNumbers.length} data)
                </Text>
              </View>
            ) : null}
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.primaryBtn} onPress={handleProses}>
            <Text style={styles.primaryBtnText}>Hitung Statistik</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.secondaryRow}>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleMuatContoh}>
            <Text style={styles.secondaryBtnText}>Muat Contoh Data</Text>
          </TouchableOpacity>
          {statsResult && (
            <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
              <Text style={styles.resetBtnText}>Reset</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Results Section */}
      {statsResult && (
        <View style={styles.resultsContainer}>
          <View style={styles.resultHeaderCard}>
            <Text style={styles.resultsTitle}>Hasil Perhitungan (14 Metrik)</Text>
            <Text style={styles.resultsSubtitle}>
              Hasil analisis statistik deskriptif dari {statsResult.n} data sampel
            </Text>
          </View>

          {/* 14 Metrics Grid */}
          <View style={styles.gridContainer}>
            {statsResult.metrics.map(metric => (
              <View key={`metric-${metric.id}`} style={styles.gridItem}>
                <MetricCard
                  label={metric.label}
                  value={metric.value}
                  isOutlier={metric.isOutlier}
                />
              </View>
            ))}
          </View>

          {/* Charts */}
          <BoxPlotChart data={statsResult} />
          <HistogramChart bins={statsResult.bins} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
    marginBottom: 16,
  },
  tabSelector: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 4,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  tabButtonTextActive: {
    color: '#2563eb',
    fontWeight: '700',
  },
  inputGroup: {
    marginBottom: 16,
  },
  textArea: {
    backgroundColor: '#f8fafc',
    borderWidth: 1.5,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#1e293b',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  csvContainer: {
    marginBottom: 16,
    gap: 10,
  },
  filePickerBtn: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  filePickerBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  sampleCsvBtn: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  sampleCsvBtnText: {
    color: '#1d4ed8',
    fontWeight: '600',
    fontSize: 13,
  },
  selectedFileBox: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 8,
    padding: 10,
  },
  selectedFileText: {
    fontSize: 13,
    color: '#166534',
  },
  boldText: {
    fontWeight: '700',
  },
  btnRow: {
    marginBottom: 10,
  },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#1d4ed8',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  secondaryBtnText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
  },
  resetBtn: {
    paddingHorizontal: 18,
    backgroundColor: '#fef2f2',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  resetBtnText: {
    color: '#dc2626',
    fontSize: 13,
    fontWeight: '600',
  },
  resultsContainer: {
    marginTop: 8,
  },
  resultHeaderCard: {
    marginBottom: 12,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  resultsSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  gridItem: {
    width: '50%',
    padding: 5,
  },
});
