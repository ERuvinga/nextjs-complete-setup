export const dynamic = 'force-dynamic';

// route setup a SEO of Application
import { getAllOptimizedBlogs } from '@/lib/SEO'; // get Datas for SEO

export async function GET() {
  const baseUrl = 'https://declicagency.fr/';
  const GeneralsPages = [
    '',
    'Auth/SignUp',
    'Auth/SignIn',
    'Demo',
    'Blogs',
    'About',
  ];
  //const Books = await getAllOptimizedBooks();
  const Blogs = await getAllOptimizedBlogs();

  const PagesForSEO = `${GeneralsPages.map((value) => {
    return `
          <url>
            <loc>${baseUrl}${value}</loc>
<changefreq>monthly</changefreq>

 <priority>${value == '' ? 1.0 : 0.8}</priority>
          </url>
        `;
  }).join('')}`;

  // Book mapping
  // const BookSeo = `${Books?.map((book) => {
  //   return `
  //           <url>
  //             <loc>https://jeanine-banza.online/Books/${book?._id}</loc>
  //     <lastmod>${
  //       book?.updatedAt
  //         ? book?.updatedAt?.split('T')[0]
  //         : book?.createdAt?.split('T')[0]
  //         ? book?.createdAt?.split('T')[0]
  //         : ''
  //     }</lastmod>
  // <changefreq>weekly</changefreq>

  //  <priority>0.7</priority>
  //           </url>
  //         `;
  // }).join('')}`;

  // Blogs mapping
  const BlogSeo = `${Blogs?.map((blog) => {
    return `
            <url>
              <loc>${baseUrl}/Blogs/${blog?._id}</loc>
      <lastmod>${
        blog?.updatedAt
          ? blog?.updatedAt?.split('T')[0]
          : blog?.createdAt?.split('T')[0]
          ? blog?.createdAt?.split('T')[0]
          : ''
      }</lastmod>
  <changefreq>weekly</changefreq>

   <priority>0.7</priority>
            </url>
          `;
  }).join('')}`;

  // generate site mape datas with datas Founded
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${PagesForSEO}
 ${BlogSeo}
  </urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
