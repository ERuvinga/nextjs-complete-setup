// 'use client';
// // Home Page

// import { CheckCircle, MoveUpRight } from 'lucide-react';
// import { motion } from 'motion/react';
// import Image from 'next/image';
// import { useEffect } from 'react';
// import Link from 'next/link';

// //customs components
// import NoAuthNavBar from '@/components/Navbar/NoAuth';
// import { BookCard } from '@/components/BookCard';
// import BlogLoader from '@/components/Loaders/Blog';
// import { BlogCard } from '@/components/BlogCard';
// import FooterComponent from '@/components/Footer';

// //Loaders Components
// import BookLoader from '@/components/Loaders/Book';

// //Customs Hooks
// import useCustomQuery from '@/hooks/useFetch';

// //Atoms stores
// import { useSetAtom } from 'jotai';
// import { ItemInMenuSelected } from '@/states/Global';

// //controllers
// import { _getBooks } from '@/controller/querry/Stats/stats.service';

// //Types
// import {
//   categoryDataType,
//   MenuItemsKeys,
//   paginationdatasType,
//   QuerriesKeys,
// } from '@/utils/constants/Types';
// //import { bookDatasType } from '@/utils/customsTypes/Stats/stats.type';
// import { _getCategory } from '@/controller/querry/category/category.service';
// import { _getBlogs } from '@/controller/querry/blogs/blogs.service';
// import { blogDatasTypes } from '@/utils/customsTypes/blog/blogs.type';

// const About = () => {
//   //stores
//   const setupMenuSelected = useSetAtom(ItemInMenuSelected);

//   //const
//   const LoaderBookstab = [1, 2, 3];
//   const LoaderBlogstab = [1, 2, 3];

//   //Handles
//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   //Querries functions
//   const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);

//   // querry who get book of Month
//   const getBookMonthBook = query.typedCustomQuery<{
//     items: bookDatasType[];
//     pagination: paginationdatasType;
//   }>({
//     key: QuerriesKeys.MOUNTH_BOOK,
//     endPoint: `${process.env.NEXT_PUBLIC_GET_BOOKS}?limit=${1}&page=${1}`,
//     _handleQuerry: _getBooks,
//   });

//   // querry who get popular category
//   const getCategry = query.typedCustomQuery<{
//     items: categoryDataType[];
//     pagination: paginationdatasType;
//   }>({
//     key: QuerriesKeys.HOME_CATEGORY,
//     endPoint: `${process.env.NEXT_PUBLIC_GET_CATEGORY}?limit=${6}&page=${1}`,
//     _handleQuerry: _getCategory,
//   });

//   // querry who get list of Books
//   const getBooks = query.typedCustomQuery<{
//     items: bookDatasType[];
//     pagination: paginationdatasType;
//   }>({
//     key: QuerriesKeys.ABOUT_BOOKS,
//     endPoint: `${process.env.NEXT_PUBLIC_GET_BOOKS}?limit=${3}&page=1`,
//     _handleQuerry: _getBooks,
//   });

//   // querry who get list of Blogs
//   const getRecentsBlogs = query.typedCustomQuery<{
//     items: blogDatasTypes[];
//     pagination: paginationdatasType;
//   }>({
//     key: QuerriesKeys.ABOUT_BLOG,
//     endPoint: `${process.env.NEXT_PUBLIC_GET_BLOGS}?limit=${3}&page=1`,
//     _handleQuerry: _getBlogs,
//   });

//   useEffect(() => {
//     // get month book
//     if (getBookMonthBook.isPending) {
//       getBookMonthBook.refetch();
//     }

//     // fetching categories
//     if (getBooks.isPending) {
//       getBooks.refetch();
//     }

//     // fetching recents blogs
//     if (getRecentsBlogs.isPending) {
//       getRecentsBlogs.refetch();
//     }

//     setupMenuSelected(MenuItemsKeys?.ABOUT);
//   }, []);

//   //log datas
//   if (getBookMonthBook.isSuccess) {
//     console.log(getBookMonthBook.data.items[0]);
//   }

