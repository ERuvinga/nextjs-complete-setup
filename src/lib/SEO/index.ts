//Types
import { OptimizedBlogDatasTypes } from '@/utils/customsTypes/blog/blogs.type';
// import { OptimizedBookDatasTypes } from '@/utils/customsTypes/Stats/stats.type';

const getAllOptimizedBooks = async () => {
  try {
    const response: OptimizedBlogDatasTypes[] = await (
      await fetch(
        `${process.env.NEXT_PUBLIC_API_LINK}${process.env.NEXT_PUBLIC_GET_OPTIMIZED_BOOKS}`,
        {
          headers: {
            Accept: 'application/json',
            'Content-type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${''}`,
          },
        }
      )
    ).json();

    // return
    return response;
  } catch (error) {
    console.log(error);
    return null;
  }
};
const getOptimizedBook = async (idBook: string) => {
  try {
    const response: OptimizedBlogDatasTypes = await (
      await fetch(
        `${process.env.NEXT_PUBLIC_API_LINK}${process.env.NEXT_PUBLIC_GET_OPTIMIZED_BOOK}${idBook}`,
        {
          headers: {
            Accept: 'application/json',
            'Content-type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${''}`,
          },
        }
      )
    ).json();

    console.log(response);
    // return
    return response;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getAllOptimizedBlogs = async () => {
  try {
    const response: OptimizedBlogDatasTypes[] = await (
      await fetch(
        `${process.env.NEXT_PUBLIC_API_LINK}${process.env.NEXT_PUBLIC_GET_OPTIMIZED_BLOGS}`,
        {
          headers: {
            Accept: 'application/json',
            'Content-type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${''}`,
          },
        }
      )
    ).json();

    // return
    return response;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getOptimizedBlog = async (idBlog: string) => {
  try {
    const response: OptimizedBlogDatasTypes = await (
      await fetch(
        `${process.env.NEXT_PUBLIC_API_LINK}${process.env.NEXT_PUBLIC_GET_OPTIMIZED_BLOG}${idBlog}`,
        {
          headers: {
            Accept: 'application/json',
            'Content-type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${''}`,
          },
        }
      )
    ).json();

    console.log(response);
    // return
    return response;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export {
  getAllOptimizedBooks,
  getOptimizedBook,
  getAllOptimizedBlogs,
  getOptimizedBlog,
};
