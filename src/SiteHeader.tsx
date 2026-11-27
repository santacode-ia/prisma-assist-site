import BrandWordmark from './BrandWordmark';
import HomepageNavigation from './HomepageNavigation';
import MobileHeaderGlass from './MobileHeaderGlass';

/** Shared by all routes; homepage animation still owns this same .header. */
export default function SiteHeader(){
  return <header className="header site-header"><MobileHeaderGlass/>
    <a className="brand" href="/" aria-label="PRISMA ASSIST — início"><img className="brand-logo" src="/prisma-triangle.svg" alt="" width="76" height="76"/><BrandWordmark/></a>
    <HomepageNavigation/>
  </header>;
}