//   //log datas
//   if (getBooks.isSuccess) {
//     console.log(getBooks.data.items);
//   }
//   //log datas
//   if (getCategry.isSuccess) {
//     console.log(getCategry.data.items);
//   }
//   //log datas
//   if (getRecentsBlogs.isSuccess) {
//     console.log(getRecentsBlogs.data);
//   }

//   return (
//     <main className='w-full min-h-[100svh] bg-brand-accent-50 dark:bg-[#1C1234]'>
//       <NoAuthNavBar />
//       {/* About App*/}
//       <section className='w-full h-fit  flex flex-col gap-10 items-center justify-center pt-24 dark:bg-brand-accent-600/20'>
//         <div className='w-full px-4 smd:px-10 xl:px-0 xl:w-[80%] max-w-[1300px] flex flex-col gap-16 md:gap-20 items-center overflow-hidden'>
//           <div className='w-full min-h-fit h-full flex flex-col-reverse lg:flex-row items-center gap-6 lg:gap-14 overflow-hidden'>
//             <div className='w-full flex flex-col gap-6'>
//               <motion.div
//                 initial={'hidden'}
//                 whileInView={'visible'}
//                 variants={{
//                   hidden: {
//                     y: 20,
//                     opacity: 0,
//                   },
//                   visible: {
//                     y: 0,
//                     opacity: 1,
//                     transition: {
//                       duration: 1,
//                       type: 'keyframes',
//                     },
//                   },
//                 }}
//                 viewport={{ once: true }}
//                 className='w-full flex items-center gap-1 '
//               >
//                 <div className='w-10 h-[3px] rounded-md bg-gradient-to-r from-brand-primary-600 to-brand-primary-800 dark:from-brand-accent-300 dark:to-brand-accent-600' />
//                 <span className='font-PopMedium text-[16px] bg-gradient-to-r from-brand-primary-600 to-brand-accent-900 dark:from-brand-accent-300 dark:to-brand-primary-600 bg-clip-text text-transparent'>
//                   JEANINE BANZA
//                 </span>
//               </motion.div>

//               <motion.span
//                 initial={'hidden'}
//                 whileInView={'visible'}
//                 variants={{
//                   hidden: {
//                     y: 60,
//                     opacity: 0,
//                   },
//                   visible: {
//                     y: 0,
//                     opacity: 1,
//                     transition: {
//                       delay: 0,
//                       duration: 0.8,
//                       type: 'keyframes',
//                     },
//                   },
//                 }}
//                 viewport={{ once: true }}
//                 className='w-full text-start font-PopBold  text-[32px]'
//               >
//                 Présentation
//               </motion.span>
//               <motion.div
//                 initial={'hidden'}
//                 whileInView={'visible'}
//                 variants={{
//                   hidden: {
//                     y: 60,
//                     opacity: 0,
//                   },
//                   visible: {
//                     y: 0,
//                     opacity: 1,
//                     transition: {
//                       delay: 0,
//                       duration: 1.5,
//                       type: 'keyframes',
//                     },
//                   },
//                 }}
//                 viewport={{ once: true }}
//                 className='w-full font-PopLight text-[14px] md:text-[16px] text-brand-neutral-700 dark:text-brand-neutral-200 grid grid-cols-1 place-content-start place-items-start gap-8'
//               >
//                 <span className='w-full'>{`Chrétienne née de nouveau, passionnée des questions familiales et surtout de la jeunesse, Jeanine Banza est une infirmière résidant aux États-Unis. Elle est née à Irsac Lwiro, dans la province du Sud-Kivu (RD. Congo) et a fait l’école d’infirmières de l’Université Catholique de Louvain puis l’école de Santé Publique à Bruxelles en Belgique. Mère de trois enfants, Jeanine Banza, à côté de son mari, travaille dans des activités entrepreneuriales et philanthropiques.`}</span>

