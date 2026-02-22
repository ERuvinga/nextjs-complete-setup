/* eslint-disable react-hooks/rules-of-hooks */
// custom Hook manager all Queries
import { useQuery, useMutation } from '@tanstack/react-query';
import axios, { AxiosResponse } from 'axios';
import React from 'react';

//Constant
import { cookiesKeyType } from '@/utils/constants/Types';

//constants and type of data to receive
interface dataMutation {
  EndPoint: string;
  methode: string;
  dataToSending: object;
  withoutToken?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleError: (errorDatas: any) => void;
  handleSuccess: (SuccessDatas: AxiosResponse) => void;
}

// Query interface
interface datasQuerry {
  key: string;
  EndPoint: string;
  withoutToken?: boolean;
}

// Query interface
interface datasTypeQuerry<T> {
  key: string;
  endPoint: string;
  _handleQuerry: (
    ApiLink: string,
    endPoint: string,
    token?: string
  ) => Promise<T>;
  withoutToken?: boolean;
}

// create class to get and set value
class customQuery {
  private ApiLink: string;
  private userToken: string = '';

  //private methode
  private getToken = async (
    endPoint: string // function to Fetching to Api
  ) => {
    const response = await fetch(endPoint);

    if (response.ok) {
      const TokenTadatas = await response.json();
      this.userToken = TokenTadatas.datas;
      return this.userToken;
    } else {
      // logout user
    }
  };

  // setup Class Attributs
  constructor(link: string) {
    this.ApiLink = link;
    // this.setToken(); setup token
  }
  //publics Methodes to setup token and datas informations

  public setToken = async () => {
    // setup userToken
    const token = await this.getToken(
      `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.TOKEN}`
    ); // get token

    this.userToken = `${token}`;
  };

  public tokenUserIsAvailable = () => {
    // Check if token of user are available
    return this.userToken.length > 5;
  };

  //publics Methodes
  public getApiLink = () => {
    return this.ApiLink; // get Api link
  };

  // No Auth querry and without return type of response datas.
  public customQuery = (datas: datasQuerry) =>
    useQuery({
      queryKey: [datas.key],
      queryFn: () => axios.get(`${this.ApiLink}${datas.EndPoint}`),
      enabled: false,
    });

  // Authentifications querry without return type of response datas
  public customAuthQuery = (datas: datasQuerry) =>
    useQuery({
      queryKey: [datas.key],
      queryFn: async () =>
        axios.get(`${this.ApiLink}${datas.EndPoint}`, {
          headers: {
            Accept: 'application/json',
            'Content-type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${await this.getToken(
              `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.TOKEN}`
            )}`,
          },
        }),
      enabled: false,
    });

  // Querry function that return type of response datas.
  public typedCustomQuery = <T>(datas: datasTypeQuerry<T>) => {
    const [isEnabled, setIsEnabled] = React.useState(false);

    const query = useQuery({
      queryKey: [datas.key],
      queryFn: async () =>
        datas._handleQuerry(
          this.ApiLink,
          datas?.endPoint,
          `${
            datas?.withoutToken
              ? ''
              : await this.getToken(
                  `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.TOKEN}`
                )
          }`
        ),
      enabled: isEnabled,
    });
    return {
      ...query,
      enable: () => setIsEnabled(true), // activate reactQuery controle
      disable: () => setIsEnabled(false), // Enabled
      run: () => query.refetch(), // just a refetch
    };
  };
  //Function to push Datas [POST, PUT AND DELETE] querries
  public customMutation = (datas: dataMutation) =>
    useMutation({
      mutationFn: async () =>
        axios({
          // send datas
          method: `${datas.methode}`,
          baseURL: `${this.ApiLink}`,
          url: `${datas.EndPoint}`,
          headers: {
            Accept: 'application/json',
            'Content-type': 'application/json; charset=UTF-8',
            Authorization: datas.withoutToken
              ? ''
              : `Bearer ${await this.getToken(
                  `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.TOKEN}`
                )}`,
          },
          data: datas.dataToSending,
        }),
      onError(error) {
        datas.handleError(error);
      },
      onSuccess(data) {
        datas.handleSuccess(data);
      },
    });
}

const useCustomQuery = (link: string) => {
  return new customQuery(link);
};

export default useCustomQuery;

//TESTING fUNCTION
// const checkBAckend = () => {
//   //Test Fetch
//   fetch(
//     `${process.env.NEXT_PUBLIC_API_LINK}${process.env.NEXT_PUBLIC_GET_OTPCODE}`,
//     {
//       method: 'post',
//       body: JSON.stringify({
//         contact: 'eruvinga.dv@gmail.com',
//       }),
//     }
//   )
//     .then((result) => result.json().then((datas) => console.log(datas)))
//     .catch((error) => console.log(error.message));
// };
