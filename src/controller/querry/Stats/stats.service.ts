// controller to Provide and Manager Query for Stats in App
//import { paginationdatasType } from '@/utils/constants/Types';
import {
  DashboardData,
  ShopKpisData,
} from '@/utils/customsTypes/Stats/stats.type';
import axios from 'axios';

// get DashBoard Datas
const _getDashBoard = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<DashboardData> =>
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

const _getShopsKpis = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<ShopKpisData> =>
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
// const _getDetailBook = async (
//   ApiLink: string,
//   endpoint: string,
//   token?: string
// ): Promise<{ item: bookDatasType; pagination: paginationdatasType }> =>
//   axios
//     .get(`${ApiLink}${endpoint}`, {
//       headers: {
//         Accept: 'application/json',
//         'Content-type': 'application/json; charset=UTF-8',
//         Authorization: `Bearer ${token}`,
//       },
//     })
//     .then((response) => {
//       return response.data;
//     });

export { _getDashBoard, _getShopsKpis };