//                 <span className='w-full'>{`S'inspirant de ses riches expériences au sein de communautés et de son engagement auprès de jeunes femmes en détresse, tout en élevant trois enfants adultes, Jeanine crée des récits profondément empathiques qui résonnent avec les luttes et les doutes de la jeunesse d'aujourd'hui.`}</span>
//                 <div className='w-full flex items-center gap-3'>
//                   <motion.button
//                     onClick={() => scrollToSection('blog')}
//                     initial={'hidden'}
//                     whileInView={'visible'}
//                     variants={{
//                       hidden: {
//                         opacity: 0,
//                       },
//                       visible: {
//                         opacity: 1,
//                         transition: {
//                           duration: 1.4,
//                           type: 'keyframes',
//                         },
//                       },
//                     }}
//                     viewport={{ once: true }}
//                     className='w-fit px-6 py-3 rounded-[10px] border border-brand-primary-600 dark:border-brand-primary-400 bg-transparent flex items-center gap-1'
//                   >
//                     <span className='font-PopMedium text-[13px] text-brand-primary-600 dark:text-brand-primary-400'>
//                       Découvrir mon Blog
//                     </span>
//                   </motion.button>
//                 </div>
//               </motion.div>
//             </div>
//             <motion.div
//               initial={'hidden'}
//               whileInView={'visible'}
//               variants={{
//                 hidden: {
//                   y: 50,
//                   opacity: 0,
//                 },
//                 visible: {
//                   y: 0,
//                   opacity: 1,
//                   transition: {
//                     duration: 1,
//                     type: 'keyframes',
//                   },
//                 },
//               }}
//               viewport={{ once: true }}
//               className='w-full flex gap-3 h-[380px] smd:h-[420px] stmd:h-[600px] md:h-[800px] mlg:h-[900px] lg:h-[600px] exl:h-[650px] rounded-[10px] bg-brand-primary-200/20 border border-brand-primary-50 dark:border-brand-accent-900/80 items-center justify-center'
//             >
//               <Image
//                 src={'/images/about_jeanine_banza.jpg'}
//                 alt='Image jeanine banza'
//                 width={1000}
//                 height={1000}
//                 className='rounded-[10px] w-full h-full object-cover'
//               />
//             </motion.div>
//           </div>
//         </div>
//         {/* Book section  */}
//         <div
//           id={'books'}
//           className='w-full h-full px-4 smd:px-10 xl:px-0 xl:w-[80%] max-w-[1300px] flex flex-col gap-16 items-center py-10 overflow-hidden'
//         >
//           <div className='w-full min-h-fit h-full flex flex-col mlg:flex-row items-center gap-8 mlg:gap-28'>
//             <div className='w-full flex flex-col gap-8'>
//               <div className='w-full flex items-center justify-between gap-3'>
//                 <div className='w-full flex justify-between items-center gap-3'>
//                   <motion.span
//                     initial={'hidden'}
//                     whileInView={'visible'}
//                     variants={{
//                       hidden: {
//                         y: 60,
//                         opacity: 0,
//                       },
//                       visible: {
//                         y: 0,
//                         opacity: 1,
//                         transition: {
//                           delay: 0,
//                           duration: 0.8,
//                           type: 'keyframes',
//                         },
//                       },
//                     }}
//                     viewport={{ once: true }}
//                     className='w-full text-start font-PopBold text-[21px] xl:max-w-[45%]'
//                   >
//                     Mes Livres
//                   </motion.span>
//                   <motion.button
//                     initial={'hidden'}
//                     whileInView={'visible'}
//                     variants={{
//                       hidden: {
//                         opacity: 0,
//                       },
//                       visible: {
//                         opacity: 1,
//                         transition: {
//                           duration: 1.4,
//                           type: 'keyframes',
//                         },
//                       },
//                     }}
//                     viewport={{ once: true, amount: 0.4 }}
//                     className='w-fit min-w-fit flex items-center gap-1'
//                   >
//                     <Link
//                       href={'/Books'}
//                       className='font-PopRegular text-[13px] text-brand-accent-700 dark:text-brand-primary-100'
//                     >
//                       Voir plus
//                     </Link>
//                     <MoveUpRight className='w-4 min-w-4 h-4 min-h-4 text-brand-accent-700 dark:text-brand-primary-100' />
//                   </motion.button>
//                 </div>
//               </div>

