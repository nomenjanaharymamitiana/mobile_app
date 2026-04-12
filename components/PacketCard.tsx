import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Packet, THEME } from '../types/network';
import { Ionicons } from '@expo/vector-icons';

interface PacketCardProps {
  packet: Packet;
  onPress: (packet: Packet) => void;
}

export const PacketCard: React.FC<PacketCardProps> = ({ packet, onPress }) => {
  const protocolColor = THEME.protocols[packet.protocol] || THEME.text;
  const timeStr = new Date(packet.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.7}
      onPress={() => onPress(packet)}
    >
      <View style={[styles.protocolIndicator, { backgroundColor: protocolColor }]} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.protocolText, { color: protocolColor }]}>{packet.protocol}</Text>
          <Text style={styles.timeText}>{timeStr}</Text>
        </View>
        
        <View style={styles.ipContainer}>
          <Text style={styles.ipText} numberOfLines={1}>{packet.sourceIp}</Text>
          <Ionicons name="arrow-forward" size={12} color={THEME.textSecondary} style={styles.arrow} />
          <Text style={styles.ipText} numberOfLines={1}>{packet.destIp}</Text>
        </View>
        
        <Text style={styles.summaryText} numberOfLines={1}>{packet.summary}</Text>
      </View>
      
      <View style={styles.sizeContainer}>
        <Text style={styles.sizeText}>{packet.size} B</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.cardBackground,
    borderRadius: 8,
    marginVertical: 4,
    marginHorizontal: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: THEME.border,
  },
  protocolIndicator: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  protocolText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  timeText: {
    color: THEME.textSecondary,
    fontSize: 10,
    fontFamily: 'monospace',
  },
  ipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ipText: {
    color: THEME.text,
    fontSize: 13,
    fontFamily: 'monospace',
    flex: 1,
  },
  arrow: {
    marginHorizontal: 6,
  },
  summaryText: {
    color: THEME.textSecondary,
    fontSize: 12,
    fontStyle: 'italic',
  },
  sizeContainer: {
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderLeftWidth: 1,
    borderLeftColor: THEME.border,
  },
  sizeText: {
    color: THEME.primary,
    fontSize: 11,
    fontFamily: 'monospace',
  },
});
