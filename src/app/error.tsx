'use client';
// Error App
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <main className='w-full min-h-[100svh] bg-brand-accent-50 dark:bg-brand-neutral-900'>
      <div className='flex items-center justify-center w-full h-fit pb-0 md:pb-2 pt-0 dark:bg-brand-blue-900 bg-Brand-neutral-50'>
        <div className='grid w-full grid-cols-1 md:grid-cols-2 gap-8 p-2'>
          {/* Illustration */}
          <div className='flex items-center w-full rounded-[10px] justify-center h-[50vh] md:h-full md:max-h-[100svh]'>
            <Image
              width={1000}
              height={1000}
              src='/images/Error.jpg'
              alt='404 illustration'
              className='w-full h-full rounded-[10px] object-cover'
            />
          </div>

          {/* Texte */}
          <div className='flex flex-col justify-center gap-2'>
            <div className='flex items-center w-fit px-4 py-2 rounded-[30px] font-PopRegular text-[10px] bg-brand-primary-100/50 text-brand-primary-600 dark:bg-brand-primary-400/20 dark:text-brand-primary-400'>
              <span>{`Application Error`}</span>
            </div>
            <span className='text-brand-neutral-800 dark:text-brand-neutral-50 font-PopBold text-[25px] md:text-[32px]'>
              Une erreur est survenue
            </span>
            <span className='underline text-brand-error-500 dark:text-brand-error-300 font-PopLight text-[12px]'>
              {error.message}
            </span>
            <div className='w-full mt-4 flex flex-col items-center gap-3 max-w-[400px]'>
              <button
                onClick={() => reset()}
                className='flex w-full text-[13px] justify-center text-center rounded-lg bg-brand-primary-600 px-6 py-3 text-white font-PopRegular shadow hover:opacity-80'
              >
                Réessayer
              </button>
              <button
                onClick={() => router.replace('/')}
                className='flex w-full text-[13px] justify-center text-center rounded-lg border border-brand-neutral-600 dark:border-brand-neutral-100 px-6 py-3 text-brand-neutral-600 dark:text-brand-neutral-100 font-PopRegular shadow hover:opacity-80'
              >
                {`Retour`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
