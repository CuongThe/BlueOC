import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost } from '../features/postsSlice';

const PostForm = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && body) {
      dispatch(addPost({ title, body, userId: 1 }));

      setTitle('');
      setBody('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ccc' }}>
      <h2>Add New Post</h2>
      <div style={{ marginBottom: '10px' }}>
        <input 
          type="text" 
          placeholder="Post Title"
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          style={{ width: '100%', padding: '8px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <textarea 
          placeholder="Post Content"
          value={body} 
          onChange={(e) => setBody(e.target.value)} 
          style={{ width: '100%', padding: '8px', minHeight: '80px' }}
        />
      </div>
      <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>Add Post</button>
    </form>
  );
};

export default PostForm;