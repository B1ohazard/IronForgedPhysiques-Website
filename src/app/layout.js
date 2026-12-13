import "./globals.css";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: {
    default: "Online Physique Coaching | Iron Forged Physiques",
    template: "%s | Iron Forged Physiques",
  },
  description: "Online training and nutrition coaching for lifestyle clients and competitors with Sean and Cayleigh Fowles.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
