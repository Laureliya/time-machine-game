import { Routes, Route } from 'react-router-dom';
import { AudioProvider } from './context/AudioContext';
import { ProgressProvider } from './context/ProgressContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import EraPage from './pages/EraPage';
import ArchivePage from './pages/ArchivePage';

export default function App() {
  return (
    <AudioProvider>
      <ProgressProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/era/:eraId" element={<EraPage />} />
            <Route path="/archive" element={<ArchivePage />} />
          </Route>
        </Routes>
      </ProgressProvider>
    </AudioProvider>
  );
}
