import { TopicSubscription } from '@/utils/customsTypes/Messages/messages.type';
import { getClient } from '..';

export const subscribeToTopics = async (topics: TopicSubscription[]) => {
  const client = getClient();
  for (const { topic, qos = 0 } of topics) {
    await client?.subscribe(topic);
    console.log(`📡 Subscribed to :  ${topic} with qos : ${qos}`);
  }
};

export const unsubscribeFromTopics = async (topics: string[]) => {
  const client = getClient();
  for (const topic of topics) {
    await client?.unsubscribe(topic);
    console.log(`📡 == ❌ Unsubscribed from ${topic}`);
  }
};
