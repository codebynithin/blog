import { Button } from 'primereact/button';
import { useState, useEffect } from 'react';

interface PostFormProps {
  post?: {
    id: string;
    title: string;
    content?: string;
    date: string;
  } | null;
  onSave: (post: any) => void;
  onClose: () => void;
}

const PostForm = ({ post, onSave, onClose }: PostFormProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<File | null>(null);

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content || '');
    } else {
      setTitle('');
      setContent('');
    }
  }, [post]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (post?.id) {
      formData.append('id', post.id);
    }
    if (image) {
      formData.append('image', image);
    }
    onSave(formData);
  };

  return (
    <div className="inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white px-4 py-2 rounded-lg shadow-lg w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-4 text-blue-800">
          {post ? 'Edit Post' : 'Add New Post'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-blue-900 mb-2" htmlFor="title">
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block text-blue-700 mb-2" htmlFor="image">
              Image
            </label>
            <Button
              icon="pi pi-upload"
              label="Upload Image"
              disabled={!title}
              onClick={() => document.getElementById('image')?.click()}
            />
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
              className="w-full p-2 border rounded-lg hidden"
            />
          </div>
          <div className="mb-4">
            <label className="block text-blue-700 mb-2" htmlFor="content">
              Content (Markdown)
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              rows={10}
            />
          </div>
          <div className="flex justify-content-end gap-2">
            <Button label="Cancel" icon="pi pi-times" className="mb-4" outlined onClick={onClose} />
            <Button type="submit" label="Save" icon="pi pi-check" className="mb-4" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostForm;
