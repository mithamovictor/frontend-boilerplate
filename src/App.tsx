import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';
import PublicLayout from './pages/layouts/public.tsx';
import NotFound from './pages/not-found';
import Home from './pages/public/home.tsx';
import { JSX } from 'react';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      {/* Public pages */}
      <Route element={<PublicLayout />}>
        <Route path={'/'} element={<Home />} />
        <Route path={'/about'} element={<Home />} />
        <Route path={'/contact-us'} element={<Home />} />
      </Route>
      {/* Protected pages */}
      {/* Not Found handler */}
      <Route path={'*'} element={<NotFound />} />
    </Route>,
  ),
);

function App(): JSX.Element {
  return <RouterProvider router={router} />;
}

export default App;
