import "./globals.css";

export const metadata = {
  title: "ClubhouseOS — Everything your club needs",
  description: "A premium social club operating system for sport, wellness, dining and community.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
