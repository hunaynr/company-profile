function TeamComp() {
    const teamData = [
        {
            src: "/team-1.png",
            alt: "CEO Image ",
            name: "Logan Curtis",
            level: "Cheif Executive Officer",
        },
        {
            src: "/team-2.png",
            alt: "Chief Financial Officer",
            name: "Laura Bond",
            level: "Chief Financial Officer",
        },
        {
            src: "/team-3.png",
            alt: "Head of Sales Image",
            name: "Nathan Hopkins",
            level: "Head of Sales",
        },
        {
            src: "/team-4.png",
            alt: "Content Lead Image",
            name: "Eva Cooper",
            level: "Content Lead",
        },
        {
            src: "/team-5.png",
            alt: "Copywriter Staff Image",
            name: "Aaron Bowman",
            level: "Copywriter Staff",
        },
        {
            src: "/team-6.png",
            alt: "Graphic Designer Image",
            name: "Dean Spencer",
            level: "Graphic Designer",
        },
    ];

    return (
        <div>
            <div className="grid h-full grid-cols-1 bg-[#b2ffb1] md:grid-cols-9">
                <div className="order-last grid h-full grid-cols-3 items-center space-y-4 px-4 pt-8 pb-8 md:order-first md:col-span-3 md:-mt-11 md:flex md:flex-col md:items-start md:justify-end md:space-y-12 md:px-17 md:pt-0 md:pb-11">
                    <p className="font-google-sans col-span-1 col-start-1 text-sm font-medium text-[#00571f]">
                        WHO WE ARE
                    </p>
                    <p className="font-google-sans col-span-2 col-start-2 pl-4 text-[35px]/[45px] font-black tracking-wide text-[#00571f] md:pl-0 md:text-[50px]/[55px]">
                        Welcome to the wonderful world of us!
                    </p>
                </div>
                <div className="col-span-1 h-full md:col-span-6">
                    <img src="team.png" className="h-full object-cover" />
                </div>
            </div>
            <hr className="border-4 border-[#00571f]" />
            <div className="container mx-auto space-y-4 px-4 pt-12 md:space-y-0 md:px-10">
                <div className="flex justify-center">
                    <p className="font-dettol-sans flex w-fit justify-center rounded-3xl border border-[#008522] bg-[#008522] px-4 text-lg font-semibold tracking-wide text-[#FFFFFF]">
                        The Crew
                    </p>
                </div>
                <div className="mb-8 grid grid-cols-2 space-y-0 space-x-0 md:mb-4 md:grid-cols-4 md:space-y-2 md:space-x-2">
                    {teamData.map((item, index) => (
                        <div>
                            <div
                                className="flex h-auto w-auto flex-col items-center p-0 md:h-auto md:p-5"
                                key={index}
                            >
                                <div className="flex-1 py-5">
                                    <img
                                        src={item.src}
                                        alt={item.alt}
                                        className="h-52 rounded-full object-cover md:h-70"
                                    />
                                </div>
                                <div className="flex w-full flex-col items-center">
                                    <h1 className="font-dettol-sans py-2 text-center text-2xl font-black text-black md:text-3xl md:font-extrabold">
                                        {item.name}
                                    </h1>
                                    <h3 className="font-dettol-sans py-2 text-center text-lg font-semibold text-[#00571f]">
                                        {item.level}
                                    </h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TeamComp;
