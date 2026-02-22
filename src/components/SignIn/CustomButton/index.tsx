//Custom Button
import { CSSProperties } from 'react';
import Loader from 'react-spinners/ClipLoader';

interface ButtonDatas {
  label: string;
  bgColor: string;
  textColor: string;
  HandleClick: () => void;
  disabled: boolean;
  loading?: boolean;
}

const override: CSSProperties = {
  display: 'flex',
  margin: '0 auto',
  alignItems: 'center',
  justifyContent: 'center',
};

// icone component provider
const CustomButton = (datas: ButtonDatas) => {
  const disabeldStyle =
    datas.disabled || datas.loading
      ? 'hover:opacity-55 opacity-50'
      : 'hover:opacity-75 opacity-100';

  return (
    <button
      disabled={datas.disabled || datas.loading}
      onClick={datas.HandleClick}
      className={`${datas.textColor} ${datas.bgColor} ${disabeldStyle} w-full flex items-center justify-center text-base rounded-[10px] shadow-md font-PopMedium h-[50px] transition ease-in-out duration-600  hover:transition-all`}
    >
      {datas.loading ? (
        <>
          <Loader
            color={'#F5F5F5'}
            loading={true}
            cssOverride={override}
            size={20}
            speedMultiplier={1}
          />
        </>
      ) : (
        <>{datas.label}</>
      )}
    </button>
  );
};

export default CustomButton;
