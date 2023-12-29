import { FC } from 'react';
import { Outlet } from 'react-router';

const PublicLayout: FC = () => {
  return (
    <div className={'flex flex-col w-full h-full'}>
      <div>Header</div>
      <div>
        <Outlet />
      </div>
      <div>Footer</div>
    </div>
  );
};

export default PublicLayout;
