import React, { useState, useEffect } from 'react';
import { fetchPosts, createPost } from '../services/api';
import { Link } from 'react-router-dom';

function HomePage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [newTitle, setNewTitle] = useState('');
    const [newBody, setNewBody] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const loadPosts = async () => {
            try {
                setLoading(true);
                const data = await fetchPosts();

                const savedCustomPosts = localStorage.getItem('custom_posts');
                const customPosts = savedCustomPosts ? JSON.parse(savedCustomPosts) : [];

                setPosts([...customPosts, ...data]);
            } catch (err) {
                setError('Failed to fetch posts.');
            } finally {
                setLoading(false);
            }
        };

        loadPosts();
    }, []);

    const handleAddPost = async (e) => {
        e.preventDefault();
        if (!newTitle.trim() || !newBody.trim()) return;

        try {
            setSubmitting(true);
            const createdPost = await createPost({
                title: newTitle,
                body: newBody,
                userId: 1,
            });

            const savedCustomPosts = localStorage.getItem('custom_posts');
            const existingCustomPosts = savedCustomPosts ? JSON.parse(savedCustomPosts) : [];
            const updatedCustomPosts = [createdPost, ...existingCustomPosts];

            localStorage.setItem('custom_posts', JSON.stringify(updatedCustomPosts));

            setPosts([createdPost, ...posts]);
            setNewTitle('');
            setNewBody('');
        } catch (err) {
            alert('Failed to add post.');
        } finally {
            setSubmitting(false);
        }
    };

    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '60px', fontSize: '18px', color: '#f8fafc' }}>Loading posts... ⏳</div>;
    }

    if (error) {
        return <div style={{ textAlign: 'center', padding: '60px', color: '#ef4444', fontSize: '18px' }}>{error}</div>;
    }

    return (
        <div style={{ maxWidth: '850px', margin: '0 auto', padding: '30px 20px' }}>
            <h1 style={{ textAlign: 'center', color: '#ffffff', marginBottom: '24px' }}>Posts Manager 📝</h1>

            <form
                onSubmit={handleAddPost}
                style={{
                    backgroundColor: '#ffffff',
                    color: '#0f172a',
                    padding: '24px',
                    borderRadius: '12px',
                    marginBottom: '32px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                }}
            >
                <h3 style={{ marginTop: 0, marginBottom: '16px', color: '#0f172a' }}>Add New Post ➕</h3>
                <div style={{ marginBottom: '12px' }}>
                    <input
                        type="text"
                        placeholder="Post Title..."
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '10px 14px',
                            borderRadius: '6px',
                            border: '1px solid #cbd5e1',
                            boxSizing: 'border-box',
                            color: '#0f172a',
                            backgroundColor: '#fff',
                            fontSize: '15px',
                        }}
                        required
                    />
                </div>
                <div style={{ marginBottom: '16px' }}>
                    <textarea
                        placeholder="Post Content..."
                        value={newBody}
                        onChange={(e) => setNewBody(e.target.value)}
                        rows="3"
                        style={{
                            width: '100%',
                            padding: '10px 14px',
                            borderRadius: '6px',
                            border: '1px solid #cbd5e1',
                            boxSizing: 'border-box',
                            color: '#0f172a',
                            backgroundColor: '#fff',
                            fontSize: '15px',
                        }}
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={submitting}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: submitting ? '#94a3b8' : '#2563eb',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: submitting ? 'not-allowed' : 'pointer',
                        fontWeight: '600',
                        fontSize: '15px',
                    }}
                >
                    {submitting ? 'Adding...' : 'Add Post'}
                </button>
            </form>

            <div style={{ marginBottom: '24px', textAlign: 'center' }}>
                <input
                    type="text"
                    placeholder="Search posts by title or body..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        maxWidth: '450px',
                        padding: '12px 16px',
                        fontSize: '16px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        outline: 'none',
                        boxSizing: 'border-box',
                        color: '#0f172a',
                        backgroundColor: '#ffffff',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    }}
                />
            </div>

            {filteredPosts.length === 0 && (
                <p style={{ textAlign: 'center', color: '#cbd5e1', fontSize: '16px' }}>No posts found matching your search.</p>
            )}

            <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
                {filteredPosts.map((post) => (
                    <Link
                        key={post.id}
                        to={`/post/${post.id}`}
                        state={{ post }}
                        style={{ textDecoration: 'none', color: 'inherit', display: 'flex' }}
                    >
                        <div
                            style={{
                                width: '100%',
                                border: '1px solid #e2e8f0',
                                borderRadius: '12px',
                                padding: '20px',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                                backgroundColor: '#ffffff',
                                color: '#0f172a',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                cursor: 'pointer',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            }}
                        >
                            <div>
                                <h3 style={{ marginTop: 0, color: '#0f172a', textTransform: 'capitalize', fontSize: '18px' }}>{post.title}</h3>
                                <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.5' }}>{post.body}</p>
                            </div>
                            <span
                                style={{
                                    marginTop: '16px',
                                    display: 'inline-block',
                                    color: '#2563eb',
                                    fontWeight: '600',
                                    fontSize: '14px',
                                }}
                            >
                                View Details ➡
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div >
    );
}

export default HomePage;
