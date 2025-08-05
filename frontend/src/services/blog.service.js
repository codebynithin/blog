import { apiFetch } from './http';
import authService from './auth.service';

async function getBlogs() {
  const response = await apiFetch('blog', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });
  const res = await response.json();

  if (!response.ok) {
    throw new Error(res.message || 'Something went wrong');
  }

  return res;
}

async function getBlogById(id) {
  const response = await apiFetch(`blog/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });
  const res = await response.json();

  if (!response.ok) {
    throw new Error(res.message || 'Something went wrong');
  }

  return res;
}

async function createBlog(data) {
  const user = authService.getUser();
  data.author = { id: user.id, name: user.name };
  const response = await apiFetch(`blog`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
  const res = await response.json();

  if (!response.ok) {
    throw new Error(res.message || 'Something went wrong');
  }

  return res;
}

async function updateBlog(id, data) {
  const response = await apiFetch(`blog/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
  const res = await response.json();

  if (!response.ok) {
    throw new Error(res.message || 'Something went wrong');
  }

  return res;
}

async function deleteBlog(id) {
  const response = await apiFetch(`blog/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });
  const res = await response.json();

  if (!response.ok) {
    throw new Error(res.message || 'Something went wrong');
  }

  return res;
}

const blogService = {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
};

export default blogService;
