
import "./globals.css";
import Nav from "../components/Nav";

export const metadata = {
  title: "Iron Forged Physiques",
  description: "Precision physique coaching built on structure, science and accountability",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={"bg-white text-neutral-900"}>
        <Nav 
        />
        {children}
      </body>
    </html>
  );
}
