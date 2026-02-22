'use client';
import { JSX } from 'react';
import { toast } from 'react-toastify';
import { useDropzone } from 'react-dropzone';

//States and Atoms
import { AuthSessionDatas } from '@/states/Authentification';
import { useAtomValue } from 'jotai';

// customs Hooks
// import useDate from '@/hooks/useDate';
import useFile from '@/hooks/useFile';

// files datas
import { FileDatasType } from '@/utils/customsTypes/filesDatas';
import { UploadFile, UploadImage } from '@/utils/UploadFile';
import { imageDataType } from '@/utils/constants/Types';

//type

interface inputFileDatas {
  isImage: boolean;
  customUI: JSX.Element;
  onSucces: (fileDatas: imageDataType) => void;
  onLoading: (loading: boolean) => void;
}

const FileInputUI = (datas: inputFileDatas) => {
  const fileManager = useFile();
  const Authsession = useAtomValue(AuthSessionDatas); // Session datas

  //Images uploaded Files
  const onDrop = <T extends File>(captionFile: T[]) => {
    // check if File Droped is Accepted
    const ImageExpression = /^image\//;

    if (!ImageExpression.test(captionFile[0].type) && datas?.isImage) {
      // if type of file is no Image
      toast.error('Type de fichier image Invalid!', {
        position: 'bottom-right',
        closeButton: false,
      });
      return 0;
    }

    fileManager.setFile(captionFile[0]); // initialize File object
    if (fileManager.isImage()) {
      const FileDatas: FileDatasType = {
        LocalLink: fileManager.getUrlFile(),
        type: 'image', //fileManager.getFileExtensionAndType().type,
        extension: fileManager.getFileExtensionAndType().ext,
        file: fileManager.generateFromDatasFile(),
        duration: 0,
        name: fileManager.getFilename(),
      };

      //Call Function implement to upload File
      datas.onLoading(true); // start Loader state
      console.log(FileDatas);

      if (datas?.isImage) {
        UploadImage(FileDatas, Authsession?.token, () => {
          toast.error("Echec du téléchargement de l'image", {
            position: 'bottom-right',
            closeButton: false,
          });
        }).then(async (coverImage) => {
          console.log(coverImage);
          // execution OnSeccuss handler

          datas.onSucces(coverImage); // Function called whene file uploaded successfully
          datas.onLoading(false); // stop loader
        });

        return;
      } else {
        UploadFile(FileDatas, Authsession?.token, () => {
          toast.error("Echec du téléchargement de l'image", {
            position: 'bottom-right',
            closeButton: false,
          });
        }).then(async (fileName) => {
          console.log(fileName);
          // execution OnSeccuss handler

          datas.onSucces(fileName); // Onsucces Function with files informations
          datas.onLoading(false); // stop loader
        });
      }
    }
  };
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div
      className={`${
        isDragActive ? 'opacity-70' : 'opacity-100'
      } w-full h-fit hover:cursor-pointer '`}
    >
      <>
        {datas?.isImage ? (
          <input
            {...getInputProps()}
            className='hidden'
            type='file'
            accept={'image/*'}
          />
        ) : (
          <input {...getInputProps()} className='hidden' type='file' />
        )}
      </>
      <div className='w-full h-fit flex ' {...getRootProps()}>
        {datas?.customUI}
      </div>
    </div>
  );
};

export default FileInputUI;
