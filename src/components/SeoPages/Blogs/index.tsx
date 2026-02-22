'use client';
import { MessageSquareQuote } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

//customs components
import NoAuthNavBar from '@/components/Navbar/NoAuth';
import { BlogCard } from '@/components/BlogCard';
import FooterComponent from '@/components/Footer';
import SearchComponent from '@/components/SearchComponent';
import { CustomDropDown } from '@/components/customDropDown';
import Pagination from '@/components/Pagination';

//Loaders Components
import BlogLoader from '@/components/Loaders/Blog';

//Customs Hooks
import useCustomQuery from '@/hooks/useFetch';

//Atoms stores
import { useSetAtom } from 'jotai';
//import { blogCategory } from '@/states/Home/home.store';
import { ItemInMenuSelected } from '@/states/Global';

//controllers
import parseQueryFilters from '@/controller/filter';

//Types
import {
  categoryDataType,
  IconeTypeDatas,
  MenuItemsKeys,
  paginationdatasType,
  QuerriesKeys,
} from '@/utils/constants/Types';
import { _getCategory } from '@/controller/querry/category/category.service';
import { _getBlogs } from '@/controller/querry/blogs/blogs.service';
import { blogDatasTypes } from '@/utils/customsTypes/blog/blogs.type';
import { GlobalLimitDatas } from '@/utils/constants';
import Image from 'next/image';

