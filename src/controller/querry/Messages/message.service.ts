// controller manager Messages calling
import { paginationdatasType } from '@/utils/constants/Types';
import { MessageType } from '@/utils/customsTypes/Messages/messages.type';
import axios from 'axios';

// get messages datas
const _getMessagesDatas = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<{
  items: MessageType[];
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
const _getSpecificMessage = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<MessageType> =>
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

export { _getMessagesDatas, _getSpecificMessage };
