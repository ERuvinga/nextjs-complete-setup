'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ShopDatasType } from '@/utils/customsTypes/Shops/shop.type';
import { Tag, Globe, Dot, MoveUpRight, Camera } from 'lucide-react'; // adapte selon tes icones
import { format } from 'date-fns';

interface ShopCardProps {
  shop: ShopDatasType;
}

const ShopCard = ({ shop }: ShopCardProps) => {
  const isNewShop = (createdAt: string, days = 7) => {
    return (
      new Date().getTime() - new Date(createdAt).getTime() <=
      days * 24 * 60 * 60 * 1000
    );
  };

  const newShop = isNewShop(`${shop?.createdAt}`);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'relative w-full overflow-hidden rounded-[10px] flex flex-col',
        'bg-surface/80 backdrop-blur-xl',
        'hover:shadow-md transition-shadow',
        ' border border-brand-neutral-200/90  dark:border-brand-neutral-700/90  bg-white dark:bg-brand-neutral-800'
      )}
    >
      {/* Cover / Logo */}
      <div className='relative w-full flex items-center justify-center h-[200px] rounded-t-[8px] bg-brand-accent-50 dark:bg-brand-accent-700/15'>
        {shop?.cover?.secureCloudUrl ? (
          <Image
            src={
              shop?.cover?.secureCloudUrl ??
              'https://res.cloudinary.com/dvnprk8f8/image/upload/v1759330262/jeanine_banza/kp55uv8hxhkbco5bmczy.jpg'
            }
            alt={shop?.designation}
            fill
            className='rounded-t-[8px] object-cover'
          />
        ) : (
          <div className='w-20 h-20 rounded-full bg-brand-accent-200/40 dark:bg-brand-accent-400/40 flex items-center justify-center'>
            <Camera className='w-10 h-10 text-brand-accent-400/80 dark:text-brand-accent-300/80' />
          </div>
        )}

        {/* Badge Nouveau */}
        {newShop && (
          <span className='absolute top-3 left-3 rounded-md bg-brand-info-100/50 dark:bg-brand-info-800/50 px-3 py-2 text-[11px] text-brand-info-700 dark:text-brand-info-200'>
            Nouveau
          </span>
        )}
      </div>

      {/* Content */}
      <div className='w-full flex flex-col p-4 gap-2'>
        {/* Category / Platform */}
        {shop.credentials?.type && (
          <div className='flex items-center w-fit px-3 py-1 rounded-md text-[12px] bg-brand-primary-100/50 text-brand-primary-600 dark:bg-brand-primary-400/20 dark:text-brand-primary-400'>
            <Tag className='w-3 h-3 mr-1' />
            <span>{shop.credentials.type.toUpperCase()}</span>
          </div>
        )}

        {/* Shop Name */}
        <span className='font-PopBold text-[16px] text-brand-neutral-900 dark:text-brand-neutral-50 line-clamp-2'>
          {shop.designation}
        </span>

        {/* Description */}
        <span className='text-sm text-brand-accent-text/50 line-clamp-3'>
          {shop.description}
        </span>

        {/* Owner / Created By */}
        <div className='flex items-center gap-2 mt-2'>
          <Globe className='w-4 h-4 text-brand-accent-500' />
          <span className='text-xs text-brand-neutral-700 dark:text-brand-neutral-100'>
            {shop?.ownerId?.firstName} {shop?.ownerId?.lastName}
          </span>
          <Dot />
          <span className='text-xs text-brand-neutral-500 dark:text-brand-neutral-300'>
            {format(new Date(shop.createdAt), 'dd MMM yyyy')}
          </span>
        </div>

        {/* Status / Action */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className='w-fit mt-4 px-4 py-2 rounded-[8px] font-PopRegular text-[13px] bg-brand-accent-600 dark:bg-brand-accent-600 dark:text-brand-neutral-50 flex items-center gap-1 shadow-md text-brand-neutral-50'
          onClick={() => console.log(shop?._id)}
        >
          Plus de détails
          <MoveUpRight className='w-4 h-4' />
        </motion.button>
      </div>
    </motion.article>
  );
};

export default ShopCard;
