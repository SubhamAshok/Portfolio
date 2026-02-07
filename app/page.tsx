import PageWrapper from "./components/PageWrapper";
import classes from "./page.module.css";
import constants from "./constants";

export default function Home() {
  return (
    <PageWrapper>
      <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mb-4">
        {constants.pageHeadingsConfig.homeGreeting}
      </div>
      <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-center mb-8">
        <div className={classes.revealText}>Subham A.</div>
      </div>
      <p className="text-lg sm:text-xl text-gray-300 text-center max-w-2xl">
        {constants.pageHeadingsConfig.homeIntro}
      </p>
    </PageWrapper>
  );
}

