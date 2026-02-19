/* eslint-env node */
import express from 'express';
import * as fs from 'fs';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const COMMENTS_PATH = path.join(__dirname, 'src', 'components', 'nestcomment', 'comments.json');

function readComments() {
  const raw = fs.readFileSync(COMMENTS_PATH, 'utf8');
  return JSON.parse(raw);
}

function writeComments(obj) {
  fs.writeFileSync(COMMENTS_PATH, JSON.stringify(obj, null, 2), 'utf8');
}

function addReplyToNodes(list, parentId, reply) {
  return list.map((node) => {
    if (node.id === parentId) {
      const children = node.children ? node.children.slice() : [];
      children.push(reply);
      return { ...node, children };
    }
    if (node.children) {
      return { ...node, children: addReplyToNodes(node.children, parentId, reply) };
    }
    return node;
  });
}

app.post('/api/reply', (req, res) => {
  const body = req.body || {};
  console.log('POST /api/reply headers:', req.headers);
  console.log('POST /api/reply body:', body);
  const parentId = body.parentId;
  const text = body.text;
  if (!parentId || !text || !String(text).trim()) {
    return res.status(400).json({ error: 'parentId and non-empty text required' });
  }

  try {
    const data = readComments();
    const comments = data.comments || [];

    const newReply = {
      id: Date.now().toString(),
      author: 'وزارة الداخلية و الجماعات المحلية',
      content: text,
      colordegree: '#1886e7dd', 
      image: "https://picsum.photos/id/237/200/301",
      degree: '0',
      children: [],
    };

    const updated = addReplyToNodes(comments, parentId, newReply);
    const out = { ...data, comments: updated };
    writeComments(out);

    return res.json({ success: true, comments: out.comments });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to update comments' });
  }
});

const port = globalThis.process?.env?.PORT || 4000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
