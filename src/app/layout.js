import "./globals.css";

export const metadata = {
  title: "Loan Vidhi | Fast, Transparent & Easy Loans at Lowest Interest Rates",
  description: "Loan Vidhi is your trusted loan partner. Compare and get Personal Loans, Business Loans, Home Loans, and Mortgage Loans with instant approval, minimal documentation, and 50+ banking partners.",
  icons: {
    icon: [{ url: "/favicon.ico.png", type: "image/png" }],
    apple: [{ url: "/favicon.ico.png", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-800">
        {children}
      </body>
    </html>
  );
}