const Blogs = () => {
  //stores and states
  //const [categoryBlogSelected, setCategoryBlogSelected] = useAtom(blogCategory);
  const setupMenuSelected = useSetAtom(ItemInMenuSelected);
  const [searchValue, setSearchValue] = useState('');
  const [pageFilter, setPageFilter] = useState(1); //page getted for filter datas
  const [limitForQuerry, setlimitForQuerry] = useState(6); // number for datas to receive

  //const
  const LoaderBlogstab = [1, 2, 3, 4, 5, 6];

  //Querries functions
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);

  // querry who get popular category
  const getCategry = query.typedCustomQuery<{
    items: categoryDataType[];
    pagination: paginationdatasType;
  }>({
    key: QuerriesKeys.CATEGORIES,
    endPoint: `${process.env.NEXT_PUBLIC_GET_CATEGORY}${parseQueryFilters({
      limit: 5,
      page: 1,
      search: '',
    })}`,
    _handleQuerry: _getCategory,
    withoutToken: true,
  });

  // querry who get list of Blogs
  const getRecentsBlogs = query.typedCustomQuery<{
    items: blogDatasTypes[];
    pagination: paginationdatasType;
  }>({
    key: QuerriesKeys.BLOGS,
    endPoint: `${process.env.NEXT_PUBLIC_GET_BLOGS}${parseQueryFilters({
      limit: limitForQuerry,
      page: pageFilter,
      search: searchValue,
      // categoryId: categoryBlogSelected,
    })}`,
    _handleQuerry: _getBlogs,
    withoutToken: true,
  });

  //constants
  //constants
  const LimitFilter = [
    {
      label: `${limitForQuerry}`,
      icone: IconeTypeDatas.DOWNFILLED,
      onChange: (value: string) => setlimitForQuerry(parseInt(value)),
      tabDatas: GlobalLimitDatas as {
        label: string;
        value: string;
      }[],
      selected: `${limitForQuerry}`,
    },
  ];

  useEffect(() => {
    // fetching recents blogs
    if (getCategry?.isPending) {
      getCategry.refetch();
    }

    // fetching recents blogs
    if (getRecentsBlogs.isPending) {
      getRecentsBlogs.refetch();
    }

    setupMenuSelected(MenuItemsKeys?.BLOGS);
  }, []);

  useEffect(() => {
    // update Cahed datas with Filters datas
    if (!getRecentsBlogs.isPending) {
      getRecentsBlogs.refetch();
    }
  }, [searchValue, limitForQuerry, pageFilter]);

  //log datas
  if (getCategry.isSuccess) {
    console.log(getCategry.data.items);
  }
  //log datas
  if (getRecentsBlogs.isSuccess) {
    console.log(getRecentsBlogs.data);
  }

  return (
    <main className='w-full min-h-[100svh] bg-brand-accent-50 dark:bg-[#1C1234]'>
      <NoAuthNavBar />

      {/* Blog Section */}
      <section
        id='blog'
        className='py-20 w-full flex items-center justify-center dark:bg-brand-accent-600/20'
      >
        <div className='w-full flex relative pt-12 flex-col gap-8 px-4 smd:px-10 xl:px-0 xl:w-[80%] max-w-[1300px] '>
          <div className='text-start flex flex-col items-center justify-center gap-7 md:gap-10'>
            <motion.div
              initial={'hidden'}
              animate={'visible'}
              variants={{
                hidden: {
                  opacity: 0,
                },
                visible: {
                  opacity: 1,
                  transition: {
                    delay: 1.5,
                    duration: 1,
                    type: 'keyframes',
                  },
                },
              }}
              className='w-fit flex items-center justify-center bg-gradient-to-r from-brand-primary-300/50 to-brand-accent-300/20 dark:from-brand-primary-600/40 dark:to-brand-accent-500/20 hover:opacity-90 text-brand-primary-100 px-3 py-2 rounded-[40px] gap-1'
            >
              <MessageSquareQuote className='min-w-5 w-5 min-h-5 h-5 text-brand-accent-400 dark:text-brand-primary-200' />
              <span className='w-full font-PopRegular text-brand-accent-400 dark:text-brand-primary-200 text-[13px]'>
                Blog
              </span>
            </motion.div>

            <p className='text-[18px] text-gray-600 dark:text-gray-300 max-w-3xl text-center font-PopRegular'>
              {`Découvrez nos articles autour de l’actualité, des réflexions et des sujets de société. Un espace pour lire, apprendre et partager vos idées.`}
            </p>

            {/* Filter Section */}
            <section className='w-full h-fit  flex flex-col gap-7 md:gap-8 items-center justify-center '>
              <div className='w-full md:max-w-[65%] lg:max-w-[45%] flex items-center gap-2 '>
                <div className='w-full '>
                  <SearchComponent
                    placeholder={'Search blog'}
                    onchange={(value: string) => setSearchValue(value)}
                  />
                </div>
                <div className='flex gap-2 w-fit items-center justify-center md:justify-end'>
                  {LimitFilter?.map((item, index) => (
                    <CustomDropDown
                      key={`${item.label}_${index}`}
                      label={item.label}
                      icone={item.icone}
                      onSelect={item.onChange}
                      DataTable={item.tabDatas}
                      selected={item.selected}
                    />
                  ))}
                </div>
              </div>

              <div className=' absolute top-52 w-[250px] h-[250px] md:w-[300px] md:h-[250px] bg-gradient-to-br from-brand-accent-800 to-brand-primary-600 blur-3xl opacity-20 rounded-full pointer-events-none' />
              <div className=' absolute bottom-48  w-[250px] h-[250px] md:w-[300px] md:h-[250px] bg-gradient-to-br from-brand-accent-800 to-brand-primary-600 blur-3xl opacity-20 rounded-full pointer-events-none' />
            </section>
          </div>

          {/* Blogs */}
          <>
            {getRecentsBlogs?.isPending ||
            getRecentsBlogs?.isError ||
            !getRecentsBlogs?.data ||
            getRecentsBlogs?.isFetching ? (
              <div className='w-full pt-10 md:pt-12 grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
                {LoaderBlogstab?.map((item, index) => (
                  <BlogLoader key={`${item}_${index}`} />
                ))}
              </div>
            ) : (
              <>
                {getRecentsBlogs?.data?.items?.length < 1 ? (
                  <div className='w-full h-fit py-3 flex flex-col gap-4 justify-center items-center'>
                    {/* Noblog founded */}
                    <div className='relative flex items-center justify-center w-full h-[350px] smd:max-w-[350px] xl:h-[400px] xl:max-w-[440px] txl:h-[450px] rounded-[5px]'>
                      <Image
                        src={'/images/Blogs.svg'}
                        alt={'Jeanine banza not found Blogs image'}
                        fill
                        className='rounded-[5px] w-full h-full object-cover'
                        priority={false}
                      />
                    </div>
                    <span className='w-full text-center text-[15px] font-PopLight text-brand-neutral-600 dark:text-brand-neutral-200'>
                      Aucun Blog trouvé
                    </span>
                  </div>
                ) : (
                  <div className='w-full pt-10 md:pt-12 grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
                    {getRecentsBlogs?.data?.items?.map((blog, index) => (
                      <BlogCard
                        key={`${index}_${blog?._id}`}
                        blog={blog}
                        wihtBackground
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </>
          {/* Pagination */}
          <div className='w-full min-h-fit h-full flex flex-col mlg:flex-row items-center '>
            <motion.div
              initial={'hidden'}
              whileInView={'visible'}
              variants={{
                hidden: {
                  y: 40,
                  opacity: 0,
                },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: {
                    duration: 1,
                    type: 'keyframes',
                  },
                },
              }}
              viewport={{ once: true }}
              className='w-full font-PopLight grid grid-cols-1 place-content-start place-items-start gap-7 md:gap-8'
            >
              <div className='w-full flex justify-end items-center '>
                {getRecentsBlogs?.data && (
                  <Pagination
                    totalPages={getRecentsBlogs?.data?.pagination?.totalPages}
                    SelectedPage={getRecentsBlogs?.data?.pagination?.page}
                    onSelectPage={(page) => setPageFilter(page)}
                  />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section Footer */}
      <FooterComponent />
    </main>
  );
};
export default Blogs;
