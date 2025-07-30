import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getSortedPostsData } from '@/utils/posts';

const postsDirectory = path.join(process.cwd(), 'posts');

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const allPostsData = getSortedPostsData();
    res.status(200).json(allPostsData);
  } else if (req.method === 'POST') {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const date = new Date().toISOString().split('T')[0];
    const id = title.toLowerCase().replace(/\s+/g, '-');
    const filePath = path.join(postsDirectory, `${id}.md`);

    const fileContent = `---
title: '${title}'
date: '${date}'
---

${content}`;

    fs.writeFileSync(filePath, fileContent);

    res.status(201).json({ message: 'Post created successfully', id });
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
