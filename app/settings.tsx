import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { THEME } from '../types/network';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [showRealData, setShowRealData] = React.useState(false);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="shield-checkmark" size={64} color={THEME.primary} />
        <Text style={styles.appName}>NET-SENTRY v1.0</Text>
        <Text style={styles.appVersion}>SECURE PACKET ANALYZER PROTOTYPE</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>APPEARANCE</Text>
        <View style={styles.card}>
          <SettingRow 
            label="Cyberpunk Dark Mode" 
            value={isDarkMode} 
            onValueChange={setIsDarkMode} 
            icon="moon"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SNIFFER CONFIGURATION</Text>
        <View style={styles.card}>
          <SettingRow 
            label="Real Network Data (Requires Root)" 
            value={showRealData} 
            onValueChange={setShowRealData} 
            icon="hardware-chip"
            disabled
          />
          <View style={styles.divider} />
          <SettingRow 
            label="Simulated Traffic" 
            value={true} 
            onValueChange={() => {}} 
            icon="flask"
          />
        </View>
        <Text style={styles.hintText}>
          Real-time sniffing of other apps' traffic is restricted by mobile OS security models. 
          This prototype uses high-fidelity simulation for demonstration purposes.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>DATA MANAGEMENT</Text>
        <TouchableOpacity style={styles.dangerButton}>
          <Ionicons name="trash-outline" size={18} color={THEME.danger} />
          <Text style={styles.dangerButtonText}>CLEAR CAPTURE HISTORY</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton}>
          <Ionicons name="download-outline" size={18} color={THEME.primary} />
          <Text style={styles.secondaryButtonText}>EXPORT PCAP LOGS</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>BUILT FOR NETWORK SECURITY ANALYSIS</Text>
        <Text style={styles.footerText}>© 2026 CYBER-OPS SYSTEMS</Text>
      </View>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const SettingRow = ({ label, value, onValueChange, icon, disabled }: any) => (
  <View style={[styles.settingRow, disabled && { opacity: 0.5 }]}>
    <View style={styles.settingLabelContainer}>
      <Ionicons name={icon} size={20} color={THEME.primary} style={styles.settingIcon} />
      <Text style={styles.settingLabel}>{label}</Text>
    </View>
    <Switch 
      value={value} 
      onValueChange={onValueChange} 
      trackColor={{ false: '#333', true: THEME.primary }}
      thumbColor={value ? '#FFF' : '#AAA'}
      disabled={disabled}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: THEME.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  appName: {
    color: THEME.primary,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 16,
  },
  appVersion: {
    color: THEME.textSecondary,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    color: THEME.textSecondary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 12,
  },
  card: {
    backgroundColor: THEME.cardBackground,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.border,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    marginRight: 12,
  },
  settingLabel: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: THEME.border,
    marginHorizontal: 16,
  },
  hintText: {
    color: THEME.textSecondary,
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 12,
    lineHeight: 16,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.danger,
    marginBottom: 12,
  },
  dangerButtonText: {
    color: THEME.danger,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginLeft: 10,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.primary,
  },
  secondaryButtonText: {
    color: THEME.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginLeft: 10,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    color: THEME.border,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 4,
  },
});
