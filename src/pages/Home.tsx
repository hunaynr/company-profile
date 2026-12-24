import Overview from "@/components/Overview";
import Product from "@/components/Product";
import Tagline from "@/components/Tagline";
import HeroSection from "../components/HeroSection";

function Home() {
    return (
        <div>
            <HeroSection />
            <Overview />
            <Product />
            <Tagline />
        </div>
    );
}

export default Home;
