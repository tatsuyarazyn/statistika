import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import DescriptiveStatsScreen from './src/screens/DescriptiveStatsScreen';
import ProbabilityScreen from './src/screens/ProbabilityScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('deskriptif'); // 'deskriptif' | 'probabilitas'

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />

      {/* App Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Aplikasi Statistika & Probabilitas</Text>
        <Text style={styles.headerSubtitle}>
          UTS Statistika — Program Studi Teknik Informatika
        </Text>
      </View>

      {/* Segmented Top Navigation */}
      <View style={styles.navBar}>
        <TouchableOpacity
          style={[styles.navTab, activeTab === 'deskriptif' && styles.navTabActive]}
          onPress={() => setActiveTab('deskriptif')}
          activeOpacity={0.8}
        >
          <Text style={[styles.navTabText, activeTab === 'deskriptif' && styles.navTabTextActive]}>
            1. Statistik Deskriptif
          </Text>
          {activeTab === 'deskriptif' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navTab, activeTab === 'probabilitas' && styles.navTabActive]}
          onPress={() => setActiveTab('probabilitas')}
          activeOpacity={0.8}
        >
          <Text style={[styles.navTabText, activeTab === 'probabilitas' && styles.navTabTextActive]}>
            2. Probabilitas
          </Text>
          {activeTab === 'probabilitas' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Screen Content */}
      <View style={styles.screenContainer}>
        {activeTab === 'deskriptif' ? (
          <DescriptiveStatsScreen />
        ) : (
          <ProbabilityScreen />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1e3a8a',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#bfdbfe',
    marginTop: 4,
    textAlign: 'center',
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: '#172554',
  },
  navTab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    position: 'relative',
  },
  navTabActive: {
    backgroundColor: '#1e3a8a',
  },
  navTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#93c5fd',
  },
  navTabTextActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    right: 20,
    height: 3,
    backgroundColor: '#60a5fa',
    borderRadius: 2,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
});
