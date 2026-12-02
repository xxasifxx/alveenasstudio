import { useLocation } from 'react-router-dom';
import StudioPage from '@/components/studio/StudioPage';
import { landingByPath } from '@/content/studio/landings';
import NotFound from './NotFound';

/** Home and every service landing page render through the same data. */
const StudioLanding = () => {
  const { pathname } = useLocation();
  const page = landingByPath(pathname.replace(/\/$/, '') || '/');
  return page ? <StudioPage page={page} /> : <NotFound />;
};

export default StudioLanding;
