import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MobileLayout from './components/layout/MobileLayout';
import HomePage from './pages/HomePage';
import PlayerPage from './pages/PlayerPage';
import DiscoverPage from './pages/DiscoverPage';
import RewardsPage from './pages/RewardsPage';
import ProfilePage from './pages/ProfilePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MobileLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/discover', element: <DiscoverPage /> },
      { path: '/rewards', element: <RewardsPage /> },
      { path: '/profile', element: <ProfilePage /> },
    ],
  },
  {
    path: '/play',
    element: <PlayerPage />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
