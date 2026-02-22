//Services for calling n8n workflow for Initiate chat Conversation

export async function setupMessagingUserWorkFlow(payload: {
  agentID: string;
  shopId: string;
  shopLink: string;
  userId: string;
  chatID: string;
}) {
  const res = await fetch(
    `${process.env?.NEXT_PUBLIC_N8N_LINK}${process.env?.NEXT_PUBLIC_SETUP_CONVERSATION}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ---`,
      },
      body: JSON.stringify({
        userId: payload?.userId,
        shopId: payload?.shopId,
        shopLink: payload?.shopLink,
        agentId: payload?.agentID,
        chatID: payload?.chatID,
      }),
    }
  );

  // if Error
  if (!res.ok) {
    const err = await res.json();
    console.error("Erreur workflow: lors de l'appel", err);
    return '';
  }

  const datas = await res.json();
  console.log(datas);

  // return datas
  return datas;
}
