import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import PostForm from '@/components/PostForm';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Meta from '@/components/Meta';
import { Button } from 'primereact/button';

const EditPostPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [post, setPost] = useState(null);

  useEffect(() => {
    if (id) {
      const fetchPost = async () => {
        const response = await fetch(`/api/posts/${id}`);
        const data = await response.json();
        setPost(data);
      };
      fetchPost();
    }
  }, [id]);

  const handleSave = async (formData: FormData) => {
    await fetch(`/api/posts/${id}`, {
      method: 'PUT',
      body: formData,
    });
    router.push('/admin');
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div className="flex flex-column min-h-screen">
      <Meta title="Edit Post" description="Edit an existing blog post" />
      <Header />
      <main className="w-full p-4 flex-grow-1">
        <Button
          label="Back to Dashboard"
          icon="pi pi-arrow-left"
          className="mb-4"
          onClick={() => router.push('/admin')}
        />
        <PostForm post={post} onSave={handleSave} onClose={() => router.push('/admin')} />
      </main>
      <Footer />
    </div>
  );
};

export default EditPostPage;
