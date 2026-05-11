import Header from "./components/global/Header/Header.jsx";
import Footer from "./components/global/Footer/Footer.jsx";
import "bootstrap/dist/css/bootstrap.css";
import "./globals.css";
import BootstrapClient from "./components/bootstrapClient/BootstrapClient.js";
// import { ReactLenis } from "@/utils/lenis";

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Pixarsart",
  description: "World's first Autonomous IT Department",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      {/* <ReactLenis root> */}
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        ></meta>
        <link rel="icon" type="image/x-icon" href={"/favicon.ico"} />
      </head>
      <body>
        <Header />
        <section>{children}</section>
        <Footer />
        <BootstrapClient />
      </body>
      {/* </ReactLenis> */}
    </html>
  );
}
