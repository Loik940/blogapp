import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Home from '../pages/Home';
import Blog from '../pages/Blog';
import Article from '../pages/Article';
import About from '../pages/About';
import Login from '../pages/admin/Login';
import Dashboard from '../pages/admin/Dashboard';
import PostEditor from '../pages/admin/PostEditor';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'blog',
                element: <Blog />,
            },
            {
                path: 'blog/:id',
                element: <Article />,
            },
            {
                path: 'about',
                element: <About />,
            },
            {
                path: 'admin/login',
                element: <Login />,
            },
            {
                path: 'admin/dashboard',
                element: <Dashboard />,
            },
            {
                path: 'admin/new',
                element: <PostEditor />,
            },
            {
                path: 'admin/edit/:id',
                element: <PostEditor />,
            },
        ],
    },
]);