//               <motion.div
//                 initial={'hidden'}
//                 whileInView={'visible'}
//                 variants={{
//                   hidden: {
//                     y: 60,
//                     opacity: 0,
//                   },
//                   visible: {
//                     y: 0,
//                     opacity: 1,
//                     transition: {
//                       delay: 0,
//                       duration: 1.5,
//                       type: 'keyframes',
//                     },
//                   },
//                 }}
//                 viewport={{ once: true }}
//                 className='w-full font-PopLight grid grid-cols-1 place-content-start place-items-start gap-8 md:gap-16'
//               >
//                 <div className='w-full grid gap-6 sm:gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
//                   {getBooks?.isPending ||
//                   getBooks?.isError ||
//                   !getBooks?.data ||
//                   getBooks?.isFetching
//                     ? LoaderBookstab?.map((item, index) => (
//                         <BookLoader key={`${item}_${index}`} />
//                       ))
//                     : getBooks?.data?.items?.map((book, index) => (
//                         <BookCard key={`${index}_${book?._id}`} book={book} />
//                       ))}
//                 </div>
//               </motion.div>
//             </div>
//           </div>
//         </div>
//         <div className=' absolute top-52 w-[250px] h-[250px] md:w-[300px] md:h-[250px] bg-gradient-to-br from-brand-accent-800 to-brand-primary-600 blur-3xl opacity-20 rounded-full pointer-events-none' />
//         <div className=' absolute bottom-48  w-[250px] h-[250px] md:w-[300px] md:h-[250px] bg-gradient-to-br from-brand-accent-800 to-brand-primary-600 blur-3xl opacity-20 rounded-full pointer-events-none' />
//       </section>

//       {/* book of month */}
//       <section className=' w-full h-fit lg:h-[650px] exl:h-[800px] bg-white dark:bg-brand-neutral-900 flex flex-col items-center justify-center py-16 md:py-16'>
//         <div className='w-full min-h-fit h-full flex flex-col lg:flex-row items-center gap-6 lg:gap-14 overflow-hidden'>
//           <motion.div
//             initial={'hidden'}
//             whileInView={'visible'}
//             variants={{
//               hidden: {
//                 y: 50,
//                 opacity: 0,
//               },
//               visible: {
//                 y: 0,
//                 opacity: 1,
//                 transition: {
//                   duration: 1,
//                   type: 'keyframes',
//                 },
//               },
//             }}
//             viewport={{ once: true }}
//             className='w-full flex gap-3 h-[460px] smd:h-[600px] md:h-[800px] mlg:h-[900px] lg:h-[600px] exl:h-[650px] rounded-[10px] bg-brand-primary-200/20 border border-brand-primary-50 dark:border-brand-accent-900/80 items-center justify-center'
//           >
//             <Image
//               src={'/reader.jpg'}
//               alt='Jeanine Banza Image'
//               width={1000}
//               height={1000}
//               className='rounded-[10px] w-full h-full object-cover'
//             />
//           </motion.div>
//           <div className='w-full flex flex-col gap-6'>
//             <motion.span
//               initial={'hidden'}
//               whileInView={'visible'}
//               variants={{
//                 hidden: {
//                   y: 60,
//                   opacity: 0,
//                 },
//                 visible: {
//                   y: 0,
//                   opacity: 1,
//                   transition: {
//                     delay: 0,
//                     duration: 0.8,
//                     type: 'keyframes',
//                   },
//                 },
//               }}
//               viewport={{ once: true }}
//               className='w-full text-start font-PopBold text-[30px] xl:max-w-[80%]'
//             >
//               Autrice de récits puissants et voix libératrice
//             </motion.span>
//             <motion.div
//               initial={'hidden'}
//               whileInView={'visible'}
//               variants={{
//                 hidden: {
//                   y: 60,
//                   opacity: 0,
//                 },
//                 visible: {
//                   y: 0,
//                   opacity: 1,
//                   transition: {
//                     delay: 0,
//                     duration: 1.5,
//                     type: 'keyframes',
//                   },
//                 },
//               }}
//               viewport={{ once: true }}
//               className='w-full font-PopLight grid grid-cols-1 place-content-start place-items-start gap-8'
//             >
//               <span className='w-full'>{`Écrire pour guérir, écrire pour libérer; Les livres de Jeanine ne sont pas juste à lire : ils sont à vivre, à ressentir, à discuter.
// Chaque œuvre invite à réfléchir, à questionner, à croire plus fort.`}</span>

