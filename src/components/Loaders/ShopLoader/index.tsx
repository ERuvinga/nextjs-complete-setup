'use client';

import { motion } from 'framer-motion';

//types
import { Skeleton } from '@/components/ui/skeleton';

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const ShopLoader = () => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'relative overflow-hidden rounded-2xl flex flex-col',
        'bg-surface/80 backdrop-blur-xl',
        'hover:shadow-md transition-shadow',
        ' bg-brand-neutral-50 dark:bg-brand-neutral-900/70 border border-brand-neutral-200/90  dark:border-brand-neutral-700/90'
      )}
    >
      {/* Cover */}
      <div className='relative w-full h-[200px] xl:h-[200px] txl:h-[180px] min-h-[180px] xl:min-h-[180px] txl:min-h-[200px]'>
        <Skeleton className='flex h-full w-full rounded-[10px] bg-brand-accent-200/50 dark:bg-brand-neutral-400/20' />
      </div>

      {/* Content */}
      <div className='w-full h-full flex p-4 flex-col gap-3 items-start justify-between'>
        <Skeleton className=' w-[70%] rounded-[60px] flex h-[30px] bg-brand-accent-200/50 dark:bg-brand-neutral-400/20' />
        <Skeleton className=' w-[50px] rounded-[60px] flex h-[30px] bg-brand-accent-200/50 dark:bg-brand-neutral-400/20' />
        <div className='w-full flex flex-col border-t border-t-brand-neutral-400/30 gap-2 pt-3'>
          <Skeleton className=' w-[65%]  rounded-[8px] h-[35px] bg-brand-accent-200/50 dark:bg-brand-neutral-400/20' />
        </div>
      </div>
    </motion.article>
  );
};

export default ShopLoader;
