import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Room from './pages/Room';
import Settings from './pages/Settings';
import About from './pages/About';
import { useTheme } from './hooks/useTheme';
import AppBar from './components/AppBar';

function App() {
  const { theme } = useTheme();

  return (
    <div className={`app-container ${theme}`}>
      <Router>
        <AppBar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/room/:slug" element={<Room />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;