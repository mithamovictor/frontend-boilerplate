import { FC } from 'react';
import { Navigate } from 'react-router';

const NotFound: FC = () => {
  return <Navigate to={'/'} />;
};

export default NotFound;
