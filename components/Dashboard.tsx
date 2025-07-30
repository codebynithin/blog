import { useState, useEffect } from 'react';
import PostForm from './PostForm';
import { Button } from 'primereact/button';
import { Tooltip } from 'primereact/tooltip';

interface Post {
  id: string;
  title: string;
  date: string;
  content?: string;
}

const Dashboard = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const fetchPosts = async () => {
    const response = await fetch('/api/posts');
    const data = await response.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAddPost = () => {
    setSelectedPost(null);
    setIsFormOpen(true);
  };

  const handleEditPost = (post: Post) => {
    setSelectedPost(post);
    setIsFormOpen(true);
  };

  const handleDeletePost = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      fetchPosts();
    }
  };

  const handleSavePost = async (postData: any) => {
    const method = postData.id ? 'PUT' : 'POST';
    const url = postData.id ? `/api/posts/${postData.id}` : '/api/posts';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(postData),
    });

    setIsFormOpen(false);
    fetchPosts();
  };

  return (
    <div>
      <div className="w-full flex justify-content-between align-items-center">
        <span className="text-2xl font-light text-gray-800">Dashboard</span>
        <Button
          icon="pi pi-plus"
          rounded
          severity="success"
          tooltip="Add Post"
          tooltipOptions={{ position: 'left' }}
          onClick={handleAddPost}
        />
      </div>
      <hr className="border-50 my-3" />
      <div>
        <div className="text-xl font-light text-gray-800 mb-4">Manage Posts</div>
        <ul className="p-0">
          {posts.map((post) => (
            <li
              key={post.id}
              className="border px-4 py-2 mb-2 rounded-lg flex justify-content-between align-items-center"
            >
              <div>
                <div className="text-lg font-light text-gray-800">{post.title}</div>
                <p className="text-gray-500 text-sm">{post.date}</p>
              </div>
              <div className="flex gap-3">
                <Button
                  icon="pi pi-pencil"
                  rounded
                  severity="warning"
                  tooltip="Edit Post"
                  tooltipOptions={{ position: 'left' }}
                  onClick={() => handleEditPost(post)}
                ></Button>
                <Button
                  icon="pi pi-trash"
                  rounded
                  severity="danger"
                  tooltip="Delete Post"
                  tooltipOptions={{ position: 'left' }}
                  onClick={() => handleDeletePost(post.id)}
                ></Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {isFormOpen && (
        <PostForm
          post={selectedPost}
          onSave={handleSavePost}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
