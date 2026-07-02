import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackFacebookPageView } from '@/lib/fbPixel';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    trackFacebookPageView();
  }, [pathname]);

  return null;
};

export default ScrollToTop;