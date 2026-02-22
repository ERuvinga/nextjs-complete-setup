'use client';

import Image from 'next/image';
import Link from 'next/link';

const FooterComponent = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Footer */}
      <footer
        id='footer'
        className='bg-brand-accent-900 dark:bg-brand-accent-950 text-brand-neutral-100 py-12 flex w-full items-center justify-center'
      >
        <div className='w-full flex flex-col gap-16 px-4 smd:px-10 xl:px-0 xl:w-[80%] max-w-[1300px] '>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
            <div className='flex flex-col gap-4'>
              <div className='flex items-centers'>
                <div className='flex w-[60px] h-[60px]'>
                  <Image
                    src={'/logo.png'}
                    alt='logo App'
                    width={1000}
                    height={1000}
                    className='rounded w-full h-full object-cover'
                    priority
                  />
                </div>
              </div>

              <p className='w-full md:max-w-[250px] text-brand-neutral-200 font-sansRegular text-[13px]'>
                {`Inspirez-vous, échangez vos réflexions et rejoignez une communauté qui valorise chaque voix.`}
              </p>

              <div className='w-full flex flex-wrap text-brand-neutral-800 items-center justify-start gap-3'>
                <div className='flex items-center gap-4 md:gap-6'>
                  <a
                    href='https://facebook.com'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Image
                      src='/icons/facebook.svg'
                      alt='Facebook'
                      width={28}
                      height={28}
                    />
                  </a>

                  <a
                    href='https://instagram.com'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Image
                      src='/icons/instagram.svg'
                      alt='Instagram'
                      width={28}
                      height={28}
                    />
                  </a>

                  <a
                    href='https://linkedin.com'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Image
                      src='/icons/linkedin.svg'
                      alt='LinkedIn'
                      width={28}
                      height={28}
                    />
                  </a>
                  <a
                    href='https://youtube.com'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Image
                      src='/icons/youtube.svg'
                      alt='YouTube'
                      width={30}
                      height={30}
                    />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h4 className='text-lg font-PopMedium mb-4'>Navigation</h4>
              <ul className='space-y-2 text-[14px] font-sansLight text-gray-400'>
                <li>
                  <Link href='/' className='hover:text-white transition-colors'>
                    Acceuil
                  </Link>
                </li>
                <li>
                  <Link
                    href='/Books'
                    className='hover:text-white transition-colors'
                  >
                    Livres
                  </Link>
                </li>
                <li>
                  <Link
                    href='/Blogs'
                    className='hover:text-white transition-colors'
                  >
                    Blogs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='text-lg font-semibold mb-4 font-PopMedium'>
                Support
              </h4>
              <ul className='space-y-2 text-gray-400 text-[14px] font-sansLight'>
                <li>
                  <a
                    href='mailto:contact@jeanine-banza.online'
                    className='hover:text-white transition-colors'
                  >
                    contact@jeanine-banza.online
                  </a>
                </li>
                <li>
                  <a
                    href='tel:+1 817217-0610 '
                    className='hover:text-white transition-colors'
                  >
                    +1 (817) 217-0610
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-white transition-colors'>
                    Centre d&apos;aide
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='text-lg font-semibold mb-4 font-sansSemi'>
                Entreprise
              </h4>
              <ul className='space-y-2 text-gray-400  text-[14px] font-sansLight'>
                <li>
                  <Link
                    href='/About'
                    className='hover:text-white transition-colors'
                  >
                    A propos
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('faq')}
                    className='hover:text-white transition-colors'
                  >
                    Faq
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => scrollToSection('cta')}
                    className='hover:text-white transition-colors'
                  >
                    Commencer
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className='border-t border-gray-800 text-center text-gray-400 text-xs font-sansLight'>
            <p className='pt-10'>
              &copy;
              {` ${new Date().getFullYear()} jeanine banza. Tout droits reservés.`}
              <Link
                target='_blank'
                href={'https://laka-africa.com'}
                className='text-brand-accent-200 underline'
              >
                {'build by Laka'}
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterComponent;
