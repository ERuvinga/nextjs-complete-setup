// controller to Provide and Manager Query for category datas
import { paginationdatasType, categoryDataType } from '@/utils/constants/Types';
import axios from 'axios';

// get category
const _getCategory = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<{ items: categoryDataType[]; pagination: paginationdatasType }> =>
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
export { _getCategory };
