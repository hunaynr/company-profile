function Skill() {
    const skillData = [
        {
            src: "/javascript.png",
            alt: "Javascript Icon",
            txt: "Javascript",
        },
        {
            src: "/typescript.png",
            alt: "Typescript Icon",
            txt: "Typescript",
        },
        {
            src: "/react.png",
            alt: "React JS Icon",
            txt: "React JS",
        },
        {
            src: "/tailwind.png",
            alt: "Tailwind CSS Icon",
            txt: "Tailwind CSS",
        },
        {
            src: "/shadcn.png",
            alt: "shadcn ui",
            txt: "shadcn/ui",
        },
    ];

    return (
        <div className="bg-[#F2FFF8]">
            <div className="container mx-auto grid grid-rows-2 px-8 pt-40 md:items-center md:justify-center md:py-0 md:pt-0">
                <p className="text-center text-6xl font-semibold tracking-wide md:-mt-24 md:text-7xl">
                    Skillset
                </p>
                <div className="-mt-[350px] mb-36 grid grid-cols-2 md:container md:mx-auto md:-mt-32 md:mb-36 md:w-screen md:grid-cols-4 md:justify-between md:gap-10">
                    {skillData.map((item, index) => (
                        <div
                            className="m-4 flex flex-col items-center justify-center space-y-4 rounded-sm bg-[#E1E1E1] p-5 md:m-0"
                            key={index}
                        >
                            <img
                                src={item.src}
                                alt={item.alt}
                                className="h-28 w-28 justify-center md:h-32 md:w-32"
                            />
                            <h3 className="text-center font-semibold tracking-wide">
                                {item.txt}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Skill;
