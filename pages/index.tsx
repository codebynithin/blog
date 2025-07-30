import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSortedPostsData } from '@/utils/posts';
import Head from 'next/head';
import Link from 'next/link';
import { Card } from 'primereact/card';
import { useRouter } from 'next/router';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

type PostData = {
  id: string;
  date: string;
  title: string;
  contentHtml: string;
};

const HomePage = ({ allPostsData }: { allPostsData: PostData[] }) => {
  const router = useRouter();

  return (
    <div className="flex flex-column min-h-screen">
      <Head>
        <title>Blog by Nithin</title>
        <meta name="description" content="Blog by Nithin" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
      </Head>
      <Header />
      <main className="flex-grow-1 p-4">
        <div className="w-full grid align-items-start justify-content-start">
          {allPostsData.map(({ id, date, title, contentHtml }) => {
            const cardTitle = <div className="text-xl font-light text-blue-800 p-3">{title}</div>;
            const cardSubTitle = <div className="text-sm font-light px-3 pb-3">{date}</div>;
            const cardHeader = <img src={`/images/${id}.png`} alt={title} className="w-full" />;

            return (
              <div key={id} className="col-4">
                <Card
                  title={cardTitle}
                  subTitle={cardSubTitle}
                  header={cardHeader}
                  unstyled={true}
                  className="border-1 border-300 border-round cursor-pointer overflow-hidden hover:bg-gray-50"
                  onClick={() => router.push(`/posts/${id}`)}
                >
                  <p dangerouslySetInnerHTML={{ __html: contentHtml }} />
                </Card>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
