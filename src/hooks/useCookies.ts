// custom Hook manager all request to Cookies
import { cookiesKeyType } from '@/utils/constants/Types';
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';
import { userSessionDatas } from '@/utils/customsTypes/Authentification/Auth.type';
import { ShopDatasType } from '@/utils/customsTypes/Shops/shop.type';

// create class to get and set value
class customCookies {
  // setup Class Attributs
  constructor() {}

  //private methode

  // Querry Cookies datas function
  private fetching = (
    endPoint: string // function to Fetching to Api
  ) =>
    fetch(endPoint)
      .then((datas) =>
        datas.json().then(async (res) => {
          return res.datas;
        })
      )
      .catch((error) => {
        // if dont get ressource
        console.log(error);
        return '';
      });

  //get Token methode
  public getToken = async () => {
    const token: string = await this.fetching(
      `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.TOKEN}`
    ); // get Token
    return token;
  };

  //get Global user datas methode
  public getUserDatas = async () => {
    const datas: userSessionDatas = await this.fetching(
      `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.USER}`
    ); // get sessions
    return datas;
  };

  //get Shop informations datas
  public getShopDatas = async () => {
    const datas: ShopDatasType = await this.fetching(
      `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.SHOP}`
    ); // get shop
    return datas;
  };

  //get agents daatas informations
  public getAgentDatas = async () => {
    const datas: agentDatasTypes = await this.fetching(
      `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.AGENT}`
    ); // get Agent
    return datas;
  };

  //Clear Cookies
  public setRemoveAllCookies = async () => {
    try {
      const deleteMsg = await fetch(
        `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}`,
        {
          method: 'DELETE',
          body: JSON.stringify([
            cookiesKeyType.isLogin,
            cookiesKeyType.TOKEN,
            cookiesKeyType.USER,
            cookiesKeyType.SHOP,
            cookiesKeyType.AGENT,
          ]),
        }
      ); // get links of user

      console.log(deleteMsg);
    } catch (error) {
      console.log(error);
    }
  };

  //get Session methode
  public getSession = () => {
    this.fetching(`${process.env.NEXT_PUBLIC_SESSION_API_LINK}`); // get sessions
  };
}

const useCustomCookies = () => {
  return new customCookies();
};

export default useCustomCookies;
