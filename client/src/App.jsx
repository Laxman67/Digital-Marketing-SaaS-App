import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AIGenerator from './pages/AIGenerator';
import Scheduler from './pages/Scheduler';
import Posts from './pages/Posts';
import Analytics from './pages/Analytics';
import SettingPage from './pages/SettingPage';
import Socials from './pages/Socials';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ai-generator" element={<AIGenerator />} />
        <Route path="/scheduler" element={<Scheduler />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/socials" element={<Socials />} />
        <Route path="/settings" element={<SettingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
