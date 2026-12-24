function AboutComp() {
    return (
        <div>
            <div className="container mx-auto grid h-screen grid-cols-1 gap-0 px-8 md:grid-cols-2 md:gap-20 md:px-20">
                <div className="order-last -mt-10 flex-col items-center space-y-6 md:order-first md:mt-0">
                    <h1 className="font-dettol-sans text-6xl font-semibold text-[#008522] md:pt-14">
                        About Us
                    </h1>
                    <p className="font-dettol-sans text-justify">
                        Lahir pada tahun 1933, Dettol diciptakan untuk dokter
                        dan pertama kali dibutuhkan ketika jutaan Ibu dan bayi
                        terancam oleh sepsis ketika melahirkan. Kami mengedukasi
                        tenaga kesehatan dan memberikan mereka Dettol untuk
                        mendisinfeksi peralatan medis sebelum digunakan dalam
                        proses melahirkan, sehingga menghilangkan keterpaparan
                        pasien dari virus dan bakteri. Dalam kurun waktu 4
                        tahun, tingkat kematian akibat sepsis turun sebanyak
                        50%. Dipuji atas ke-efektifitasnya, Dettol dipercaya
                        oleh dokter dan tenaga kesehatan.
                    </p>
                </div>
                <div className="-mr-8 md:mr-0">
                    <img
                        src="about-us.png"
                        alt="About Us Image"
                        className="h-[50vh] w-full rounded-bl-[100px] object-cover md:h-9/10 md:rounded-bl-[200px]"
                    />
                </div>
            </div>
            <div className="container mx-auto -mt-6 grid h-fit grid-cols-1 px-8 md:mt-2 md:h-[75vh] md:grid-cols-20 md:px-20">
                <div className="col-span-12">
                    <img
                        src="history.png"
                        alt="History Image"
                        className="h-full object-cover"
                    />
                </div>
                <div className="relative col-span-8 text-center">
                    <img
                        src="placeholder-1.jpeg"
                        alt="Placeholder Image"
                        className="h-full object-cover"
                    />
                    <div className="absolute top-0 left-0 mt-16 w-full space-y-1 md:mt-44 md:space-y-3">
                        <h1 className="font-montserrat text-center text-3xl font-extrabold tracking-wide text-[#00571f] md:font-black">
                            Company History
                        </h1>
                        <p className="font-montserrat text-lg font-bold text-[#00571f]">
                            Find out how we make our journey
                        </p>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-8 md:px-64">
                <p className="font-dettol-sans py-14 text-justify">
                    For more than half a century, Downy has brought softness,
                    freshness and other fabric enhancements to countless loads
                    of laundry. Because we all want our clothes to feel and
                    smell good all day long, and for the style to wear out
                    before the fabric does. And just as importantly, there’s a
                    confidence that comes with being comfortable in our clothes.
                    <br />
                    <br />
                    This is why Downy keeps working to enhance the world’s
                    fabrics by bringing out their freshest, fluffiest,
                    smoothest, scenty-est best. And why Downy products are now
                    found in more than 50 countries. But we wouldn’t be here
                    without the “how” part of the story, which has seen our
                    dedication to fabric care lead to innovation after
                    innovation.
                </p>
            </div>
        </div>
    );
}

export default AboutComp;
