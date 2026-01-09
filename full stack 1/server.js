const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/socialmedia");

app.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send(user);
});

app.post("/post", async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.send(post);
});

app.get("/posts", async (req, res) => {
  const posts = await Post.find().populate("user");
  res.send(posts);
});

app.post("/comment", async (req, res) => {
  const comment = new Comment(req.body);
  await comment.save();
  res.send(comment);
});

app.post("/like/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.likes += 1;
  await post.save();
  res.send(post);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
