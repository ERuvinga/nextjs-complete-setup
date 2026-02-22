'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Camera, Heart, MessageCircleMore, MoveUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

//customs components
import Dot from '../Dot';

//types
import { blogDatasTypes } from '@/utils/customsTypes/blog/blogs.type';
import useDate from '@/hooks/useDate';

export function BlogCard({
  blog,
  wihtBackground,
}: {
  blog: blogDatasTypes;
  wihtBackground?: boolean;
}) {
  const cover = blog.coverImage?.secureCloudUrl;

  //hooks
  const router = useRouter();

  //handles
  const GoToDetailBlog = (id: string) => {
    router?.push(`/Blogs/${id}`); // go to detail book
  };

  function cn(...classes: Array<string | false | undefined>) {
    return classes.filter(Boolean).join(' ');
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        `${
          wihtBackground
            ? 'bg-white dark:bg-brand-accent-900/70 border border-brand-primary-100/30 dark:border-brand-neutral-600/50 p-[2px] shadow-sm'
            : ''
        } relative overflow-hidden flex flex-col rounded-[8px]`
      )}
    >
      {/* Cover */}
      <div className='relative flex items-center justify-center w-full h-[300px] xl:h-[320px] txl:h-[300px] min-h-[300px] xl:min-h-[320px] txl:min-h-[300px] rounded-[5px]  bg-brand-primary-200/20'>
        {cover ? (
          <Image
            src={cover}
            alt={blog.title}
            fill
            className='rounded-[5px] w-full h-full object-cover'
            priority={false}
          />
        ) : (
          <div className='w-20 h-20 rounded-[50px] bg-brand-accent-200/40 dark:bg-brand-accent-400/40 flex items-center justify-center '>
            <Camera className='w-10 h-10 rounded-md text-brand-accent-400/80 dark:text-brand-accent-300/80' />
          </div>
        )}
      </div>

      {/* Content */}
      <div
        className={`
        ${wihtBackground ? 'p-4' : 'p-2 py-4'}
        w-full h-full flex  flex-col gap-2 items-start justify-between`}
      >
        <>
          {blog.category?.designation && (
            <div className='flex items-center w-fit px-4 py-2 rounded-[30px] font-PopRegular text-[10px] bg-brand-primary-100/50 text-brand-primary-600 dark:bg-brand-primary-400/20 dark:text-brand-primary-400'>
              <span>{blog.category.designation.toUpperCase()}</span>
            </div>
          )}
        </>
        <motion.div
          initial={'hidden'}
          whileInView={'visible'}
          variants={{
            hidden: {
              x: 30,
              opacity: 0,
            },
            visible: {
              x: 0,
              opacity: 1,
              transition: {
                duration: 1,
                type: 'keyframes',
              },
            },
          }}
          className='w-full flex items-center gap-3'
          viewport={{ once: true }}
        >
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
                  duration: 1.4,
                  type: 'keyframes',
                },
              },
            }}
            viewport={{ once: true, amount: 0.4 }}
            className='flex items-center gap-1 font-PopMedium text-[12px] text-brand-neutral-500  dark:text-brand-neutral-300'
          >
            <span>
              {`${blog?.creator?.firstName} ${blog?.creator?.lastName}`}
            </span>
          </motion.span>
          <Dot />
          <motion.span
            initial={'hidden'}
            whileInView={'visible'}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                x: 0,
                opacity: 1,
                transition: {
                  duration: 1.4,
                  type: 'keyframes',
                },
              },
            }}
            viewport={{ once: true, amount: 0.4 }}
            className='flex items-center gap-1 font-PopMedium text-[12px] text-brand-accent-800 dark:text-brand-accent-100'
          >
            <span>
              {useDate(
                blog?.createdAt ? blog?.createdAt : blog?.createdAt
              ).getFormateAllDate()}
            </span>
          </motion.span>
        </motion.div>

        <div className='w-full flex flex-col gap-3'>
          <span className='font-PopBold text-[16px] text-brand-neutral-900 dark:text-brand-neutral-50 exl:min-h-fit xl:max-w-[85%] line-clamp-2'>
            {blog.title}
          </span>
          {/* 
          <span className='text-[11px] text-brand-accent-text/50 max-w-[90%] line-clamp-2'>
            {blog.description}
          </span> */}
        </div>

        <div className='flex w-full items-center justify-between gap-2'>
          <motion.button
            onClick={() => GoToDetailBlog(blog?._id)}
            initial={'hidden'}
            whileInView={'visible'}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                opacity: 1,
                transition: {
                  duration: 1.4,
                  type: 'keyframes',
                },
              },
            }}
            viewport={{ once: true, amount: 0.4 }}
            className='w-fit flex items-center gap-[2px]'
          >
            <span className='font-PopMedium text-[13px] text-brand-primary-400'>
              {`Lire le blog`}
            </span>
            <MoveUpRight className='w-4 min-w-4 h-4 min-h-4 text-brand-primary-400' />
          </motion.button>
          {/* Bouton like and Review */}
          <div
            className={cn(
              'flex gap-2 items-center justify-center font-PopMedium rounded-full'
            )}
          >
            <button
              onClick={() => null}
              className={cn(
                'flex gap-[2px] items-center justify-center font-PopMedium rounded-full text-brand-neutral-400 dark:text-brand-neutral-200'
              )}
            >
              <MessageCircleMore className={cn('w-5 h-5')} />
              <span className='text-xs'>{blog?.comments?.total ?? 0}</span>
            </button>
            <button
              className={cn(
                'flex gap-[2px] items-center justify-center font-PopMedium rounded-full',
                !blog.isLiked
                  ? 'text-brand-primary-500'
                  : 'text-brand-primary-400'
              )}
            >
              <Heart
                className={cn(
                  'w-5 h-5',
                  !blog.isLiked && ' fill-brand-primary-500'
                )}
              />
              <span className='text-xs'>
                {blog?.likesData?.totalLikes ?? 0}
              </span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
