'use client';
import { Clock } from 'lucide-react';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

//customs components
import NoAuthNavBar from '@/components/Navbar/NoAuth';
import { BlogCard } from '@/components/BlogCard';
import FooterComponent from '@/components/Footer';

//atoms and States
import { useSetAtom } from 'jotai';
import { ItemInMenuSelected } from '@/states/Global';

//Loaders Components
import BlogLoader from '@/components/Loaders/Blog';

//Customs Hooks
import useCustomQuery from '@/hooks/useFetch';

//controllers
import parseQueryFilters from '@/controller/filter';

//Types
import {
  MenuItemsKeys,
  paginationdatasType,
  QuerriesKeys,
} from '@/utils/constants/Types';
import {
  _getBlogs,
  _getDetailBlog,
} from '@/controller/querry/blogs/blogs.service';
import { blogDatasTypes } from '@/utils/customsTypes/blog/blogs.type';
import Image from 'next/image';
import Dot from '@/components/Dot';
import useDate from '@/hooks/useDate';
import { Skeleton } from '@/components/ui/skeleton';

interface detailInformation {
  id: string;
}

const DetailBlog = ({ id }: detailInformation) => {
  //const
  const LoaderSimilareBlogtab = [1, 2, 3];

  //states and atoms
  const setupMenuSelected = useSetAtom(ItemInMenuSelected);

  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);
  const querryClient = useQueryClient();

  // querry who get a blog
  const getDetailBlog = query.typedCustomQuery<{
    item: blogDatasTypes;
    pagination: paginationdatasType;
  }>({
    key: QuerriesKeys.DET_BLOGS,
    endPoint: `${process.env.NEXT_PUBLIC_GET_BLOG}${id}`,
    _handleQuerry: _getDetailBlog,
    withoutToken: true,
  });

  // querry who get a blogs with category of blog selected
  const getSimilaresBlogs = query.typedCustomQuery<{
    items: blogDatasTypes[];
    pagination: paginationdatasType;
  }>({
    key: QuerriesKeys.SIMILARES_BLOGS,
    endPoint: `${process.env.NEXT_PUBLIC_GET_BLOGS}${parseQueryFilters({
      limit: 3,
      page: 1,
      categoryId: getDetailBlog?.data?.item?.category?._id,
    })}`,
    _handleQuerry: _getBlogs,
    withoutToken: true,
  });

  // To Clear cached datas
  const QuitDetailBlogPage = () => {
    //1. Detail Page datas
    querryClient.resetQueries({
      queryKey: [QuerriesKeys.DET_BLOGS],
      exact: true,
    });

    //2. Detail Blogs
    querryClient.resetQueries({
      queryKey: [QuerriesKeys.SIMILARES_BLOGS],
      exact: true,
    });

    // //3. Members wiew datas
    // querryClient.resetQueries({
    //   queryKey: [QuerriesKeys.DETAIL_DEPART_MEMBERS],
    //   exact: true,
    // });

    // //4. Announcements wiew datas
    // querryClient.resetQueries({
    //   queryKey: [QuerriesKeys.DEPARTMENT_ANNOUNCEMENTS],
    //   exact: true,
    // });
  };

  useEffect(() => {
    // fetching Blogs Detail information
    getDetailBlog.refetch();

    setupMenuSelected(MenuItemsKeys?.BLOGS);
    return QuitDetailBlogPage; // function called when to unMounted this Page
  }, []);

  // get Similare Boks By categorie
  useEffect(() => {
    // fetching similares blog by Categorie ID, if infrmations of Blog is Fetched
    if (getDetailBlog?.data) {
      getSimilaresBlogs.refetch();
    }
  }, [getDetailBlog?.data?.item]);

  //log datas
  if (getDetailBlog.isSuccess) {
    console.log(getDetailBlog.data.item);
  }
  //log datas
  if (getSimilaresBlogs.isSuccess) {
    console.log(getSimilaresBlogs.data);
  }

  //Component

  const BlogDetailView = () => {
    // Simu data (à remplacer par fetch depuis ton API JB)
    const blog = {
      title:
        'Développer une API REST avec Node.js et la gestion des Requettes Api multiple',
      description:
        'Découvrez comment créer une API REST avec Node.js et Express, Node.js est une plateforme JavaScript côté serveur, idéale pour développer des APIs rapides et scalables.',
      coverImage: {
        secureCloudUrl:
          'https://res.cloudinary.com/dvnprk8f8/image/upload/v1759330262/jeanine_banza/kp55uv8hxhkbco5bmczy.jpg',
      },
      creator: {
        firstName: 'Elie',
        lastName: 'Ruvinga',
      },
      timeToReading: 8,
      createdAt: '2025-07-14T11:53:38.417Z',
      content: `
      <h2 class="text-2xl font-bold mt-6 mb-2">Introduction</h2>
      <p>Node.js est une plateforme JavaScript côté serveur, idéale pour développer des APIs rapides et scalables.</p>
      <h2 class="text-2xl font-bold mt-6 mb-2">Mise en place</h2>
      <p>Installez Node.js et Express pour commencer à coder votre API REST.</p>
    `,
    };

    // Date Blog
    const CreateAtDate = useDate(
      getDetailBlog?.data?.item?.createdAt
        ? getDetailBlog?.data?.item?.createdAt
        : `${new Date()}`
    );

    return (
      <>
        {getDetailBlog?.isPending ||
        getDetailBlog?.isError ||
        !getDetailBlog?.data ||
        getDetailBlog?.isFetching ? (
          <div className='w-full flex flex-col border'>
            {/* Content */}
            <div className='w-full h-full flex py-4 flex-col gap-3 items-start justify-between'>
              <Skeleton className=' w-[80%] rounded-[60px] flex h-[40px] bg-brand-primary-300/40' />
              <Skeleton className=' w-[60%] rounded-[60px] flex h-[40px] bg-brand-primary-300/40' />
            </div>

            {/* Content */}
            <div className='w-full h-full flex py-4 flex-col gap-3 items-start justify-between'>
              <Skeleton className=' w-[40px] rounded-[60px] flex h-[40px] bg-brand-primary-300/40' />
              <Skeleton className=' w-[70%] rounded-[60px] flex h-[40px] bg-brand-primary-300/40' />
            </div>

            {/* Cover */}
            <div className='w-full h-[300px] xl:h-[320px] txl:h-[300px] min-h-[300px] xl:min-h-[320px] txl:min-h-[300px]'>
              <Skeleton className='flex h-full w-full rounded-[10px]  bg-brand-primary-300/30' />
            </div>

            {/* Content */}
            <div className='w-full h-full flex py-4 flex-col gap-3 items-start justify-between'>
              <Skeleton className=' w-[40px] rounded-[60px] flex h-[40px] bg-brand-primary-300/40' />
              <Skeleton className=' w-[70%] rounded-[60px] flex h-[40px] bg-brand-primary-300/40' />
            </div>
          </div>
        ) : (
          <div className='w-full flex flex-col gap-6 md:gap-8'>
            {/* Hero Section */}
            <h1 className='text-3xl lg:text-4xl font-PopRegular '>
              {blog.title}
            </h1>
            <p className='text-[14px] smd:text-[16px] font-PopLight max-w-3xl text-brand-primary-950 dark:text-brand-primary-50'>
              {blog.description}
            </p>

            <div className='w-full pt-6 md:pt-8 border-t border-t-brand-neutral-400/20 dark:border-t-brand-neutral-100/10 flex items-center justify-between'>
              <div className='flex items-center w-fit px-4 py-2 rounded-md font-PopRegular text-[12px] bg-brand-primary-100/50 text-brand-primary-600 dark:bg-brand-primary-400/20 dark:text-brand-primary-400'>
                <span>
                  {getDetailBlog.data?.item?.category?.designation?.toUpperCase()}
                </span>
              </div>
            </div>

            <div className='relative w-full h-[300px] tmd:h-[500px] rounded-[10px] overflow-hidden border-2 border-brand-neutral-100 dark:border-brand-accent-300/20'>
              <Image
                // src={getDetailBlog?.data?.item?.coverImage?.secureCloudUrl}
                src={
                  'https://res.cloudinary.com/dvnprk8f8/image/upload/v1759330262/jeanine_banza/kp55uv8hxhkbco5bmczy.jpg'
                }
                alt={getDetailBlog.data?.item?.title}
                fill
                className='object-cover'
                priority
              />
              <div className='absolute left-0 bottom-0 bg-brand-neutral-950/40 backdrop-blur-md flex flex-col justify-end p-6 md:p-14 h-fit '>
                <span className='font-popMedium text-[20px] md:text-[33px] text-brand-neutral-50 exl:min-h-fit max-w-[90%] xl:max-w-[80%] line-clamp-2'>
                  {getDetailBlog.data?.item?.title}
                </span>

                {/* Meta infos */}
                <div className='flex w-full items-center gap-3 sm:gap-6 mt-4 text-sm text-gray-200 flex-wrap sm:flex-nowrap'>
                  <span className='min-w-fit flex items-center gap-1'>
                    <Clock size={16} className='text-brand-primary-100' />
                    <span className='font-PopLight text-[14px] text-brand-primary-200'>
                      {blog.timeToReading} min de lecture
                    </span>
                  </span>
                  <Dot />
                  <span className='min-w-fit flex items-center gap-2'>
                    <span className='font-PopMedium text-[13px] text-brand-accent-50'>
                      Publié
                    </span>
                    <span className='font-PopLight text-[14px] text-brand-accent-50'>
                      {CreateAtDate?.getFormateAllDate()}
                    </span>
                  </span>
                  <div className='w-full flex border-t border-t-brand-accent-200' />
                </div>
              </div>
            </div>

            {/* Content Section */}
            <article
              className='prose prose-lg mt-10 max-w-none'
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>
        )}
      </>
    );
  };

  return (
    <main className='w-full min-h-[100svh] bg-brand-accent-50 dark:bg-[#1C1234]'>
      <NoAuthNavBar />

      {/* Detail Blog Section */}
      <section
        id='detail_blog'
        className='py-20 w-full flex items-center justify-center dark:bg-brand-accent-600/20'
      >
        <div className='w-full flex items-center relative pt-12 flex-col gap-8 px-4 smd:px-10 xl:px-0'>
          <div className='text-start flex flex-col items-center justify-center gap-7 md:gap-10'>
            {/* Blog Detail Informations */}
            <section className='w-full h-fit  flex flex-col gap-7 md:gap-8 items-center justify-center xl:w-[80%] max-w-[950px] '>
              <BlogDetailView />
              <div className=' absolute top-52 w-[250px] h-[250px] md:w-[300px] md:h-[250px] bg-gradient-to-br from-brand-accent-800 to-brand-primary-600 blur-3xl opacity-20 rounded-full pointer-events-none' />
              <div className=' absolute bottom-48  w-[250px] h-[250px] md:w-[300px] md:h-[250px] bg-gradient-to-br from-brand-accent-800 to-brand-primary-600 blur-3xl opacity-20 rounded-full pointer-events-none' />
            </section>
          </div>

          {/* similare Blog datas */}
          <div className='w-full flex flex-col gap-8 pt-10 md:pt-12 xl:w-[80%] max-w-[1300px] '>
            <p className='text-[30px] text-gray-600 dark:text-gray-300 max-w-3xl text-start font-PopBold'>
              {`Articles similaires`}
            </p>
            <>
              {getSimilaresBlogs?.isPending ||
              getSimilaresBlogs?.isError ||
              !getSimilaresBlogs?.data ||
              getSimilaresBlogs?.isFetching ? (
                <div className='w-full grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
                  {LoaderSimilareBlogtab?.map((item, index) => (
                    <BlogLoader key={`${item}_${index}`} />
                  ))}
                </div>
              ) : (
                <>
                  {getSimilaresBlogs?.data?.items?.length < 1 ? (
                    <div className='w-full h-fit flex flex-col gap-3 justify-center items-center'>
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
                    <div className='w-full grid gap-5 sm:gap-9 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
                      {getSimilaresBlogs?.data?.items?.map((blog, index) => (
                        <BlogCard key={`${index}_${blog?._id}`} blog={blog} />
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          </div>
        </div>
      </section>

      {/* Section Footer */}
      <FooterComponent />
    </main>
  );
};
export default DetailBlog;
