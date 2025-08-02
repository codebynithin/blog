import Head from 'next/head';

const Meta = ({ title, description }: { title: string; description: string }) => (
  <Head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" href="/favicon.png" />
  </Head>
);

export default Meta;
