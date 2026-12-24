function Portfolio() {
    return (
        <div className="bg-[#eff2fe]" id="portfolio">
            <div className="container mx-auto px-8 pt-32 md:px-0">
                <h1 className="flex justify-center pb-20 text-7xl font-semibold">
                    Portfolio
                </h1>
                <div className="container mx-auto space-y-5 pb-24">
                    <div className="flex justify-center">
                        <div className="flex w-[650px] flex-col space-y-10 md:space-y-4">
                            <img
                                src="/laundry.jpeg"
                                alt="Laundry Photo"
                                className="rounded-lg object-cover"
                            />
                            <div className="space-y-2">
                                <h1 className="text-2xl font-bold">
                                    Laundry yuk
                                </h1>
                                <p className="text-justify">
                                    Digital platform that lets customers
                                    schedule pickups, choose cleaning services
                                    and track orders while helping business
                                    manage their operations
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Portfolio;
