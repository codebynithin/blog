import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAllPostIds, getPostData } from '@/utils/posts';
import { GetStaticProps, GetStaticPaths } from 'next';
import Image from 'next/image';
import Meta from '@/components/Meta';

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = getAllPostIds();
  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const postData = await getPostData(params?.id as string);
  return {
    props: {
      postData,
    },
  };
};

type PostData = {
  id: any;
  title: string;
  date: string;
  contentHtml: string;
};

const Post = ({ postData }: { postData: PostData }) => {
  return (
    <div className="flex flex-column min-h-screen">
      <Meta title={postData.title} description={postData.title} />
      <Header />
      <main className="flex-grow-1 p-4">
        <article>
          <Image
            src={`/images/banner/${postData.id}.png`}
            alt={postData.title}
            width={1000}
            height={400}
            layout="responsive"
          />
          <h1 className="text-4xl font-bold mb-2">{postData.title}</h1>
          <div className="text-color-secondary mb-4">{postData.date}</div>
          <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default Post;
