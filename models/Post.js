import mongoose from 'mongoose';

const replySchema = new mongoose.Schema({
    name: { type: String, required: true },
    text: { type: String, required: true },
    userId: { type: String, required: true },
    date: { type: Date, default: Date.now },
});

const commentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    text: { type: String, required: true },
    userId: { type: String, required: true },
    date: { type: Date, default: Date.now },
    replies: [replySchema],
});

const postSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        excerpt: { type: String },
        content: { type: [String], required: true },
        category: { type: String },
        author: { type: String },
        image: { type: String },
        readTime: { type: String },
        date: { type: Date, default: Date.now },
        likes: { type: Number, default: 0 },
        likedBy: { type: [String], default: [] },
        comments: [commentSchema],
    },
    {
        timestamps: true,
    }
);

const Post = mongoose.model('Post', postSchema);

export default Post;
