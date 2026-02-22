'use client';

import { motion } from 'framer-motion';

//types
import { Skeleton } from '@/components/ui/skeleton';

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const BlogLoader = () => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn('relative overflow-hidden rounded-sm flex flex-col')}
    >
      {/* Cover */}
      <div className='relative w-full h-[300px] xl:h-[320px] txl:h-[300px] min-h-[300px] xl:min-h-[320px] txl:min-h-[300px]'>
        <Skeleton className='flex h-full w-full rounded-[10px]  bg-brand-primary-300/30' />
      </div>

      {/* Content */}
      <div className='w-full h-full flex py-4 flex-col gap-3 items-start justify-between'>
        <Skeleton className=' w-[40px] rounded-[60px] flex h-[40px] bg-brand-primary-300/40' />
        <Skeleton className=' w-[70%] rounded-[60px] flex h-[40px] bg-brand-primary-300/40' />
      </div>
    </motion.article>
  );
};

export default BlogLoader;
