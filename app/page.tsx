import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { About, Skills, Experience, Certs, Education, Footer } from "@/components/Sections";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { MotionConfig } from "framer-motion";
export default function Page() {
  return <MotionConfig reducedMotion="user"><Nav /><main><Hero /><About /><Skills /><Projects /><Experience /><Certs /><Education /><Contact /></main><Footer /></MotionConfig>;
}
