import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import ComicBook from "@/components/ComicBook";
import DemoReel from "@/components/reel/DemoReel";
import ProjectsCity from "@/components/city/ProjectsCity";
import Chapters from "@/components/Chapters";
import Assignments from "@/components/Assignments";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StoryHost from "@/components/story/StoryHost";

export default function Home() {
  return (
    <>
      <Loader />
      <Hero />
      <ComicBook />
      <ProjectsCity />
      <Chapters />
      <DemoReel />
      <Assignments />
      <Contact />
      <Footer />
      <StoryHost />
    </>
  );
}
