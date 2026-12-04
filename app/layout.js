
import "./globals.css";

export const metadata = {
  title: "SmartChat AI",
  description: "Your AI chatbot assistant",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
