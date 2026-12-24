function Product() {
    const productData = [
        {
            src: "/downy-april-fresh.png",
            alt: "Downy April Fresh Image",
            txt: "Downy April Fresh Liquid Fabric Softener",
        },
        {
            src: "/downy-unstoppable-fresh.png",
            alt: "Downy Unstoppable Freah Image",
            txt: "Downy Unstoppable Fresh In Wash Scent Booster Beads",
        },
        {
            src: "/downy-wrinkle-releaser.png",
            alt: "Downy Wrinkle Releaser Image",
            txt: "Downy Wrinkle Releaser and Refresher Fabric Spray",
        },
    ];

    return (
        <div className="container mx-auto px-8 md:px-20">
            <div className="grid grid-cols-1 space-x-0 gap-y-5 md:grid-cols-3 md:space-x-5 md:gap-y-0">
                {productData.map((item, index) => (
                    <div>
                        <hr className="border-2 border-[#00571f]" />
                        <div
                            className="flex h-auto w-auto border border-[#d5d5d5] bg-[#fafafa] p-5"
                            key={index}
                        >
                            <div className="flex flex-1 flex-col justify-center space-y-3 md:justify-start">
                                <p className="font-dettol-sans text-lg text-[#666666]">
                                    Produk
                                </p>
                                <h1 className="font-dettol-sans text-xl font-semibold text-[#00571f] md:text-base">
                                    {item.txt}
                                </h1>
                            </div>
                            <div className="flex-1">
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    className="h-60 object-cover md:h-48"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Product;
