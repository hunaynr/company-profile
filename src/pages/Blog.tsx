import Loading from "@/components/Loading";
import useGetBlogs from "@/hooks/api/useGetBlogs";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { IoMdCreate } from "react-icons/io";
import { BiUserCircle } from "react-icons/bi";

function Blog() {
    const { data: companyBlogs, isLoading } = useGetBlogs();

    return (
        <div className="h-full space-y-12">
            <div>
                <img
                    src="blog-1.png"
                    alt="Blog Background Image"
                    className="clip-ellipse-sm md:clip-ellipse-md h-[25vh] w-full md:h-[60vh]"
                />
                <div className="absolute top-0 left-0 mt-40 w-full md:mt-44">
                    <h1 className="font-montserrat -ml-4 text-center text-3xl font-black tracking-wide text-white drop-shadow-[0_1px_5px_rgba(0,0,0,2)]">
                        Stories Worth to Read
                    </h1>
                </div>
            </div>
            <div className="container mx-auto space-y-0 px-8 pb-8 md:space-y-16 md:px-20 md:pb-0">
                <div className="grid grid-cols-4 md:grid-cols-3">
                    <div className="col-span-1">
                        <Link to={"/create"}>
                            <Button
                                variant="secondary"
                                className="font-dettol-sans w-auto rounded-4xl border-[2.5px] bg-[#198754] px-2 py-3 text-base font-semibold text-white hover:cursor-pointer"
                            >
                                <IoMdCreate data-icon="inline-start" />
                                Create
                            </Button>
                        </Link>
                    </div>
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex justify-center">
                            <p className="font-dettol-sans flex w-fit justify-center rounded-3xl border border-[#0E0E55] bg-[#0E0E55] px-4 text-lg font-semibold tracking-wide text-[#FFFFFF]">
                                Feature Posts
                            </p>
                        </div>
                    </div>
                    <div className="col-1 md:hidden"></div>
                </div>

                {isLoading ? (
                    <Loading />
                ) : (
                    <div className="space-y-12">
                        <div>
                            {companyBlogs?.slice(0, 1).map((item) => {
                                return (
                                    <Link
                                        to={`/blog/${item.objectId}`}
                                        key={item.objectId}
                                        className="hidden md:block"
                                    >
                                        <div className="grid grid-cols-3">
                                            <div className="col-span-2 h-[75vh] w-full pr-5">
                                                <img
                                                    src={item.thumbnail}
                                                    alt="Thumbnail Image"
                                                    className="h-full w-full rounded-br-[200px]"
                                                />
                                            </div>
                                            <div className="col-span-1 flex flex-col space-y-5 pl-5">
                                                <h1 className="font-dettol-sans text-4xl font-black text-[#00571f]">
                                                    {item.title}
                                                </h1>
                                                <p className="font-dettol-sans text-justify">
                                                    {item.description}
                                                </p>
                                                <div className="flex items-center space-x-2">
                                                    <BiUserCircle className="text-xl text-green-700" />
                                                    <p className="font-dettol-sans">
                                                        <span className="font-bold">
                                                            {item.author}
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                        <div className="w-full space-y-6">
                            <div className="grid grid-cols-1 md:hidden">
                                {companyBlogs?.slice(0, 1).map((item) => (
                                    <Link
                                        to={`/blog/${item.objectId}`}
                                        key={item.objectId}
                                    >
                                        <div className="col-span-1">
                                            <div className="flex h-auto w-full flex-col items-center">
                                                <div className="flex-1 pb-5">
                                                    <img
                                                        src={item.thumbnail}
                                                        alt="Thumbnail Image"
                                                        className="h-70 w-auto rounded-br-[75px] object-cover"
                                                    />
                                                </div>
                                                <div className="w-full space-y-3 pb-5">
                                                    <h1 className="font-dettol-sans pt-2 text-justify text-xl font-semibold text-[#00571f]">
                                                        {item.title}
                                                    </h1>
                                                    <p className="font-dettol-sans text-justify">
                                                        {item.description}
                                                    </p>
                                                    <div className="flex items-center space-x-2">
                                                        <BiUserCircle className="text-xl text-green-700" />
                                                        <p className="font-dettol-sans">
                                                            <span className="font-bold">
                                                                {item.author}
                                                            </span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                            <div className="grid grid-cols-1 justify-between space-y-6 md:grid-cols-3 md:gap-x-10">
                                {companyBlogs?.slice(1).map((item) => (
                                    <Link
                                        to={`/blog/${item.objectId}`}
                                        key={item.objectId}
                                    >
                                        <div className="col-span-1">
                                            <div className="flex h-auto w-full flex-col items-center">
                                                <div className="flex-1 pb-5">
                                                    <img
                                                        src={item.thumbnail}
                                                        alt="Thumbnail Image"
                                                        className="h-70 w-auto rounded-br-[75px] object-cover"
                                                    />
                                                </div>
                                                <div className="w-full space-y-3 pb-5">
                                                    <h1 className="font-dettol-sans pt-2 text-justify text-xl font-semibold text-[#00571f]">
                                                        {item.title}
                                                    </h1>
                                                    <p className="font-dettol-sans text-justify">
                                                        {item.description}
                                                    </p>
                                                    <div className="flex items-center space-x-2">
                                                        <BiUserCircle className="text-xl text-green-700" />
                                                        <p className="font-dettol-sans">
                                                            <span className="font-bold">
                                                                {item.author}
                                                            </span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Blog;
