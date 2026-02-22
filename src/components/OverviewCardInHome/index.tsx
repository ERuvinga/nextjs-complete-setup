// card use in Home To present Jeanine Banza
import { motion } from 'motion/react';

import { useState, useEffect, JSX } from 'react';

//type
interface overviewData {
  item: {
    icone: JSX.Element;
    title: string;
    description: string;
    index: number;
  };
}

// fonction saved width for App
function useWindowWidth() {
  //state
  const [width, setWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 0
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

const QuicOverviewCard = (datas: overviewData) => {
  const width = useWindowWidth();

  return (
    <>
      <motion.div
        initial={'hidden'}
        whileInView={'visible'}
        variants={{
          hidden: {
            x: 140,
            opacity: 0,
          },
          visible: {
            x: 0,
            opacity: 1,
            transition: {
              delay: width > 750 ? 0.6 * datas?.item?.index : 0,
              duration: 1.4,
              type: 'keyframes',
            },
          },
        }}
        viewport={{ once: true }}
        className='w-full hidden xl:flex h-full rounded-md flex-col justify-between gap-2 py-2'
      >
        <div className='w-full flex flex-col gap-2'>
          <motion.div
            initial={'hidden'}
            whileInView={'visible'}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                opacity: 1,
                transition: {
                  delay: 0.8 * datas?.item?.index,
                  duration: 1.2,
                  type: 'spring',
                },
              },
            }}
            viewport={{ once: true }}
            className='flex w-16 h-16 items-center'
          >
            <>{datas?.item?.icone}</>
          </motion.div>
          <motion.span
            initial={'hidden'}
            whileInView={'visible'}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                opacity: 1,
                transition: {
                  delay: 1 * datas?.item?.index,
                  duration: 1.2,
                  type: 'keyframes',
                },
              },
            }}
            viewport={{ once: true }}
            className='w-full font-PopBold text-[17px] lg:text-[20px] text-brand-accent-900 dark:text-brand-accent-100 text-start line-clamp-2'
          >
            {datas?.item?.title}
          </motion.span>

          <motion.span
            initial={'hidden'}
            whileInView={'visible'}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                opacity: 1,
                transition: {
                  delay: 1 * datas?.item?.index,
                  duration: 1.4,
                  type: 'keyframes',
                },
              },
            }}
            viewport={{ once: true }}
            className='w-full max-w-[90%] font-PopLight text-[14px] text-brand-accent-800 dark:text-brand-neutral-300 text-start'
          >
            {datas?.item?.description}
          </motion.span>
        </div>
      </motion.div>
      <motion.div
        initial={'hidden'}
        whileInView={'visible'}
        variants={{
          hidden: {
            x: 140,
            opacity: 0,
          },
          visible: {
            x: 0,
            opacity: 1,
            transition: {
              delay: width > 750 ? 0.6 * datas?.item?.index : 0,
              duration: 1.4,
              type: 'keyframes',
            },
          },
        }}
        viewport={{ once: true }}
        className='w-full flex  xl:hidden  h-full rounded-md flex-col justify-between gap-2 py-2'
      >
        <div className='w-full flex flex-col gap-2'>
          <motion.div
            initial={'hidden'}
            whileInView={'visible'}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                opacity: 1,
                transition: {
                  duration: 1.2,
                  type: 'spring',
                },
              },
            }}
            viewport={{ once: true }}
            className='flex w-16 h-16 items-center'
          >
            <>{datas?.item?.icone}</>
          </motion.div>
          <motion.span
            initial={'hidden'}
            whileInView={'visible'}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                opacity: 1,
                transition: {
                  delay: 0.4,
                  duration: 1.2,
                  type: 'keyframes',
                },
              },
            }}
            viewport={{ once: true }}
            className='w-full font-PopBold text-[17px] lg:text-[20px] text-brand-accent-900 dark:text-brand-accent-100 text-start line-clamp-2'
          >
            {datas?.item?.title}
          </motion.span>

          <motion.span
            initial={'hidden'}
            whileInView={'visible'}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                opacity: 1,

                transition: {
                  delay: 0.6,
                  duration: 1.4,
                  type: 'keyframes',
                },
              },
            }}
            viewport={{ once: true }}
            className='w-full max-w-[95%] md:max-w-[80%] xl:max-w-[93%] font-PopLight text-[14px] text-brand-accent-800 dark:text-brand-neutral-300 text-start'
          >
            {datas?.item?.description}
          </motion.span>
        </div>
      </motion.div>
    </>
  );
};
export default QuicOverviewCard;