//               <div className='w-full flex flex-col gap-4 font-PopMedium text-[14px]'>
//                 <span className='w-full'>{`Des thèmes comme :`}</span>
//                 <div className='w-full flex flex-col gap-4'>
//                   {[
//                     ' La sexualité dans le mariage chrétien',
//                     ' La guérison après les violences',
//                     ' Être femme et libre dans un contexte conservateur',
//                   ].map((item, index) => (
//                     <div
//                       key={`${index}_@`}
//                       className='w-full flex items-center gap-2'
//                     >
//                       <CheckCircle className='min-w-4 w-4 h-4 text-brand-accent-400 dark:text-brand-accent-200' />
//                       <span className='text-[13px] underline text-brand-accent-600 dark:text-brand-accent-200'>
//                         {item}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Section CTA*/}
//       <section
//         id='cta'
//         className='w-full h-fit flex flex-col items-center justify-center bg-white dark:bg-brand-neutral-900'
//       >
//         <div className='w-full relative h-full px-4 smd:px-10 xl:px-0 xl:w-[80%] max-w-[1300px] flex flex-col gap-16 items-center py-20 z-30 overflow-x-hidden'>
//           <div className='w-full min-h-fit h-full flex flex-col mlg:flex-row items-center gap-8'>
//             <div className='w-full flex flex-col gap-6'>
//               <motion.span
//                 initial={'hidden'}
//                 whileInView={'visible'}
//                 variants={{
//                   hidden: {
//                     y: 60,
//                     opacity: 0,
//                   },
//                   visible: {
//                     y: 0,
//                     opacity: 1,
//                     transition: {
//                       delay: 0,
//                       duration: 0.8,
//                       type: 'keyframes',
//                     },
//                   },
//                 }}
//                 viewport={{ once: true }}
//                 className='w-full smd:max-w-[98%] mlg:max-w-[96%] text-start font-PopBold text-[22px] md:text-[25px] xl:text-[28px] '
//               >
//                 {`Ta place t’attend, Rejoignez celles et ceux qui osent parler et construire un avenir différent.`}
//               </motion.span>
//               <motion.div
//                 initial={'hidden'}
//                 whileInView={'visible'}
//                 variants={{
//                   hidden: {
//                     y: 60,
//                     opacity: 0,
//                   },
//                   visible: {
//                     y: 0,
//                     opacity: 1,
//                     transition: {
//                       delay: 0,
//                       duration: 1.5,
//                       type: 'keyframes',
//                     },
//                   },
//                 }}
//                 viewport={{ once: true }}
//                 className='w-full font-PopLight grid grid-cols-1 place-content-start place-items-start gap-8'
//               >
//                 <span className='w-full smd:max-w-[95%] xl:max-w-[90%]  txl:max-w-[96%] text-start text-brand-accent-800 dark:text-brand-accent-50 font-PopLight text-[14px] mlg:text-[15px] line-clamp-6 md:line-clamp-3 exl:line-clamp-4'>
//                   {`Des milliers de lecteurs et lectrices partagent, débattent et s’inspirent autour de sujets qui nous concernent tous. Ensemble, ouvrons l’espace aux vraies conversations.`}
//                 </span>
//                 <div className='flex w-full flex-col msm:flex-row py-3 items-center gap-2'>
//                   <motion.button
//                     initial={'hidden'}
//                     whileInView={'visible'}
//                     variants={{
//                       hidden: {
//                         opacity: 0,
//                       },
//                       visible: {
//                         opacity: 1,
//                         transition: {
//                           duration: 1.4,
//                           type: 'keyframes',
//                         },
//                       },
//                     }}
//                     viewport={{ once: true, amount: 0.4 }}
//                     className='w-fit rounded-[10px]  bg-gradient-to-l from-brand-primary-500 to-brand-accent-600 dark:bg-brand-primary-400/20 dark:text-brand-primary-400 flex items-center gap-1 shadow-md'
//                   >
//                     <Link
//                       href={'/Authentification/SignUp'}
//                       className='pl-6 py-3 font-PopMedium text-[13px] text-brand-primary-100'
//                     >
//                       Je participe
//                     </Link>
//                     <MoveUpRight className='w-5 min-w-5 h-5 min-h-5 text-brand-primary-100 pr-6' />
//                   </motion.button>
//                   <motion.button
//                     initial={'hidden'}
//                     whileInView={'visible'}
//                     variants={{
//                       hidden: {
//                         opacity: 0,
//                       },
//                       visible: {
//                         opacity: 1,
//                         transition: {
//                           duration: 1.4,
//                           type: 'keyframes',
//                         },
//                       },
//                     }}
//                     viewport={{ once: true }}
//                     className='w-fit rounded-[10px] border border-brand-accent-800 dark:border-brand-primary-100 bg-transparent flex items-center gap-1'
//                   >
//                     <Link
//                       href={'/Authentification/SignIn'}
//                       className='px-6 py-3 font-PopMedium text-[13px] text-brand-accent-800 dark:text-brand-primary-100'
//                     >
//                       Je me Connecte
//                     </Link>
//                   </motion.button>
//                 </div>
//               </motion.div>
//               <div className='md:flex items-center justify-center absolute w-28 h-28 bottom-9 right-9'>
//                 <Image
//                   src={'/images/forme_1.svg'}
//                   alt='illustration'
//                   width={1000}
//                   height={1000}
//                   className='rounded w-full h-full object-fill opacity-40'
//                 />
//               </div>
//             </div>

