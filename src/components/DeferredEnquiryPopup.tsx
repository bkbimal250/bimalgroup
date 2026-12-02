import { lazy, Suspense, useEffect, useState } from 'react';
const EnquiryPopup = lazy(() => import('./EnquiryPopup').then((module) => ({ default: module.EnquiryPopup })));
export function DeferredEnquiryPopup() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);
  return ready ? <Suspense fallback={null}><EnquiryPopup /></Suspense> : null;
}
