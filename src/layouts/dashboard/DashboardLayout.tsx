import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import useResponsive from '../../hooks/useResponsive';
import Main from './Main';
import Header from './header';
import NavVertical from './nav/NavVertical';

// ----------------------------------------------------------------------

export default function DashboardLayout() {
  const isDesktop = useResponsive('up', 'lg');

  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const renderNavVertical = <NavVertical openNav={open} onCloseNav={handleClose} />;

  return (
    <>
      <Header onOpenNav={handleOpen} />

      {isDesktop ? null : renderNavVertical}

      <Main>
        <Outlet />
      </Main>
    </>
  );
}
