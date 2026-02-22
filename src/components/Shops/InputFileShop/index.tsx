'use client';
// Shop Upload datas
import Image from 'next/image';
import { CSSProperties } from 'react';
import Loader from 'react-spinners/ClipLoader';

//components
import FileInputUI from '@/components/CustomInputFile';
import { imageDataType } from '@/utils/constants/Types';
import { useState } from 'react';

// constants and types
interface InputFileDatas {
  onchange: (fileUploaded: imageDataType) => void;
}

const override: CSSProperties = {
  display: 'flex',
  margin: '0 auto',
  alignItems: 'center',
  justifyContent: 'center',
};

const NewShopFileInput = (datas: InputFileDatas) => {
  const [LoadingUpload, setLoadingUpload] = useState(false);

  const InputFileView = () => {
    return (
      <div
        className={`w-full flex flex-col items-center gap-[24px] py-6 px-4 rounded-[24px] border-dashed border transition-all ease-in-out duration-500 border-brand-accent-100 dark:border-brand-accent-600 bg-brand-accent-100/20 dark:bg-brand-accent-600/10`}
      >
        <div className='flex bg-brand-accent-400/10 dark:bg-brand-accent-100/10 items-center justify-center p-[14px] rounded-[60px]'>
          <div className='flex items-center justify-center h-[30px] w-[30px]'>
            {LoadingUpload ? (
              <>
                <Loader
                  color={'#3DC8FF'}
                  loading={true}
                  cssOverride={override}
                  size={18}
                />
              </>
            ) : (
              <Image
                className={`w-full h-full `}
                width={0}
                height={0}
                alt='icone upload'
                src={'/images/upload.svg'}
              />
            )}
          </div>
        </div>
        <div className='w-full flex flex-col items-center gap-[8px] '>
          <span className='font-sansRegular text-center text-brand-neutral-800 dark:text-brand-neutral-50 text-[12px]'>
            Glisser votre Image ou{' '}
            <span className='font-PopRegular underline text-brand-accent-500 text-[13px]'>
              click Ici
            </span>
          </span>
          <div className='flex gap-3 items-center justify-center'>
            <span className='font-sansLight text-center text-brand-neutral-400 dark:text-brand-neutral-400 text-[11px]'>
              {`SVG, PNG, JPG or GIF (max. 1MB)`}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <FileInputUI
      onSucces={datas?.onchange}
      onLoading={(loading) => {
        // console.log(`... loading :${loading}`);
        setLoadingUpload(loading);
      }}
      isImage
      customUI={<InputFileView />}
    />
  );
};

export default NewShopFileInput;
