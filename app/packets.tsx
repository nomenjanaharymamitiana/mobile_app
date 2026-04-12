import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { THEME, Packet } from '../types/network';
import { PacketCard } from '../components/PacketCard';
import { PacketSimulator } from '../services/PacketSimulator';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PacketsScreen() {
  const [packets, setPackets] = useState<Packet[]>([]);
  const [isCapturing, setIsCapturing] = useState(true);
  const [search, setSearch] = useState('');
  const simulatorRef = useRef<PacketSimulator | null>(null);
  const router = useRouter();

  useEffect(() => {
    simulatorRef.current = new PacketSimulator((packet) => {
      setPackets(prev => [packet, ...prev].slice(0, 100)); // Keep last 100 packets
    });

    if (isCapturing) {
      simulatorRef.current.start(800);
    }

    return () => {
      simulatorRef.current?.stop();
    };
  }, []);

  const toggleCapture = () => {
    if (isCapturing) {
      simulatorRef.current?.stop();
    } else {
      simulatorRef.current?.start(800);
    }
    setIsCapturing(!isCapturing);
  };

  const clearPackets = () => {
    setPackets([]);
  };

  const filteredPackets = packets.filter(p => 
    p.protocol.toLowerCase().includes(search.toLowerCase()) ||
    p.sourceIp.includes(search) ||
    p.destIp.includes(search) ||
    p.summary.toLowerCase().includes(search.toLowerCase())
  );

  const handlePacketPress = (packet: Packet) => {
    // In a real app, we might pass the packet data via state or a global store
    // For this prototype, we'll just navigate to the detail screen
    router.push(`/packet/${packet.id}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color={THEME.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Filter by protocol, IP, or data..."
            placeholderTextColor={THEME.textSecondary}
            value={search}
            onChangeText={setSearch}
          />
          {search !== '' && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={THEME.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
        
        <View style={styles.controls}>
          <TouchableOpacity 
            style={[styles.controlButton, { backgroundColor: isCapturing ? THEME.danger : THEME.success }]} 
            onPress={toggleCapture}
          >
            <Ionicons name={isCapturing ? "stop" : "play"} size={16} color={THEME.background} />
            <Text style={styles.controlButtonText}>{isCapturing ? "STOP" : "START"}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.controlButton} onPress={clearPackets}>
            <Ionicons name="trash" size={16} color={THEME.background} />
            <Text style={styles.controlButtonText}>CLEAR</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredPackets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PacketCard packet={item} onPress={handlePacketPress} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="barcode-outline" size={48} color={THEME.border} />
            <Text style={styles.emptyText}>
              {isCapturing ? "Waiting for traffic..." : "Capture is stopped."}
            </Text>
          </View>
        }
      />
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          SHOWING {filteredPackets.length} OF {packets.length} PACKETS
        </Text>
        <View style={styles.statusIndicator}>
          <View style={[styles.dot, { backgroundColor: isCapturing ? THEME.success : THEME.danger }]} />
          <Text style={[styles.statusText, { color: isCapturing ? THEME.success : THEME.danger }]}>
            {isCapturing ? "LIVE" : "STOPPED"}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  header: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.cardBackground,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    color: THEME.text,
    fontSize: 14,
    marginLeft: 8,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    flex: 0.48,
  },
  controlButtonText: {
    color: THEME.background,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  listContent: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    color: THEME.textSecondary,
    marginTop: 12,
    fontSize: 14,
    fontFamily: 'monospace',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: THEME.cardBackground,
    borderTopWidth: 1,
    borderTopColor: THEME.border,
  },
  footerText: {
    color: THEME.textSecondary,
    fontSize: 10,
    fontFamily: 'monospace',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
