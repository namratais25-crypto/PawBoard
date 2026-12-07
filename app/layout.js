import "./globals.css";
import { AnimalProvider } from "../context/AnimalContext";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "PawBoard | Animal Shelter Information System",
  description: "A smart digital information board for animal shelters."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AnimalProvider>
          <Navbar />
          {children}
        </AnimalProvider>
      </body>
    </html>
  );
}
