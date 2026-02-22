import { CSSProperties } from 'react';
import Loader from 'react-spinners/PuffLoader';

const override: CSSProperties = {
  display: 'flex',
  margin: '0 auto',
  alignItems: 'center',
  justifyContent: 'center',
};

interface loaderDatasType {
  message?: string;
}

const LoaderComponent = (datas: loaderDatasType) => {
  return (
    <div className='flex w-fit flex-col h-fit items-center justify-center p-4 gap-2'>
      <Loader
        color={'#8869EF'}
        loading={true}
        cssOverride={override}
        size={40}
      />
      <>
        {datas?.message && (
          <span className='font-PopLight text-xs text-center text-brand-accent-300'>
            {datas?.message}
          </span>
        )}
      </>
    </div>
  );
};
export default LoaderComponent;
