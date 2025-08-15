export const metadata = {
  title: "Nail by Sahar",
  description: "Minimal, elegant & long-lasting nails. Book online."
};
import "../styles/globals.css";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
