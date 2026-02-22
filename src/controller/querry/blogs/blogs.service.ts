// controller to Provide and Manager Query for Blogs datas
import { paginationdatasType } from '@/utils/constants/Types';
import { blogDatasTypes } from '@/utils/customsTypes/blog/blogs.type';
import axios from 'axios';

// get all blogs
const _getBlogs = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<{ items: blogDatasTypes[]; pagination: paginationdatasType }> =>
  axios
    .get(`${ApiLink}${endpoint}`, {
      headers: {
        Accept: 'application/json',
        'Content-type': 'application/json; charset=UTF-8',
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      return response.data;
    });

// get one blog
const _getDetailBlog = async (
  ApiLink: string,
  endpoint: string,
  token?: string
): Promise<{ item: blogDatasTypes; pagination: paginationdatasType }> =>
  axios
    .get(`${ApiLink}${endpoint}`, {
      headers: {
        Accept: 'application/json',
        'Content-type': 'application/json; charset=UTF-8',
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      return response.data;
    });

export { _getBlogs, _getDetailBlog };
