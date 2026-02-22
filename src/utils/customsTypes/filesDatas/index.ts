// Types in Nofications and Setting Datas

import { imageDataType } from '@/utils/constants/Types';

//Notifications datas Types
export interface FetchedNotificationsDatasType {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  description: string;
  notifiable_id: string;
  notifiable_type: number;
}

//1.Images
export interface FileDatasType {
  name: string;
  LocalLink: string;
  type: string;
  extension: string;
  file: FormData;
  duration: number;
}

//1.Images of cover user
export interface responseTypeForFileUploaded {
  urls: imageDataType;
}
