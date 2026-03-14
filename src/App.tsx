import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layouts/Layout';
import Home from './pages/Home';
import LiveTrader from './pages/LiveTrader';
import Analyses from './pages/Analyses';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        {/* Pages sans Layout (pas de navbar) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Pages avec Layout */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/*" element={<Home />} />
              <Route path="/analyses" element={<Analyses />} />
              <Route path="/live-trader" element={<LiveTrader />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;