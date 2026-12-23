import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <PageTransition>
      <SEO
        title="404 Page Not Found | EXCELLENT ACADEMY, Maharajganj"
        description="The page you requested could not be found on EXCELLENT ACADEMY website. Return to our homepage for UP Board admissions, academics, and school contacts."
        keywords="404 error, page not found, EXCELLENT ACADEMY"
        noIndex={true}
      />
      <div className="min-h-[70vh] flex items-center justify-center bg-bsa-warmwhite py-20 px-4">
        <div className="max-w-md mx-auto text-center space-y-6 bg-white p-10 rounded-3xl shadow-bsa-card border border-bsa-navy/10">
          <div className="w-24 h-24 rounded-full bg-bsa-yellow/20 text-bsa-navy font-black text-4xl flex items-center justify-center mx-auto border-2 border-bsa-yellow">
            404
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-black text-bsa-navy font-heading">Page Not Found</h1>
            <p className="text-xs sm:text-sm text-bsa-muted leading-relaxed font-medium pt-2">
              The page you are searching for does not exist or has been moved. Return to our homepage to explore EXCELLENT ACADEMY.
            </p>
          </div>

          <div className="pt-2">
            <Link to="/">
              <Button variant="primary" size="md" icon={Home} className="w-full">
                Back To Homepage
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default NotFound;
