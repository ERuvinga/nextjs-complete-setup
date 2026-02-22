//Detail Blog page

//import DetailDepartmentUI from '@/components/DynamicsUI/DetailDepartment';
import DetailBlog from '@/components/SeoPages/DetailBlog';
import { getOptimizedBlog } from '@/lib/SEO'; //function to Get informations of Blog
import { Metadata } from 'next';

//types
interface PageProps {
  params: Promise<{ id: string }>;
}

// generate metaDatas
export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { id } = await props.params;

  // get Blog informations
  const Blog = await getOptimizedBlog(id);

  if (Blog) {
    return {
      title: `Blog | ${Blog?.title}`,
      description: `${Blog?.description}`,
      keywords: ['Jeanine Banza', 'Blog', 'Article'],
      metadataBase: new URL(`https://jeanine-banza.online/Blogs/${id}`),
      openGraph: {
        title: `Blog | ${Blog?.title}`,
        description: `${Blog?.description}`,
        url: `https://jeanine-banza.online/Blogs/${id}`,
        siteName: 'jeanine Banza',
        images: [
          {
            url: `${
              Blog?.coverImage?.secureCloudUrl
                ? Blog?.coverImage?.secureCloudUrl
                : '/logo.png'
            }`,
            width: 1200,
            height: 630,
            alt: 'Cover Blog Image',
          },
        ],
        locale: 'fr_FR',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: `Blog | ${Blog?.title}`,
        description: `${Blog?.description}`,
        images: [
          {
            url: `${
              Blog?.coverImage?.secureCloudUrl
                ? Blog?.coverImage?.secureCloudUrl
                : '/logo.png'
            }`,
            width: 1200,
            height: 630,
            alt: 'Cover Blog Image',
          },
        ],
        creator: '@Laka_Africa',
      },
      alternates: {
        canonical: `https://jeanine-banza.online/Blogs/${id}`,
      },
    };
  } else {
    return {
      title: `ERROR::BLOG NOT FOUND`,
      description: `Detail Blog Error`,
    };
  }
}

async function BlogDetailPage(props: PageProps) {
  const { id } = await props.params;
  console.log(id);
  return <DetailBlog id={id} />;
}
export default BlogDetailPage;
