import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Post from '../models/Post.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedFromJson = async () => {
    try {
        const count = await Post.countDocuments();
        if (count === 0) {
            console.log('Post collection is empty. Seeding from JSON...');

            const dataPath = path.join(__dirname, '../data/post.json');
            if (!fs.existsSync(dataPath)) {
                console.error('Data file not found at:', dataPath);
                return;
            }

            const fileData = fs.readFileSync(dataPath, 'utf-8');
            const posts = JSON.parse(fileData);

            // Transform data to match schema if necessary
            // The schema expects: title, excerpt, content, category, author, image, readTime, date
            // The JSON has: id, title, excerpt, content, category, author, image, readTime, date
            // We can drop 'id' as MongoDB handles _id

            const postsToInsert = posts.map(post => {
                const { id: _id, ...rest } = post;
                return {
                    ...rest,
                    likes: 0,
                    likedBy: [],
                    comments: []
                };
            });

            await Post.insertMany(postsToInsert);
            console.log('Data seeded successfully!');
        } else {
            console.log('Post collection is not empty. Skipping seed.');
        }
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

export default seedFromJson;
