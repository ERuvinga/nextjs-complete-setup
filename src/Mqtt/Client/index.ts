import { initMqtt } from '..';
import { subscribeToTopics, unsubscribeFromTopics } from '../Subscription';

//Handles for setup
const connexionSuccess = async (name: string) => {
  console.log(name);
  // const test_topic = `${process.env.NEXT_PUBLIC_MQTT_CHAT}/+`;
  // const chat_topic = `declic/app/${name}/infos`;
  //const States_topic = `declic/app/${name}/states`;
  //const Notifications_topic = `declic/app/${name}/Notification`;

  await subscribeToTopics([
    // { topic: chat_topic, qos: 1 },
    // { topic: test_topic },
    // { topic: Notifications_topic },
    // { topic: States_topic },
  ]);
};

export const unsubscriberMqtt = async (name: string) => {
  const test_topic = `${process.env.NEXT_PUBLIC_MQTT_CHAT}/+`;
  const infos_topic = `declic/app/${name}/infos`;
  const States_topic = `declic/app/${name}/states`;
  const Notifications_topic = `declic/app/${name}/Notification`;

  await unsubscribeFromTopics([
    test_topic,
    infos_topic,
    Notifications_topic,
    States_topic,
  ]);
};

export const setupMqtt = async (
  userID: string,
  onMessage: (message: { data: string; topic: string }) => void
) => {
  // create New Client
  const client = await initMqtt({
    clientId: userID,
    host: `${process.env.NEXT_PUBLIC_MQTT_BROKER}`,
    port: 1883,
    username: 'user',
    password: 'pass',
    onConnect: (client) => {
      connexionSuccess(userID);
      console.log(`===  user connected === `);
      console.log(client?.options);
    },
    onMessage: onMessage,
  });

  return client;
};
