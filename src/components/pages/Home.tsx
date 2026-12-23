import usePageTitle from "../../hooks/usePageTitle";
import About from "../sections/About";
import PhotoTeaser from "../sections/PhotoTeaser";
import WorkTeaser from "../sections/WorkTeaser";

function Home() {
  usePageTitle();

  return (
    <>
      <About />
      <WorkTeaser />
      <PhotoTeaser />
    </>
  );
}

export default Home;
