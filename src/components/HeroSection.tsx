import { Link } from "react-router";
import { Button } from "./ui/button";

function HeroSection() {
    return (
        <div>
            <div className="grid h-[65vh] grid-cols-1 gap-10 rounded-br-[100px] rounded-bl-[100px] bg-[#006B20] md:h-screen md:grid-cols-2 md:gap-0 md:rounded-br-none md:rounded-bl-none md:px-0">
                <div className="h-[25vh] md:h-screen">
                    <img
                        src="https://eu-images.contentstack.com/v3/assets/bltc8c64b709d1fc04d/blte3fd9d711fe1467e/69c169e05a8781777bdc3ea3/571cff368930c4d378b34876d5150d9519f6aa6f.png?width=1440&height=672&format=webp&quality=80"
                        className="h-[25vh] object-cover md:h-full"
                    />
                </div>
                <div className="flex h-screen flex-col justify-start space-y-4 px-8 md:justify-center md:space-y-8 md:px-32">
                    <p className="font-dettol-sans text-3xl leading-11 text-white md:text-6xl md:leading-18">
                        PERLINDUNGAN KELUARGA TERBAIK
                    </p>
                    <p className="font-dettol-sans text-lg text-white">
                        Selamat datang di situs resmi Dettol Indonesia. Temukan
                        perlindungan terbaik untuk kerluarga dan seisi rumah
                        hanya dari Dettol.
                    </p>
                    <div className="mt-3">
                        <Link to="/about">
                            <Button
                                variant="ghost"
                                className="w-fit rounded-4xl border-[2.5px] border-white bg-[#00571f] px-4 py-6 text-base text-white hover:cursor-pointer"
                            >
                                Start Exploring
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="px-5">
                <hr className="block border-2 border-[#006B20] md:hidden" />
            </div>
        </div>
    );
}

export default HeroSection;
