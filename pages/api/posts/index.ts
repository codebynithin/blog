import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';
import { getSortedPostsData } from '@/utils/posts';
import { IncomingForm } from 'formidable';

const postsDirectory = path.join(process.cwd(), 'posts');
const publicDirectory = path.join(process.cwd(), 'public');

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const allPostsData = await getSortedPostsData();
    res.status(200).json(allPostsData);
  } else if (req.method === 'POST') {
    const form = new IncomingForm();

    form.parse(req, (err, fields, files) => {
      if (err) {
        res.status(500).json({ message: 'Error parsing the form data' });
        return;
      }

      const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
      const content = Array.isArray(fields.content) ? fields.content[0] : fields.content;
      const image = files.image;

      if (!title || !content) {
        return res.status(400).json({ message: 'Title and content are required' });
      }

      if (!image) {
        return res.status(400).json({ message: 'Image is required' });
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

      const imageFile = Array.isArray(image) ? image[0] : image;
      const bannerPath = path.join(publicDirectory, 'images', 'banner', `${id}.png`);
      const thumbPath = path.join(publicDirectory, 'images', 'thumb', `${id}.png`);

      fs.mkdirSync(path.dirname(bannerPath), { recursive: true });
      fs.mkdirSync(path.dirname(thumbPath), { recursive: true });

      fs.copyFileSync(imageFile.filepath, bannerPath);
      fs.copyFileSync(imageFile.filepath, thumbPath);
      fs.unlinkSync(imageFile.filepath);

      res.status(201).json({ message: 'Post created successfully', id });
    });
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
