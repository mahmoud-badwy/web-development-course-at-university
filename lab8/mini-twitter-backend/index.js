const express = require("express");
const app = express();


app.use(express.json());

let nextPostId = 1;
let posts = [

];


function formatPost(post) {
  return {
    id: post.id,
    name: post.name,
    content: post.content
  };
}


app.get("/posts", (req, res) => {
  res.status(200).json(posts.map(formatPost));
});


app.get("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(200).json(formatPost(post));
});


app.post("/posts", (req, res) => {
  const name = req.body.name ?? req.body.title ?? "";
  const content = req.body.content ?? "";

  const newPost = {
    id: nextPostId++,
    name,
    content,
    comments: []
  };

  posts.push(newPost);
  console.log(`Adding this new post ${JSON.stringify(formatPost(newPost))}`);
  res.status(201).json(formatPost(newPost));
});


app.put("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (req.body.name !== undefined) {
    post.name = req.body.name;
  } else if (req.body.title !== undefined) {
    post.name = req.body.title;
  }

  if (req.body.content !== undefined) {
    post.content = req.body.content;
  }

  res.status(200).json(formatPost(post));
});

app.delete("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === postId);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts.splice(index, 1);
  res.status(200).json({ message: `Post ${postId} deleted` });
});


app.get("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(200).json(post.comments);
});


app.post("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const newComment = {
    comment: req.body.comment ?? ""
  };

  post.comments.push(newComment);
  res.status(201).json(newComment);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});