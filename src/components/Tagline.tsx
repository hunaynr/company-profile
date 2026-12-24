function Tagline() {
    return (
        <div className="grid h-[75vh] grid-cols-1 px-8 pt-20 pb-14 md:grid-cols-2 md:px-20">
            <div className="flex items-center justify-center">
                <img
                    src="downy-all.png"
                    alt="Downy All Product Image"
                    className="h-full object-cover"
                />
            </div>
            <div className="flex items-center">
                <h1 className="font-dettol-sans pl-0 text-6xl font-semibold text-[#008522] md:pl-10">
                    Downy protects the clothes you love
                </h1>
            </div>
        </div>
    );
}

export default Tagline;
