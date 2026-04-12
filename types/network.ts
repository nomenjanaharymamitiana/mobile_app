export type Protocol = 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS' | 'DNS' | 'ARP';

export interface Packet {
  id: string;
  timestamp: number;
  sourceIp: string;
  destIp: string;
  sourcePort?: number;
  destPort?: number;
  protocol: Protocol;
  size: number; // in bytes
  data?: string; // hex representation
  summary: string;
}

export interface NetworkStats {
  totalPackets: number;
  totalData: number; // in bytes
  packetsPerSec: number;
  dataPerSec: number; // in bytes/s
  protocols: Record<Protocol, number>;
}

export interface ConnectionInfo {
  type: string;
  isConnected: boolean;
  isInternetReachable: boolean;
  ipAddress?: string;
  subnetMask?: string;
  interface?: string;
}

export const THEME = {
  background: '#050505',
  cardBackground: '#121212',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  primary: '#00F3FF', // Cyan
  secondary: '#FF00FF', // Magenta
  success: '#00FF00', // Green
  danger: '#FF3131', // Red
  warning: '#FFD700', // Gold
  accent: '#7000FF', // Purple
  border: '#2A2A2A',
  protocols: {
    TCP: '#00F3FF',
    UDP: '#FF00FF',
    HTTP: '#00FF00',
    HTTPS: '#00FF00',
    ICMP: '#FF3131',
    DNS: '#FFD700',
    ARP: '#A0A0A0',
  }
};
