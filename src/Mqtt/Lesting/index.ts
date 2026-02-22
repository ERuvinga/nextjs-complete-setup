import { listenMessageDatasType } from '@/utils/customsTypes/Messages/messages.type';
import { getClient } from '..';
import { messageHandlers } from '..';

//types
import { MqttMessageHandler } from '..';

export const listenMessage = async (messageListen: listenMessageDatasType) => {
  const client = getClient();

  if (!client) return; // if client not found, close function

  // if topic message existed in Map of listened
  if (messageHandlers.has(messageListen?.topic)) return;

  const handler: MqttMessageHandler = (topicReceived, payload) => {
    if (topicReceived !== messageListen?.topic) return;

    try {
      const message = JSON.parse(payload.toString());
      messageListen?.onMessage(message);
    } catch (e) {
      console.error('MQTT message parse error', e);
    }
  };

  // 🧠 on mémorise LA fonction
  messageHandlers.set(messageListen?.topic, handler);

  // listening message
  // await client?.on('message', (topic, payload) => {
  //   const message = JSON.parse(payload?.toString());

  //   // checking Topic corresponding
  //   if (topic == messageListen?.topic) {
  //     console.log('topic corresponding :', topic);
  //     // call function manager Message Datas
  //     messageListen?.onMessage(message);
  //   }
  // });
  client.on('message', handler);
};

export const removeListenMessage = async (topic: string) => {
  // remove listen message

  const client = getClient();
  if (!client) return;

  const handler = messageHandlers.get(topic);
  if (!handler) return;

  // 🧹 cleanup function in Map
  client.off('message', handler);
  messageHandlers.delete(topic);
};
