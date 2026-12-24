import Loading from "@/components/Loading";
import NotFound from "@/components/NotFound";
import { Button } from "@/components/ui/button";
import useGetProduct from "@/hooks/api/useGetProduct";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Link, useParams } from "react-router";

function ProductDetail() {
    const params = useParams();

    const { data: product, isLoading } = useGetProduct(params.objectId);

    if (isLoading) {
        return <Loading />;
    }

    if (!product) {
        return <NotFound message="Product Not Found" showBtnHome />;
    }

    return (
        <div className="h-full pb-14">
            <div className="container mx-auto grid grid-cols-1 px-8 pt-3 md:grid-cols-2 md:px-0 md:pr-20">
                <div className="-ml-8 grid place-items-center md:ml-0">
                    <img
                        src="/bathroom-3.png"
                        alt="Blog Background Image"
                        className="col-start-1 row-start-1 h-[50vh] w-full rounded-br-[150px] object-cover blur-[1.5px] md:h-[80vh]"
                    />
                    <img
                        src={product.thumbnail}
                        alt="Blog Thumbnail"
                        className="z-10 col-start-1 row-start-1 -mb-42 h-[40vh] object-cover md:-mb-44 md:h-[60vh]"
                    />
                </div>
                <div className="-mb-1 ml-0 flex flex-col space-y-5 pt-18 md:mb-2 md:ml-20 md:space-y-6 md:pt-16">
                    <h1 className="font-dettol-sans text-4xl font-extrabold text-[#008522]">
                        {product.name}
                    </h1>
                    <p className="font-dettol-sans text-base font-medium">
                        {product.category}
                    </p>
                    <p className="font-dettol-sans text-2xl font-bold tracking-wider text-red-500">
                        {product.price.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                        })}
                    </p>
                    <div className="mt-12 flex flex-1 items-end md:mt-0">
                        <Link to={"/product"}>
                            <Button
                                variant="secondary"
                                className="font-dettol-sans w-auto rounded-4xl border-[2.5px] bg-[#6c757d] px-2 py-3 text-base font-semibold text-white hover:cursor-pointer"
                            >
                                <IoMdArrowRoundBack data-icon="inline-start" />
                                Back
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;
