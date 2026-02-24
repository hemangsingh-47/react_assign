import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ApiOnePage from './components/ApiOnePage';
import ApiTwoPage from './components/ApiTwoPage';

function App() {
  return (
    <div className="app-container">
     
      <Navbar />

      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/api1" replace />} />
          <Route path="/api1" element={<ApiOnePage />} />
          <Route path="/api2" element={<ApiTwoPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
