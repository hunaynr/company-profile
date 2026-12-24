import { Button } from "@/components/ui/button";
import { Link } from "react-router";

interface NotFoundProps {
    message?: string;
    showBtnHome?: boolean;
}

function NotFound(props: NotFoundProps) {
    return (
        <div>
            <div className="bg-[#71e165]">
                <div className="grid h-screen grid-cols-1 px-8 md:grid-cols-2 md:px-20">
                    <div className="mt-6 flex h-[40vh] justify-end md:mt-0 md:h-full">
                        <img
                            src="/not-found-1.jpeg"
                            alt="Not Found Image"
                            className="h-[40vh] w-full object-cover md:h-[80vh]"
                        />
                    </div>
                    <div className="-mt-24 flex flex-col items-center justify-start gap-20 md:mt-20 md:gap-22">
                        {props.message ? (
                            <div className="flex flex-col items-center justify-center">
                                <p className="font-dettol-sans text-[150px] font-semibold text-[#008522]">
                                    404
                                </p>
                                <p className="font-dettol-sans -mt-3 text-4xl font-semibold text-[#008522]">
                                    {props.message}
                                </p>
                            </div>
                        ) : (
                            <div>
                                <p className="font-dettol-sans text-[150px] font-semibold text-[#008522]">
                                    404
                                </p>
                                <p className="font-dettol-sans text-4xl font-semibold text-[#008522]">
                                    Not Found
                                </p>
                            </div>
                        )}

                        {props.showBtnHome && (
                            <Link to="/">
                                <Button
                                    className="font-dettol-sans w-fit rounded-4xl border-[2.5px] border-[#00571f] bg-[#00571f] px-2 py-3 text-base text-white hover:cursor-pointer"
                                    variant="outline"
                                >
                                    Home
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NotFound;
