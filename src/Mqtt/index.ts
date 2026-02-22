// src/mqtt/client.js
//import { EventEmitter } from 'events';
import mqtt, { IClientOptions, MqttClient } from 'mqtt';

//Loader Informations Datas
export const getTopic = (name: string, label: string) => {
  console.log(`declic/app/${name}/${label}`);
  return `declic/app/${name}/${label}`;
};

// for Messaging
export type MqttMessageHandler = (topic: string, payload: Buffer) => void;

export const messageHandlers = new Map<string, MqttMessageHandler>();

interface connexionDatas {
  host: string;
  port: number;
  clientId: string;
  username: string;
  password: string;
  onConnect: (client: MqttClient | null) => void;
  onMessage: (message: {
    data: string;
    retain: boolean;
    topic: string;
  }) => void;
}

let client: MqttClient | null = null;

export const initMqtt = async (
  newSession: connexionDatas,
  retryDelay = 5000
) => {
  if (client) {
    client.on('message', (topic, payload) => {
      console.log('New message to =>', topic);
      //const message = JSON.parse(payload?.toString());
      const message = payload?.toString();
      newSession?.onMessage({ topic, data: message, retain: false });
    });
    return client; // déjà connecté
  }

  try {
    const MqttInitOption: IClientOptions = {
      clientId:
        newSession?.clientId +
        '_App_' +
        Math.random().toString(16).substring(2, 8),
      // username, password si besoin ici
    };

    client = mqtt.connect(newSession?.host, MqttInitOption);

    const connectClient = () => {
      client?.connect();
    };

    client.on('connect', () => {
      console.log('✅ MQTT Connected');
      newSession?.onConnect?.(client);
    });

    client.on('message', (topic, payload) => {
      console.log('New message to =>', topic);
      const message = JSON.parse(payload?.toString());
      newSession?.onMessage(message);
    });

    client.on('error', (err) => {
      console.log('❌ MQTT Error:', err);
      setTimeout(() => {
        console.log('🔄 Reconnecting MQTT...');
        connectClient();
      }, retryDelay);
    });

    client.connect();
    return client;
  } catch (err) {
    console.error('MQTT connection failed:', err);
  }
};

export const disconnectMqtt = () => {
  if (client) {
    client.end();
    console.log('🛑 MQTT Disconnected');
    client = null;
  }
};

export const getClient = () => client;
