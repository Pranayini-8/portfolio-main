// import "./globals.css";
// import { Header } from "@/components/Header";
// import { Footer } from "@/components/Footer";

// export const metadata = {
//   title: "Pranayini Singh — Portfolio",
//   description: "Personal portfolio built with Next.js + Tailwind",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className="bg-black text-white">
//         <Header />
//         <main className="max-w-5xl mx-auto p-6">{children}</main>
//         <Footer />
//       </body>
//     </html>
//   );
// }

// src/app/layout.tsx
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import AOSProvider from "@/components/AOSProvider"; // 👈 new client wrapper

export const metadata = {
  title: "Pranayini Singh — Portfolio",
  description: "Personal portfolio built with Next.js + Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <AOSProvider>
          <Header />
          <main className="max-w-5xl mx-auto p-6">{children}</main>
          <Footer />
        </AOSProvider>
      </body>
    </html>
  );
}
