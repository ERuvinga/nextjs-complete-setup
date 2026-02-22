// 404 page
import Image from 'next/image';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className='w-full min-h-[100svh] bg-brand-accent-50 dark:bg-brand-neutral-900'>
      <div className='flex items-center justify-center w-full h-fit pb-0 md:pb-2 pt-0 dark:bg-brand-blue-900 bg-Brand-neutral-50'>
        <div className='grid w-full h-full grid-cols-1 md:grid-cols-2 gap-8 p-2'>
          {/* Illustration */}
          <div className='flex items-center w-full rounded-[10px] justify-center h-[50vh] md:h-full md:max-h-[100svh]'>
            <Image
              width={1000}
              height={1000}
              src='/images/404.jpg'
              alt='404 illustration'
              className='w-full h-full rounded-[10px] object-cover'
            />
          </div>

          {/* Texte */}
          <div className='flex flex-col w-full justify-center gap-2'>
            <div className='flex items-center w-fit px-4 py-2 rounded-[30px] font-PopRegular text-[10px] bg-brand-primary-100/50 text-brand-primary-600 dark:bg-brand-primary-400/20 dark:text-brand-primary-400'>
              <span>{`404 Error`}</span>
            </div>
            <span className='text-Brand-neutral-800 dark:text-Brand-neutral-50 font-PopBold text-[28px] md:text-[33px]'>
              {`Vous êtes perdus !`}
            </span>
            <span className='text-Brand-neutral-500 dark:text-Brand-neutral-100 font-sansRegular text-[14px]'>
              {`La page que vous cherchiez n’existe pas.`}
            </span>

            <Link
              href='/'
              className='flex mt-4 w-full md:w-fit text-[13px] justify-center text-center rounded-lg bg-brand-primary-500 px-6 py-3 text-white font-PopRegular shadow hover:opacity-80'
            >
              {` Retour à l’accueil`}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
