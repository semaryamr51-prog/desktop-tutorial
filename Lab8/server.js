const express = require("express");

const app = express();

app.use(express.json());

const posts = [];

app.get("/", (req, res) => {
    res.send("Mini Twitter Server is running!");
});

app.post("/posts", (req, res) => {

    const post = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content,
        comments: []
    };

    posts.push(post);

    res.status(201).json(post);
});

app.get("/posts", (req, res) => {
    res.status(200).json(posts);
});

app.put("/posts/:id", (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    post.title = req.body.title;
    post.content = req.body.content;

    res.status(200).json(post);
});


app.delete("/posts/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = posts.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    posts.splice(index, 1);

    res.status(200).json({
        message: "Post deleted successfully"
    });
});




app.post("/posts/:id/comments", (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    const comment = {
        id: Date.now(),
        content: req.body.content
    };

    post.comments.push(comment);

    res.status(201).json(comment);
});


app.get("/posts/:id/comments", (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.status(200).json(post.comments);
});



app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});