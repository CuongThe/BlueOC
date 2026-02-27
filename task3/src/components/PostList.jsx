import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../features/postsSlice';

const PostList = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.posts);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [status, dispatch]);

  if (status === 'loading') return <p>Loading posts...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Posts List</h2>
      {items.map((post) => (
        <div key={post.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
          <h3 style={{ margin: '0 0 5px 0' }}>{post.title}</h3>
          <p style={{ margin: '0', color: '#555' }}>{post.body}</p>
        </div>
      ))}
    </div>
  );
};

export default PostList;