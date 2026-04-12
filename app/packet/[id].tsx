import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { THEME, Packet } from '../../types/network';
import { PacketSimulator } from '../../services/PacketSimulator';
import { Ionicons } from '@expo/vector-icons';

export default function PacketDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // In a real app, we'd fetch the actual packet by ID. 
  // For the prototype, we generate a mock one.
  const packet = useMemo(() => {
    const p = PacketSimulator.generatePacket();
    return { ...p, id: id as string };
  }, [id]);

  const protocolColor = THEME.protocols[packet.protocol] || THEME.text;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={[styles.protocolBadge, { backgroundColor: protocolColor }]}>
            <Text style={styles.protocolBadgeText}>{packet.protocol}</Text>
          </View>
          <Text style={styles.idText}>ID: {packet.id}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>GENERAL INFORMATION</Text>
          <InfoRow label="Timestamp" value={new Date(packet.timestamp).toISOString()} />
          <InfoRow label="Protocol" value={packet.protocol} color={protocolColor} />
          <InfoRow label="Size" value={`${packet.size} Bytes`} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>NETWORK LAYER</Text>
          <InfoRow label="Source IP" value={packet.sourceIp} isMono />
          <InfoRow label="Destination IP" value={packet.destIp} isMono />
          {packet.sourcePort && <InfoRow label="Source Port" value={packet.sourcePort.toString()} isMono />}
          {packet.destPort && <InfoRow label="Destination Port" value={packet.destPort.toString()} isMono />}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>SUMMARY</Text>
          <Text style={styles.summaryText}>{packet.summary}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>RAW DATA (HEX)</Text>
            <TouchableOpacity>
              <Ionicons name="copy-outline" size={16} color={THEME.primary} />
            </TouchableOpacity>
          </View>
          <View style={styles.hexContainer}>
            <Text style={styles.hexText}>{packet.data}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>DECODED PAYLOAD</Text>
          <View style={styles.payloadContainer}>
            <Text style={styles.payloadText}>
              {packet.protocol === 'HTTP' ? 
                "GET /api/v1/status HTTP/1.1\r\nHost: example.com\r\nUser-Agent: Mozilla/5.0...\r\nAccept: */*\r\n\r\n" : 
                "0000  45 00 00 3c 1c 46 40 00 40 06 b1 e6 ac 10 0a 63  E..<..F@.@.....c\n0010  ac 10 0a 01 00 50 00 50 00 00 00 00 00 00 00 00  .....P.P........\n0020  a0 02 72 10 b1 e6 00 00 02 04 05 b4 04 02 08 0a  ..r............."
              }
            </Text>
          </View>
        </View>
      </ScrollView>
      
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>CLOSE INSPECTOR</Text>
      </TouchableOpacity>
    </View>
  );
}

const InfoRow = ({ label, value, color, isMono }: any) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={[
      styles.infoValue, 
      color ? { color } : {},
      isMono ? { fontFamily: 'monospace' } : {}
    ]}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  protocolBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  protocolBadgeText: {
    color: THEME.background,
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 1,
  },
  idText: {
    color: THEME.textSecondary,
    fontSize: 12,
    fontFamily: 'monospace',
  },
  card: {
    backgroundColor: THEME.cardBackground,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    color: THEME.textSecondary,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  infoLabel: {
    color: THEME.textSecondary,
    fontSize: 13,
  },
  infoValue: {
    color: THEME.text,
    fontSize: 13,
    fontWeight: '600',
  },
  summaryText: {
    color: THEME.primary,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'monospace',
  },
  hexContainer: {
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#333',
  },
  hexText: {
    color: THEME.success,
    fontFamily: 'monospace',
    fontSize: 12,
    lineHeight: 18,
  },
  payloadContainer: {
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 4,
  },
  payloadText: {
    color: THEME.textSecondary,
    fontFamily: 'monospace',
    fontSize: 11,
  },
  backButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: THEME.border,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.primary,
  },
  backButtonText: {
    color: THEME.primary,
    fontWeight: '900',
    letterSpacing: 2,
    fontSize: 12,
  },
});
