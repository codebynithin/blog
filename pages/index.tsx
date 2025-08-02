import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSortedPostsData } from '@/utils/posts';
import Meta from '@/components/Meta';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from 'primereact/card';
import { useRouter } from 'next/router';

export async function getStaticProps() {
  const allPostsData = await getSortedPostsData();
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
      <Meta title="Blog by Nithin" description="Blog by Nithin" />
      <Header />
      <main className="flex-grow-1 p-4">
        <div className="w-full grid align-items-start justify-content-start">
          {allPostsData.map(({ id, date, title, contentHtml }) => {
            const cardTitle = (
              <div className="flex align-items-center white-space-nowrap overflow-hidden text-xl font-light text-blue-800 px-3">
                {title}
              </div>
            );
            const cardSubTitle = (
              <div className="text-sm font-light text-gray-500 px-3 py-0">{date}</div>
            );
            const cardHeader = (
              <Image
                src={`/images/thumb/${id}.png`}
                alt={title}
                width={1600}
                height={900}
                layout="responsive"
              />
            );

            return (
              <div key={id} className="col-4">
                <Card
                  title={cardTitle}
                  subTitle={cardSubTitle}
                  header={cardHeader}
                  unstyled={true}
                  className="blog-wrapper border-1 border-300 border-round-xl cursor-pointer overflow-hidden hover:bg-gray-50"
                  onClick={() => router.push(`/posts/${id}`)}
                >
                  <div
                    className="prose p-3 overflow-hidden h-120"
                    dangerouslySetInnerHTML={{ __html: contentHtml }}
                  />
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
