import { FaFacebookF } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";

function Footer() {
    const subMenu = [
        "Contact",
        "Legal Notice",
        "Sitemap",
        "Search Jobs",
        "Terms of Service",
        "Web Credits",
        "Accessibility",
    ];

    return (
        <div>
            <div className="grid">
                <img
                    src="/footer-bg.jpeg"
                    alt="Footer Background"
                    className="col-start-1 row-start-1 h-full w-full object-cover"
                />
                <div className="col-start-1 row-start-1">
                    <div className="container mx-auto px-8 md:px-20">
                        <div className="grid grid-cols-1 gap-12 pt-10 pb-10 md:grid-cols-2 md:pb-0">
                            <div className="flex flex-col gap-7 md:gap-10">
                                <div>
                                    <p className="font-dettol-sans text-4xl font-bold text-white">
                                        Dettol
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 space-y-2.5 gap-x-3 md:grid-cols-3">
                                    {subMenu.map((item, index) => {
                                        if (index % 2 === 1) {
                                            return (
                                                <p
                                                    className="font-dettol-sans pl-10 text-lg font-semibold text-white md:pl-0"
                                                    key={index}
                                                >
                                                    {item}
                                                </p>
                                            );
                                        } else {
                                            return (
                                                <p
                                                    className="font-dettol-sans text-lg font-semibold text-white"
                                                    key={index}
                                                >
                                                    {item}
                                                </p>
                                            );
                                        }
                                    })}
                                </div>
                                <div className="grid grid-cols-5">
                                    <div className="col-span-1">
                                        <img
                                            src="/logo.png"
                                            alt="Logo"
                                            className="h-16 object-cover"
                                        />
                                    </div>
                                    <div className="col-span-4">
                                        <div className="flex h-16 flex-col justify-between">
                                            <p className="font-dettol-sans text-base font-semibold text-white">
                                                This is Dettol's global company
                                                website
                                            </p>
                                            <p className="font-dettol-sans text-base font-semibold text-white">
                                                Dettol 2027
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-7 pl-0 md:pl-10">
                                <p className="font-dettol-sans text-4xl font-bold text-white">
                                    Connect with us
                                </p>
                                <p className="font-dettol-sans text-lg font-semibold text-white">
                                    We're always looking to connect with those
                                    who share an interest in a sustainable
                                    future.
                                </p>
                                <div className="flex gap-10">
                                    <FaFacebookF className="text-4xl text-white" />
                                    <FaXTwitter className="text-4xl text-white" />
                                    <FaInstagram className="text-4xl text-white" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Footer;
