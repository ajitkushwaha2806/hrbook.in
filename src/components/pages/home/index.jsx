import Faqs from "./fragments/faqs";
import { Hero } from "./fragments/hero";
import FeaturesSection from "./fragments/features";
import WorkflowSection from "./fragments/workflow";
import ReelsTutorialSection from "./fragments/reels";
import Testimonials from "./fragments/reviews";
import PricingSection from "./fragments/pricing";

const Home = () => {
    return (
        <div>
            <Hero />
            <FeaturesSection />
            <WorkflowSection />
            <ReelsTutorialSection />
            <PricingSection />
            <Testimonials />
            <Faqs />
        </div>
    );
};

export default Home;
