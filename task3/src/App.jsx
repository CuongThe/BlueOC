import PostForm from './components/PostForm';
import PostList from './components/PostList';

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>React-Redux Application</h1>
      <PostForm />
      <PostList />
    </div>
  );
}

export default App
