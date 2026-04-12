import { Packet, Protocol } from '../types/network';

const PROTOCOLS: Protocol[] = ['TCP', 'UDP', 'ICMP', 'HTTP', 'HTTPS', 'DNS', 'ARP'];

const generateRandomIp = () => {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
};

const generateRandomPort = () => {
  return Math.floor(Math.random() * 65535);
};

const generateRandomHex = (length: number) => {
  const chars = '0123456789ABCDEF';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result.match(/.{1,2}/g)?.join(' ') || '';
};

export class PacketSimulator {
  static generatePacket(): Packet {
    const protocol = PROTOCOLS[Math.floor(Math.random() * PROTOCOLS.length)];
    const id = Math.random().toString(36).substr(2, 9).toUpperCase();
    const sourceIp = generateRandomIp();
    const destIp = generateRandomIp();
    const size = Math.floor(Math.random() * 1500) + 40;
    const timestamp = Date.now();
    
    let summary = '';
    let sourcePort: number | undefined;
    let destPort: number | undefined;

    switch (protocol) {
      case 'TCP':
        sourcePort = generateRandomPort();
        destPort = [80, 443, 22, 21, 3306][Math.floor(Math.random() * 5)];
        summary = `TCP [${sourcePort} -> ${destPort}] SEQ: ${Math.floor(Math.random() * 1000000)} ACK: ${Math.floor(Math.random() * 1000000)}`;
        break;
      case 'UDP':
        sourcePort = generateRandomPort();
        destPort = generateRandomPort();
        summary = `UDP [${sourcePort} -> ${destPort}] LEN: ${size}`;
        break;
      case 'HTTP':
        summary = `GET /api/v1/resource HTTP/1.1`;
        break;
      case 'HTTPS':
        summary = `TLSv1.3 Client Hello`;
        break;
      case 'DNS':
        summary = `Standard query 0x${generateRandomHex(2)} A google.com`;
        break;
      case 'ICMP':
        summary = `Echo (ping) request id=0x${generateRandomHex(2)} seq=${Math.floor(Math.random() * 1000)}`;
        break;
      case 'ARP':
        summary = `Who has ${destIp}? Tell ${sourceIp}`;
        break;
    }

    return {
      id,
      timestamp,
      sourceIp,
      destIp,
      sourcePort,
      destPort,
      protocol,
      size,
      summary,
      data: generateRandomHex(Math.min(size, 128)),
    };
  }

  private intervalId: NodeJS.Timeout | null = null;
  private onPacketCallback: (packet: Packet) => void;

  constructor(onPacket: (packet: Packet) => void) {
    this.onPacketCallback = onPacket;
  }

  start(intervalMs: number = 1000) {
    if (this.intervalId) return;
    this.intervalId = setInterval(() => {
      this.onPacketCallback(PacketSimulator.generatePacket());
    }, intervalMs);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  isRunning() {
    return this.intervalId !== null;
  }
}
