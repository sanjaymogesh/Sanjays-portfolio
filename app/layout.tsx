import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
const head = Space_Grotesk({ subsets:["latin"], variable:"--font-head" });
const body = Inter({ subsets:["latin"], variable:"--font-body" });
export const metadata: Metadata = {
  title:"Sanjay V — Software Developer", description:"Portfolio of Sanjay V, an Information Technology student building full-stack, intelligent and connected applications.",
  openGraph:{ title:"Sanjay V — Software Developer", description:"React, JavaScript, Python, and practical software projects.", type:"website" } };
export default function RootLayout({ children }:{ children:React.ReactNode }) {
  return <html lang="en" className={`${head.variable} ${body.variable}`}><body>{children}</body></html>;
}
