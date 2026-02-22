// controller to Provide and Manager Query for Agents in App
import { paginationdatasType } from '@/utils/constants/Types';
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';
import axios from 'axios';

// get Agent by Owner datas
const _getOwnerAgentDatas = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<{
  items: agentDatasTypes[];
  pagination: paginationdatasType;
}> =>
  axios
    .get(`${ApiLink}${endpoint}`, {
      headers: {
        Accept: 'application/json',
        'Content-type': 'application/json; charset=UTF-8',
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      return response.data;
    });

// get
const _getSpecificAgentAgent = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<{ agent: agentDatasTypes; activities: number; Chats: number }> =>
  axios
    .get(`${ApiLink}${endpoint}`, {
      headers: {
        Accept: 'application/json',
        'Content-type': 'application/json; charset=UTF-8',
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      return response.data;
    });

export { _getOwnerAgentDatas, _getSpecificAgentAgent };
