// btn card in Pagination component
import { motion } from 'motion/react';
import { JSX } from 'react';

interface buttonDatasCard {
  label: JSX.Element;
  onClick: () => void;
  isFilled?: boolean;
  disabled?: boolean;
  noBorder?: boolean;
}

const PaginationBtnCard = (datas: buttonDatasCard) => {
  return (
    <motion.button
      onClick={datas?.onClick}
      disabled={datas?.disabled}
      initial={'hidden'}
      whileInView={'visible'}
      variants={{
        hidden: {
          x: -20,
        },
        visible: {
          x: 0,
          transition: {
            duration: 0.6,
            type: 'keyframes',
          },
        },
      }}
      viewport={{ once: true }}
      className={`
         ${datas?.disabled ? 'opacity-45' : 'opacity-100'} 
        ${
          datas?.isFilled
            ? 'bg-gradient-to-l from-brand-primary-500 to-brand-accent-600 dark:bg-brand-primary-400/20 dark:text-brand-primary-400'
            : ' border border-brand-accent-400/60 dark:border-brand-accent-100/60 bg-transparent'
        } ${
        datas?.noBorder ? 'border-none' : ''
      } w-8 min-w-8 h-8 min-h-8 flex justify-center items-center rounded-[7px]`}
    >
      {datas?.label}
    </motion.button>
  );
};

export default PaginationBtnCard;
