import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { trackPageView } from './analyticsService';

export function usePageTracking() {
    const { pathname } = useApp();

    useEffect(() => {
        trackPageView(pathname + window.location.search);
    }, [pathname]);
}