//             <motion.div
//               initial={'hidden'}
//               whileInView={'visible'}
//               variants={{
//                 hidden: {
//                   y: 50,
//                   opacity: 0,
//                 },
//                 visible: {
//                   y: 0,
//                   opacity: 1,
//                   transition: {
//                     duration: 1,
//                     type: 'keyframes',
//                   },
//                 },
//               }}
//               viewport={{ once: true }}
//               className='w-full flex gap-2 h-full rounded-[10px]'
//             >
//               <div className='w-full min-h-full flex items-center flex-col gap-2'>
//                 <div className=' bg-brand-primary-200/20 rounded-[10px] overflow-hidden flex items-center h-full w-full shadow-lg hover:translate-y-[-5px] transition-all ease-in-out duration-500'>
//                   <Image
//                     src={'/images/Take_chaire.jpg'}
//                     alt='Jeanine Banza description'
//                     width={1000}
//                     height={1000}
//                     className='rounded-[10px] border-2 border-brand-primary-50 dark:border-brand-accent-900/80 flex w-full h-full object-cover'
//                   />
//                 </div>
//               </div>
//               <div className='w-full h-full flex items-center flex-col gap-2'>
//                 <div className='flex rounded-[10px] h-full  overflow-hidden shadow-lg hover:translate-y-[-5px]'>
//                   <Image
//                     src={'/images/chairs.jpg'}
//                     alt='Jeanine Banza description'
//                     width={1000}
//                     height={1000}
//                     className='rounded-[10px] w-full h-full object-cover border-2 border-brand-primary-50 dark:border-brand-accent-900/80'
//                   />
//                 </div>
//                 <div className='rounded-[10px] flex w-full h-full overflow-hidden shadow-lg hover:translate-y-[-5px]'>
//                   <Image
//                     src={'/images/poeple_happy.jpg'}
//                     alt='Jeanine Banza description'
//                     width={1000}
//                     height={1000}
//                     className='rounded-[10px] w-full h-full object-cover border-2 border-brand-primary-50 dark:border-brand-accent-900/80'
//                   />
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//           <div className=' absolute w-[250px] h-[250px] md:w-[300px] md:h-[250px] bg-gradient-to-br from-brand-accent-800 to-brand-primary-600 blur-3xl opacity-20 rounded-full pointer-events-none' />
//         </div>
//         {/* FAQ Section */}
//         {/* <section
//           id='faq'
//           className='pb-20 w-full flex items-center justify-center'
//         >
//           <div className='w-full flex relative flex-col gap-16 px-4 smd:px-10 xl:px-0 xl:w-[80%] max-w-[1300px] '>
//             <div className='text-center flex flex-col items-center justify-center gap-6 md:gap-8'>
//               <h2 className='text-3xl md:text-4xl text-center w-full md:max-w-[65%] font-PopBold text-gray-900 dark:text-gray-100'>
//                 {`Questions fréquentes`}
//               </h2>
//               <p className='text-[15px] text-gray-600 dark:text-gray-300 max-w-3xl text-center font-PopLight'>
//                 {`Vous avez des questions sur la création de votre compte, l’achat de livres ou la participation aux échanges ? Retrouvez ici toutes les réponses pour naviguer facilement sur notre plateforme et profiter pleinement de la communauté.`}
//               </p>
//             </div>
//             <Accordion
//               type='single'
//               collapsible
//               className='w-full flex flex-col gap-3'
//             >
//               {FaqDatasTable.map((faq, index) => (
//                 <AccordionItem
//                   key={index}
//                   value={`item-${index}`}
//                   className='border border-gray-200 dark:border-gray-300 rounded-lg px-6 py-0'
//                 >
//                   <AccordionTrigger className='text-left hover:no-underline font-PopMedium px-0 py-3 text-[13px] md:text-[14px] text-brand-accent-800 dark:text-slate-200'>
//                     {faq.question}
//                   </AccordionTrigger>
//                   <AccordionContent className='font-PopRegular text-[12px] text-slate-500 dark:text-slate-300 px-0 pb-3'>
//                     <ReactMarkdown>{faq.answer}</ReactMarkdown>
//                   </AccordionContent>
//                 </AccordionItem>
//               ))}
//             </Accordion>
//             <div className='bottom-20 right-6 absolute w-[250px] h-[250px] md:w-[300px] md:h-[250px] bg-gradient-to-br from-brand-accent-800 to-brand-primary-600 blur-3xl opacity-25 rounded-full pointer-events-none' />
//           </div>
//         </section> */}
//       </section>

