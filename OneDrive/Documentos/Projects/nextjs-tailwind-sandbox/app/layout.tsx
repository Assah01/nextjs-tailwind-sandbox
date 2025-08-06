import "./globals.css";

export const metadata = {
  title: "Nextjs-tailwind sandbox",
  description: "Tutorial Project for Next.js and Tailwind CSS",
};
 
export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
