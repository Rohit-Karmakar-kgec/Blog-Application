import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './features/store.js';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home, Login, Signup, Landing, User } from "./pages";
import { Provider } from 'react-redux';
import CreatePost from './pages/CreatePost.jsx';
import FullBlog from './pages/FullBlog.jsx';
import MyBlogs from './pages/MyBlogs.jsx';
import Drafts from './pages/Drafts.jsx';
import Edit from './pages/Edit.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {path: '', element: <Landing />},
      {path: 'login', element: <Login />},
      {path: 'signup', element: <Signup />},
      {
        path: ':userId',
        element: <User />,
        children: [
          {path: '', element: <Home />},
          {path: ':blog_id', element: <FullBlog/>},
          {path: 'create', element: <CreatePost/>},
          {path: 'myBlogs', element: <MyBlogs/>},
          {path: 'drafts', element: <Drafts/>},
          {path: 'edit/:blog_id', element: <Edit/>}
          
        ]
      }
    ]
  }
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
  </StrictMode>
);
