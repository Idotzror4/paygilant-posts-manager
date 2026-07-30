import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { fetchPostById, fetchCommentsByPostId } from '../services/api';

function PostDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const [post, setPost] = useState(location.state?.post || null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(!location.state?.post);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const loadPostAndComments = async () => {
      try {
        if (!post) {
          setLoading(true);
        }

        const [postData, commentsData] = await Promise.allSettled([
          fetchPostById(id),
          fetchCommentsByPostId(id),
        ]);

        if (postData.status === 'fulfilled') {
          setPost(postData.value);
        }

        if (commentsData.status === 'fulfilled') {
          setComments(commentsData.value);
        }
      } catch (err) {
        if (!post) {
          setError('Failed to load post details.');
        }
      } finally {
        setLoading(false);
      }
    };

    loadPostAndComments();
  }, [id]);

  if (loading && !post) {
    return <div style={{ textAlign: 'center', padding: '60px', color: '#f8fafc', fontSize: '18px' }}>Loading post details... ⏳</div>;
  }

  if (error && !post) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <p style={{ color: '#ef4444', fontSize: '18px', marginBottom: '16px' }}>{error}</p>
        <Link to="/" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 'bold' }}>⬅ Back to Posts</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto', padding: '30px 20px' }}>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginBottom: '24px',
          padding: '10px 18px',
          backgroundColor: '#334155',
          color: '#ffffff',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: '600',
        }}
      >
        ⬅ Back to Posts
      </Link>

      {post && (
        <div
          style={{
            backgroundColor: '#ffffff',
            color: '#0f172a',
            padding: '28px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            marginBottom: '32px',
          }}
        >
          <h1 style={{ marginTop: 0, textTransform: 'capitalize', color: '#0f172a' }}>{post.title}</h1>
          <p style={{ fontSize: '17px', color: '#334155', lineHeight: '1.7' }}>{post.body}</p>
        </div>
      )}

      <h2 style={{ color: '#ffffff', marginBottom: '20px' }}>Comments 💬 ({comments.length})</h2>
      {comments.length === 0 ? (
        <p style={{ color: '#cbd5e1' }}>No comments found for this post.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {comments.map((comment) => (
            <div
              key={comment.id}
              style={{
                backgroundColor: '#ffffff',
                color: '#0f172a',
                padding: '20px',
                borderRadius: '8px',
                borderLeft: '5px solid #2563eb',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              }}
            >
              <h4 style={{ margin: '0 0 6px 0', textTransform: 'capitalize', color: '#0f172a', fontSize: '16px' }}>{comment.name}</h4>
              <p style={{ margin: '0 0 10px 0', color: '#64748b', fontSize: '14px' }}>📧 {comment.email}</p>
              <p style={{ margin: 0, color: '#334155', fontSize: '15px', lineHeight: '1.5' }}>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostDetailsPage;
