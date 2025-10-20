import { Route, Routes, BrowserRouter } from 'react-router';
import AdminPage from './features/admin/admin-page';
import PlayerPage from './features/player/player-page';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ChartPage from './features/graph/chart-page';
import './index.css';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<PlayerPage />} />
          <Route path='/admin' element={<AdminPage />} />
          <Route path='/chart' element={<ChartPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
