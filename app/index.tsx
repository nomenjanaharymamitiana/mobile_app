import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { THEME, NetworkStats, ConnectionInfo } from '../types/network';
import { NetworkGraph } from '../components/NetworkGraph';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

export default function DashboardScreen() {
  const [stats, setStats] = useState<NetworkStats>({
    totalPackets: 12543,
    totalData: 45000000,
    packetsPerSec: 42,
    dataPerSec: 125000,
    protocols: {
      TCP: 8241,
      UDP: 3120,
      HTTP: 420,
      HTTPS: 120,
      ICMP: 42,
      DNS: 150,
      ARP: 450,
    }
  });

  const [connection, setConnection] = useState<ConnectionInfo>({
    type: 'wifi',
    isConnected: true,
    isInternetReachable: true,
    ipAddress: '192.168.1.15',
    interface: 'wlan0',
  });

  // Simulated live updates for stats
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalPackets: prev.totalPackets + Math.floor(Math.random() * 5),
        totalData: prev.totalData + Math.floor(Math.random() * 5000),
        packetsPerSec: 30 + Math.floor(Math.random() * 20),
        dataPerSec: 80000 + Math.floor(Math.random() * 100000),
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <ScrollView style={styles.container}>
      <NetworkGraph />
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>REAL-TIME ACTIVITY</Text>
        <View style={styles.statsGrid}>
          <StatCard 
            label="PPS" 
            value={stats.packetsPerSec.toString()} 
            icon="pulse" 
            color={THEME.primary} 
          />
          <StatCard 
            label="THROUGHPUT" 
            value={formatSize(stats.dataPerSec) + '/s'} 
            icon="speedometer" 
            color={THEME.secondary} 
          />
          <StatCard 
            label="TOTAL PKTS" 
            value={stats.totalPackets.toLocaleString()} 
            icon="layers" 
            color={THEME.success} 
          />
          <StatCard 
            label="TOTAL DATA" 
            value={formatSize(stats.totalData)} 
            icon="cloud-download" 
            color={THEME.warning} 
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>INTERFACE STATUS</Text>
        <View style={styles.connectionCard}>
          <View style={styles.connectionHeader}>
            <View style={styles.connectionType}>
              <Ionicons name="wifi" size={18} color={THEME.primary} />
              <Text style={styles.connectionTypeText}>{connection.type.toUpperCase()}</Text>
            </View>
            <View style={styles.statusIndicator}>
              <View style={[styles.dot, { backgroundColor: THEME.success }]} />
              <Text style={styles.statusText}>CONNECTED</Text>
            </View>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>IP ADDRESS</Text>
            <Text style={styles.infoValue}>{connection.ipAddress}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>INTERFACE</Text>
            <Text style={styles.infoValue}>{connection.interface}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>REACHABLE</Text>
            <Text style={styles.infoValue}>YES</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PROTOCOL DISTRIBUTION</Text>
        <View style={styles.protocolContainer}>
          {Object.entries(stats.protocols).map(([proto, count]) => (
            <View key={proto} style={styles.protocolRow}>
              <View style={styles.protocolLabelContainer}>
                <View style={[styles.protocolDot, { backgroundColor: THEME.protocols[proto as any] }]} />
                <Text style={styles.protocolName}>{proto}</Text>
              </View>
              <Text style={styles.protocolCount}>{count.toLocaleString()}</Text>
            </View>
          ))}
        </View>
      </View>

      <Link href="/packets" asChild>
        <TouchableOpacity style={styles.captureButton}>
          <Ionicons name="eye" size={20} color={THEME.background} />
          <Text style={styles.captureButtonText}>VIEW LIVE TRAFFIC</Text>
        </TouchableOpacity>
      </Link>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const StatCard = ({ label, value, icon, color }: any) => (
  <View style={styles.statCard}>
    <Ionicons name={icon} size={16} color={color} style={styles.statIcon} />
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: THEME.cardBackground,
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  statIcon: {
    marginBottom: 8,
  },
  statValue: {
    color: THEME.text,
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  statLabel: {
    color: THEME.textSecondary,
    fontSize: 10,
    marginTop: 4,
  },
  connectionCard: {
    backgroundColor: THEME.cardBackground,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  connectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  connectionType: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectionTypeText: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    color: THEME.success,
    fontSize: 10,
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    color: THEME.textSecondary,
    fontSize: 11,
  },
  infoValue: {
    color: THEME.primary,
    fontSize: 11,
    fontFamily: 'monospace',
  },
  protocolContainer: {
    backgroundColor: THEME.cardBackground,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  protocolRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  protocolLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  protocolDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 10,
  },
  protocolName: {
    color: THEME.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
  protocolCount: {
    color: THEME.textSecondary,
    fontSize: 12,
    fontFamily: 'monospace',
  },
  captureButton: {
    backgroundColor: THEME.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 20,
    marginTop: 10,
  },
  captureButtonText: {
    color: THEME.background,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
    marginLeft: 10,
  },
});
