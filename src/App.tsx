import Header from './components/Header';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <div>
      <Header />
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <main>
          <p>Main content goes here</p>
        </main>
      </div>
    </div>
  );
}

export default App;