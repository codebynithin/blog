import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSortedPostsData } from '@/utils/posts';
import Link from 'next/link';
import { Card } from 'primereact/card';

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
};

const HomePage = ({ allPostsData }: { allPostsData: PostData[] }) => {
  return (
    <div className="flex flex-column min-h-screen">
      <Header />
      <main className="flex-grow-1 p-4">
        <div className="w-full flex justify-content-between align-items-center">
          <span className="text-2xl font-light text-gray-800">Dashboard</span>
        </div>
        <hr className="border-50 my-3" />
        <div>
          {allPostsData.map(({ id, date, title }) => {
            const cardTitle = (
              <Link
                href={`/posts/${id}`}
                className="text-2xl font-semibold text-primary no-underline hover:underline"
              >
                {title}
              </Link>
            );
            return (
              <div key={id} className="mb-4">
                <Card title={cardTitle} subTitle={date} />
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
