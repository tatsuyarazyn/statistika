import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { hitungProbabilitasDasar, hitungBayes } from '../utils/probability';

export default function ProbabilityScreen() {
  // Bagian A State
  const [probA, setProbA] = useState('');
  const [probB, setProbB] = useState('');
  const [kondisi, setKondisi] = useState('saling_lepas'); // 'saling_lepas' | 'independen'
  const [hasilDasar, setHasilDasar] = useState(null);

  // Bagian B State (Bayes)
  const [priorP, setPriorP] = useState('');
  const [sensP, setSensP] = useState('');
  const [fpP, setFpP] = useState('');
  const [hasilBayes, setHasilBayes] = useState(null);

  // A Handlers
  const handleMuatContohDasar = () => {
    setProbA('0.3');
    setProbB('0.4');
    setKondisi('saling_lepas');
    try {
      const res = hitungProbabilitasDasar(0.3, 0.4, 'saling_lepas');
      setHasilDasar(res);
    } catch (err) {
      // ignore
    }
  };

  const handleHitungDasar = () => {
    const a = parseFloat(probA);
    const b = parseFloat(probB);

    if (isNaN(a) || isNaN(b) || a < 0 || a > 1 || b < 0 || b > 1) {
      Alert.alert('Peringatan', 'Masukkan nilai probabilitas antara 0.0 dan 1.0 yang valid!');
      return;
    }

    try {
      const res = hitungProbabilitasDasar(a, b, kondisi);
      setHasilDasar(res);
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  // B Handlers (Bayes)
  const handleMuatContohBayes = () => {
    setPriorP('8');
    setSensP('92');
    setFpP('3');
    try {
      const res = hitungBayes(8, 92, 3);
      setHasilBayes(res);
    } catch (err) {
      // ignore
    }
  };

  const handleHitungBayes = () => {
    const prior = parseFloat(priorP);
    const sens = parseFloat(sensP);
    const fp = parseFloat(fpP);

    if (
      isNaN(prior) || isNaN(sens) || isNaN(fp) ||
      prior < 0 || prior > 100 ||
      sens < 0 || sens > 100 ||
      fp < 0 || fp > 100
    ) {
      Alert.alert('Peringatan', 'Pastikan semua nilai persentase berada di antara 0% hingga 100%!');
      return;
    }

    try {
      const res = hitungBayes(prior, sens, fp);
      setHasilBayes(res);
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      {/* ================= BAGIAN A ================= */}
      <View style={styles.card}>
        <View style={styles.cardHeaderFlex}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>A. Probabilitas Dasar</Text>
            <Text style={styles.cardSubtitle}>
              Perhitungan komplemen, irisan, dan gabungan kejadian
            </Text>
          </View>
          <TouchableOpacity style={styles.smallExampleBtn} onPress={handleMuatContohDasar}>
            <Text style={styles.smallExampleBtnText}>Contoh Soal</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputRow}>
          <View style={styles.inputCol}>
            <Text style={styles.inputLabel}>Probabilitas A — P(A):</Text>
            <TextInput
              style={styles.input}
              placeholder="0.0 - 1.0 (cth: 0.3)"
              placeholderTextColor="#94a3b8"
              value={probA}
              onChangeText={setProbA}
              keyboardType="decimal-pad"
            />
          </View>

          <View style={styles.inputCol}>
            <Text style={styles.inputLabel}>Probabilitas B — P(B):</Text>
            <TextInput
              style={styles.input}
              placeholder="0.0 - 1.0 (cth: 0.4)"
              placeholderTextColor="#94a3b8"
              value={probB}
              onChangeText={setProbB}
              keyboardType="decimal-pad"
            />
          </View>
        </View>

        <Text style={styles.inputLabel}>Hubungan Antar Kejadian:</Text>
        <View style={styles.kondisiSelector}>
          <TouchableOpacity
            style={[styles.kondisiBtn, kondisi === 'saling_lepas' && styles.kondisiBtnActive]}
            onPress={() => setKondisi('saling_lepas')}
          >
            <Text style={[styles.kondisiBtnText, kondisi === 'saling_lepas' && styles.kondisiBtnTextActive]}>
              Saling Lepas (Mutually Exclusive)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.kondisiBtn, kondisi === 'independen' && styles.kondisiBtnActive]}
            onPress={() => setKondisi('independen')}
          >
            <Text style={[styles.kondisiBtnText, kondisi === 'independen' && styles.kondisiBtnTextActive]}>
              Independen (Saling Bebas)
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={handleHitungDasar}>
          <Text style={styles.primaryBtnText}>Hitung Probabilitas Dasar</Text>
        </TouchableOpacity>

        {hasilDasar && (
          <View style={styles.resultBox}>
            <Text style={styles.resultTitle}>Hasil Perhitungan Probabilitas Dasar</Text>

            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>P(A)</Text>
              <Text style={styles.resultValue}>{hasilDasar.pA.toFixed(4)}</Text>
            </View>

            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Komplemen A — P(A')</Text>
              <Text style={styles.resultValue}>{hasilDasar.pNotA.toFixed(4)}</Text>
            </View>

            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Irisan — P(A ∩ B)</Text>
              <Text style={[styles.resultValue, styles.highlightValue]}>
                {hasilDasar.pIrisan.toFixed(4)}
              </Text>
            </View>

            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Gabungan — P(A ∪ B)</Text>
              <Text style={[styles.resultValue, styles.highlightValue]}>
                {hasilDasar.pGabungan.toFixed(4)}
              </Text>
            </View>

            <View style={styles.formulaNote}>
              <Text style={styles.formulaTitle}>Rumus yang Digunakan:</Text>
              <Text style={styles.formulaText}>• {hasilDasar.rumusIrisan}</Text>
              <Text style={styles.formulaText}>• {hasilDasar.rumusGabungan}</Text>
              <Text style={styles.noteText}>💡 {hasilDasar.keterangan}</Text>
            </View>
          </View>
        )}
      </View>

      {/* ================= BAGIAN B ================= */}
      <View style={styles.card}>
        <View style={styles.cardHeaderFlex}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>B. Probabilitas Bersyarat & Teorema Bayes</Text>
            <Text style={styles.cardSubtitle}>
              Peluang kejadian posterior dari prevalensi dan akurasi uji
            </Text>
          </View>
          <TouchableOpacity style={styles.smallExampleBtn} onPress={handleMuatContohBayes}>
            <Text style={styles.smallExampleBtnText}>Kasus Phishing</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.inputLabel}>Prior / Prevalensi — P(A) dalam %:</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: 8"
            placeholderTextColor="#94a3b8"
            value={priorP}
            onChangeText={setPriorP}
            keyboardType="decimal-pad"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.inputLabel}>Sensitivitas / True Positive — P(B|A) dalam %:</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: 92"
            placeholderTextColor="#94a3b8"
            value={sensP}
            onChangeText={setSensP}
            keyboardType="decimal-pad"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.inputLabel}>False Positive — P(B|A') dalam %:</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: 3"
            placeholderTextColor="#94a3b8"
            value={fpP}
            onChangeText={setFpP}
            keyboardType="decimal-pad"
          />
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={handleHitungBayes}>
          <Text style={styles.primaryBtnText}>Hitung Teorema Bayes</Text>
        </TouchableOpacity>

        {hasilBayes && (
          <View style={styles.resultBox}>
            <Text style={styles.resultTitle}>Hasil Perhitungan Teorema Bayes</Text>

            <View style={styles.bayesCard}>
              <Text style={styles.bayesLabel}>1. Probabilitas Total Positif / Ditandai — P(B):</Text>
              <Text style={styles.bayesValue}>
                {hasilBayes.pBPercent.toFixed(2)}%{' '}
                <Text style={styles.bayesSubValue}>({hasilBayes.pB.toFixed(4)})</Text>
              </Text>
            </View>

            <View style={[styles.bayesCard, styles.bayesCardHighlight]}>
              <Text style={styles.bayesLabelHighlight}>
                2. Probabilitas Bersyarat (Bayes) — P(A|B):
              </Text>
              <Text style={styles.bayesValueHighlight}>
                {hasilBayes.pAGivenBPercent.toFixed(2)}%{' '}
                <Text style={styles.bayesSubValueHighlight}>({hasilBayes.pAGivenB.toFixed(4)})</Text>
              </Text>
            </View>

            <View style={styles.interpretasiBox}>
              <Text style={styles.interpretasiTitle}>Interpretasi Hasil:</Text>
              <Text style={styles.interpretasiText}>{hasilBayes.interpretasi}</Text>
            </View>
          </View>
        )}
      </View>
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
    marginBottom: 20,
  },
  cardHeaderFlex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 8,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  smallExampleBtn: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  smallExampleBtnText: {
    fontSize: 11,
    color: '#1d4ed8',
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  inputCol: {
    flex: 1,
  },
  formGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1.5,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1e293b',
  },
  kondisiSelector: {
    flexDirection: 'column',
    gap: 8,
    marginBottom: 16,
  },
  kondisiBtn: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#f8fafc',
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
  },
  kondisiBtnActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#2563eb',
  },
  kondisiBtnText: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '500',
  },
  kondisiBtnTextActive: {
    color: '#1d4ed8',
    fontWeight: '700',
  },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 13,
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
    fontSize: 14,
    fontWeight: '700',
  },
  resultBox: {
    marginTop: 18,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  resultTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  resultLabel: {
    fontSize: 13,
    color: '#475569',
  },
  resultValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e293b',
  },
  highlightValue: {
    color: '#1d4ed8',
  },
  formulaNote: {
    marginTop: 12,
    backgroundColor: '#eff6ff',
    padding: 10,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#3b82f6',
  },
  formulaTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e40af',
    marginBottom: 4,
  },
  formulaText: {
    fontSize: 12,
    color: '#1e3a8a',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    marginBottom: 2,
  },
  noteText: {
    fontSize: 11,
    color: '#475569',
    marginTop: 6,
    lineHeight: 16,
  },
  bayesCard: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 10,
  },
  bayesCardHighlight: {
    backgroundColor: '#eff6ff',
    borderColor: '#93c5fd',
  },
  bayesLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  bayesLabelHighlight: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1d4ed8',
    marginBottom: 4,
  },
  bayesValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  bayesSubValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  bayesValueHighlight: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1e40af',
  },
  bayesSubValueHighlight: {
    fontSize: 15,
    fontWeight: '500',
    color: '#3b82f6',
  },
  interpretasiBox: {
    marginTop: 6,
    backgroundColor: '#f0fdf4',
    borderLeftWidth: 4,
    borderLeftColor: '#16a34a',
    padding: 10,
    borderRadius: 6,
  },
  interpretasiTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#15803d',
    marginBottom: 2,
  },
  interpretasiText: {
    fontSize: 12,
    color: '#166534',
    lineHeight: 17,
  },
});
