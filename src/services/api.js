import axios from 'axios';

const API = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
});

export const fetchPosts = async () => {
    const response = await API.get('/posts');
    return response.data;
};

export const fetchPostById = async (id) => {
    const response = await API.get(`/posts/${id}`);
    return response.data;
};

export const fetchCommentsByPostId = async (postId) => {
    const response = await API.get(`/comments?postId=${postId}`);
    return response.data;
};

export const createPost = async (newPost) => {
    const response = await API.post('/posts', newPost);
    return response.data;
};