//       {/* Blog Section */}
//       <section
//         id='blog'
//         className='py-20 w-full flex items-center justify-center dark:bg-brand-accent-600/20'
//       >
//         <div className='w-full flex relative flex-col gap-16 px-4 smd:px-10 xl:px-0 xl:w-[80%] max-w-[1300px] '>
//           <div className='text-start flex flex-col gap-6 md:gap-8'>
//             <div className='w-full flex items-start justify-between'>
//               <h2 className='text-3xl md:text-4xl text-start w-full font-PopBold text-gray-900 dark:text-gray-100'>
//                 {`Blog`}
//               </h2>
//               <div className='min-w-fit w-fit flex justify-center items-center gap-2'>
//                 <motion.button
//                   initial={'hidden'}
//                   whileInView={'visible'}
//                   variants={{
//                     hidden: {
//                       opacity: 0,
//                     },
//                     visible: {
//                       opacity: 1,
//                       transition: {
//                         duration: 1.4,
//                         type: 'keyframes',
//                       },
//                     },
//                   }}
//                   viewport={{ once: true }}
//                   className='w-fit rounded-[10px] border border-brand-accent-800 dark:border-brand-primary-100 bg-transparent flex items-center gap-1'
//                 >
//                   <Link
//                     href={'/Blogs'}
//                     className=' pl-6 py-3 font-PopMedium text-[13px] text-brand-accent-800 dark:text-brand-primary-100'
//                   >
//                     Voir Plus
//                   </Link>
//                   <MoveUpRight className='pr-6 w-5 min-w-5 h-5 min-h-5text-brand-accent-800 dark:text-brand-primary-100' />
//                 </motion.button>
//               </div>
//             </div>
//             <p className='text-[15px] md:text-[18px] text-gray-600 dark:text-gray-300 max-w-3xl text-start font-PopLight'>
//               {`Découvrez nos articles autour de l’actualité, des réflexions et des sujets de société. Un espace pour lire, apprendre et partager vos idées..`}
//             </p>
//           </div>

//           <div className='w-full grid gap-7 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
//             {getRecentsBlogs?.isPending ||
//             getRecentsBlogs?.isError ||
//             !getRecentsBlogs?.data ||
//             getRecentsBlogs?.isFetching
//               ? LoaderBlogstab?.map((item, index) => (
//                   <BlogLoader key={`${item}_${index}`} />
//                 ))
//               : getRecentsBlogs?.data?.items?.map((blog, index) => (
//                   <BlogCard key={`${index}_${blog?._id}`} blog={blog} />
//                 ))}
//           </div>
//         </div>
//       </section>

//       {/* Section Footer */}
//       <FooterComponent />
//     </main>
//   );
// };
// export default About;

const AboutPage = () => {
  return <></>;
};

export default AboutPage;
