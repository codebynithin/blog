import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

const postsDirectory = path.join(process.cwd(), 'posts');

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const filePath = path.join(postsDirectory, `${id}.md`);

  if (req.method === 'DELETE') {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      res.status(200).json({ message: 'Post deleted successfully' });
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } else if (req.method === 'PUT') {
    const { title, content, date } = req.body;

    if (!title || !content || !date) {
      return res.status(400).json({ message: 'Title, content, and date are required' });
    }

    const fileContent = `---
title: '${title}'
date: '${date}'
---

${content}`;

    if (fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, fileContent);
      res.status(200).json({ message: 'Post updated successfully' });
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } else {
    res.setHeader('Allow', ['DELETE', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
