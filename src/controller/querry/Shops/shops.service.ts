// controller to Provide and Manager Query for Shops in App
import { paginationdatasType } from '@/utils/constants/Types';
import { ShopDatasType } from '@/utils/customsTypes/Shops/shop.type';
import axios from 'axios';

// get DashBoard Datas
const _getOwnerShopDatas = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<{
  items: ShopDatasType[];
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
// const _getDetailShop = async (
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

export { _getOwnerShopDatas };
