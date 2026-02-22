// function for upload files actions
//import { toast } from 'react-toastify';
import { imageDataType } from '../constants/Types';
import {
  FileDatasType,
  responseTypeForFileUploaded,
} from '../customsTypes/filesDatas';

export const UploadImage = async (
  fileDatas: FileDatasType,
  userToken: string,
  onError: (msg: string) => void
): Promise<imageDataType> => {
  try {
    const uploadedImage = await fetch(
      `${process.env.NEXT_PUBLIC_API_LINK}${process.env.NEXT_PUBLIC_UPLOADE_IMAGE}`,
      {
        method: 'POST',
        body: fileDatas?.file,
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      }
    );

    if (!uploadedImage.ok) {
      console.log(await uploadedImage.json());
      throw "Echec de l'upload de l'image";
    }
    // upload file to AWS
    const imageUploaded: responseTypeForFileUploaded =
      await uploadedImage.json();

    //console.log(imageUploaded?.urls);

    // return datas
    return imageUploaded?.urls;
  } catch (error) {
    onError(`${error}`);
    return {} as imageDataType;
  }
};

export const UploadFile = async (
  fileDatas: FileDatasType,
  userToken: string,
  onError: (msg: string) => void
): Promise<imageDataType> => {
  try {
    const uploadedFile = await fetch(
      `${process.env.NEXT_PUBLIC_API_LINK}${process.env.NEXT_PUBLIC_UPLOADE_FILE}`,
      {
        method: 'POST',
        body: fileDatas?.file,
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      }
    );

    if (!uploadedFile.ok) {
      console.log(await uploadedFile.json());
      throw "Echec de l'upload du fichier";
    }
    //get Datas
    const payLoadFile: responseTypeForFileUploaded = await uploadedFile.json();

    //console.log(payLoadFile);

    // return datas
    return payLoadFile?.urls;
  } catch (error) {
    onError(`${error}`);
    return {} as imageDataType;
  }
};

// const getToken = async () => {
//   const response = await fetch(
//     `${process.env.NEXT_PUBLIC_COOKIES_API_LINK}?key=${cookiesKeyType.TOKEN}`
//   );
//   const data = await response.json();
//   return data.datas;
// };

// export const UploadavatarOfTrainer = async (
//   avatarName: string,
//   onError: (msg: string) => void,
//   avatarId?: string | undefined
// ) => {
//   try {
//     if (avatarId) {
//       console.log('update Avatar');
//       const updateAvatar = await fetch(
//         `${process.env.NEXT_PUBLIC_API_LINK}/trainer/avatar/${avatarId}`,
//         {
//           method: 'PUT',
//           body: JSON.stringify({
//             cover_pict: avatarName,
//             profile_pic: avatarName,
//           }),
//           headers: {
//             Accept: 'application/json',
//             'Content-type': 'application/json; charset=UTF-8',
//             Authorization: `Bearer ${await getToken()}`,
//           },
//         }
//       );

//       if (!updateAvatar.ok) {
//         console.log(await updateAvatar.json());
//         throw 'Echec de mise a jours';
//       }
//       const AvatarDatas = await updateAvatar.json();
//       console.log(AvatarDatas);

//       // update Local Datas
//       fetch(`${process.env.NEXT_PUBLIC_UPDATE_SESSION_API_LINK}`, {
//         method: MethodesQuerriesType.PUT,
//         body: JSON.stringify({ avatars: AvatarDatas.data }),
//       })
//         .then((datas) =>
//           datas.json().then((res) => {
//             console.log(res);
//           })
//         )
//         .catch(() => {
//           // if dont create Session, resetup Login Actions
//           // display Toast
//           toast.error("Ooop's: Failed cookies configuration!", {
//             position: 'bottom-right',
//             closeButton: false,
//           });
//         });
//       return AvatarDatas;
//     } else {
//       console.log('Create Avatar');

//       const createAvatar = await fetch(
//         `${process.env.NEXT_PUBLIC_API_LINK}/trainer/avatar`,
//         {
//           method: 'POST',
//           body: JSON.stringify({
//             cover_pict: avatarName,
//             profile_pic: avatarName,
//           }),
//           headers: {
//             Accept: 'application/json',
//             'Content-type': 'application/json; charset=UTF-8',
//             Authorization: `Bearer ${await getToken()}`,
//           },
//         }
//       );

//       if (!createAvatar.ok) {
//         console.log(await createAvatar.json());
//         throw 'Echec de la creation du fichier';
//       }
//       const AvatarDatas = await createAvatar.json();
//       console.log(AvatarDatas);

//       if (AvatarDatas?.data?.avatar) {
//         // update Local Datas
//         fetch(`${process.env.NEXT_PUBLIC_UPDATE_SESSION_API_LINK}`, {
//           method: MethodesQuerriesType.PUT,
//           body: JSON.stringify({ avatars: AvatarDatas?.data?.avatar }),
//         })
//           .then((datas) =>
//             datas.json().then((res) => {
//               console.log(res);
//             })
//           )
//           .catch(() => {
//             // if dont create Session, resetup Login Actions
//             // display Toast
//             toast.error("Ooop's: Failed cookies configuration!", {
//               position: 'bottom-right',
//               closeButton: false,
//             });
//           });
//       }
//       return AvatarDatas;
//     }
//   } catch (error) {
//     onError(`${error}`);
//     return '';
//   }
// };
