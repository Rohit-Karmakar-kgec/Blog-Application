import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './features/store.js';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home, Login, Signup, Landing, User, Gallery } from "./pages";
import { Provider } from 'react-redux';
import CreatePost from './pages/CreatePost.jsx';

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
          {path: 'create', element: <CreatePost/>},
          {path: 'gallery', element: <Gallery />, children:[
            
          ] }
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
