import usePageTitle from "../../hooks/usePageTitle";
import PhotographyMosaic from "../sections/PhotographyMosaic";
import Icon from "../util/Icon";
import INATURALIST from "../util/icons/inaturalist";
import PageHeader from "../util/PageHeader";

function Photography() {
  usePageTitle("Photography");

  return (
    <div className="container mx-auto px-6 md:px-10">
      <PageHeader title="Small worlds">
        <p>
          I'm a naturalist and macro photographer, fascinated by the nearly
          microscopic worlds of slime molds and fungi.
        </p>
        <a
          href="https://www.inaturalist.org/people/ethansaso"
          className="mt-6 flex w-fit items-center gap-2 text-base font-semibold text-leaf underline-offset-4 hover:underline"
        >
          <Icon icon={INATURALIST} size={5} />
          My iNaturalist observations
        </a>
      </PageHeader>

      <section aria-label="Photo gallery">
        <PhotographyMosaic />
      </section>
    </div>
  );
}

export default Photography;
