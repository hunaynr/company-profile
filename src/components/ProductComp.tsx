import useGetProducts from "@/hooks/api/useGetProducts";
import { Link } from "react-router";
import Loading from "./Loading";

function ProductComp() {
    const { data: companyProducts, isLoading } = useGetProducts();

    return (
        <div className="h-full space-y-12">
            <div>
                <img
                    src="cleaning-1.jpg"
                    alt="Cleaning Image"
                    className="clip-ellipse-sm md:clip-ellipse-md h-[25vh] w-full md:h-[60vh]"
                />
                <div className="absolute top-0 left-0 mt-40 w-full md:mt-44">
                    <h1 className="font-montserrat -ml-4 text-center text-3xl font-black tracking-wide text-white drop-shadow-[0_1px_1px_rgba(0,0,0,2)] md:text-[#00571f] md:drop-shadow-none">
                        Our Products
                    </h1>
                </div>
            </div>
            <div className="container mx-auto flex justify-center px-8 md:px-20">
                <p className="font-dettol-sans w-fit rounded-2xl border border-[#008522] bg-[#008522] px-4 text-lg font-normal tracking-wide text-[#FFFFFF]">
                    Perlindungan terbaik untuk keluarga.
                </p>
            </div>
            <div className="container mx-auto px-8 md:px-10">
                {isLoading ? (
                    <Loading />
                ) : (
                    <div>
                        <div className="w-full">
                            <div className="grid grid-cols-2 space-y-6 gap-x-6 md:grid-cols-4">
                                {companyProducts?.map((item) => (
                                    <Link
                                        to={`/product/${item.objectId}`}
                                        key={item.objectId}
                                    >
                                        <div className="col-span-1">
                                            <div className="flex h-auto w-full flex-col items-center">
                                                <div className="flex-1 pb-5">
                                                    <img
                                                        src={item.thumbnail}
                                                        alt="Thumbnail Image"
                                                        className="h-70 w-auto object-cover"
                                                    />
                                                </div>
                                                <div className="flex w-full flex-col items-center pb-5 text-center">
                                                    <p className="font-dettol-sans">
                                                        {item.category}
                                                    </p>
                                                    <h1 className="font-dettol-sans w-[80%] py-2 text-xl font-semibold text-[#00571f] md:w-full">
                                                        {item.name}
                                                    </h1>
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

export default ProductComp;
