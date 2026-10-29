import '../globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PublicNotice from '@/components/layout/PublicNotice';
export const metadata = {
  metadataBase: new URL('https://www.divaabeauty.com'),
  referrer: 'no-referrer',
  title: 'Divaa Beauty Clinic | Houston, Texas',
  description: 'Explore services at Divaa Beauty Clinic in Houston, Texas. Text the clinic for help with booking, services, and questions.',
};
export default function PublicLayout({ children }) {
  return <html lang="en"><body><Navbar/>{children}<Footer/><PublicNotice/></body></html>;
}
