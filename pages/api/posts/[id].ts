import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { IncomingForm } from 'formidable';

const postsDirectory = path.join(process.cwd(), 'posts');
const publicDirectory = path.join(process.cwd(), 'public');

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const filePath = path.join(postsDirectory, `${id}.md`);

  if (req.method === 'GET') {
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const matterResult = matter(fileContents);
      res.status(200).json({
        id,
        ...matterResult.data,
        content: matterResult.content,
      });
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } else if (req.method === 'DELETE') {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      res.status(200).json({ message: 'Post deleted successfully' });
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  } else if (req.method === 'PUT') {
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

      const fileContents = fs.readFileSync(filePath, 'utf8');
      const matterResult = matter(fileContents);
      const date = matterResult.data.date;

      const fileContent = `---
title: '${title}'
date: '${date}'
---

${content}`;

      if (fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, fileContent);

        if (image) {
          const imageFile = Array.isArray(image) ? image[0] : image;
          const bannerPath = path.join(publicDirectory, 'images', 'banner', `${id}.png`);
          const thumbPath = path.join(publicDirectory, 'images', 'thumb', `${id}.png`);

          fs.mkdirSync(path.dirname(bannerPath), { recursive: true });
          fs.mkdirSync(path.dirname(thumbPath), { recursive: true });

          fs.copyFileSync(imageFile.filepath, bannerPath);
          fs.copyFileSync(imageFile.filepath, thumbPath);
          fs.unlinkSync(imageFile.filepath);
        }

        res.status(200).json({ message: 'Post updated successfully' });
      } else {
        res.status(404).json({ message: 'Post not found' });
      }
    });
  } else {
    res.setHeader('Allow', ['GET', 'DELETE', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
