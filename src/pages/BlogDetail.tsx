import Loading from "@/components/Loading";
import NotFound from "@/components/NotFound";
import { Button } from "@/components/ui/button";
import useDeleteBlog from "@/hooks/api/useDeleteBlog";
import useGetBlog from "@/hooks/api/useGetBlog";
import { FaRegEdit } from "react-icons/fa";
import { IoMdArrowRoundBack } from "react-icons/io";
import { RiDeleteBinLine } from "react-icons/ri";
import { Link, useParams } from "react-router";
import { Badge } from "@/components/ui/badge";
import toast from "react-hot-toast";
import { Spinner } from "@/components/ui/spinner";
import { BiUserCircle } from "react-icons/bi";

function BlogDetail() {
    const params = useParams();

    const { data: blog, isLoading } = useGetBlog(params.objectId);

    const { mutate, isPending } = useDeleteBlog(params.objectId);

    if (isLoading) {
        return <Loading />;
    }

    if (!blog) {
        return <NotFound message="Blog Not Found" showBtnHome />;
    }

    const handleDeleteClick = () => {
        toast(
            (t) => (
                <div className="flex w-max flex-col items-center gap-2">
                    <p className="w-full font-bold">
                        Are you sure to delete this blog?
                    </p>
                    <div className="flex w-full justify-center">
                        <Button
                            variant="secondary"
                            className="rounded-4xl border-[2.5px] hover:cursor-pointer"
                            onClick={() => toast.dismiss(t.id)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            className="rounded-4xl border-[2.5px] hover:cursor-pointer"
                            onClick={() => {
                                toast.dismiss(t.id);
                                mutate();
                            }}
                        >
                            Delete
                        </Button>
                    </div>
                </div>
            ),
            {
                duration: Infinity,
                id: `delete-${blog.objectId}`,
            },
        );
    };

    return (
        <div className="space-y-6 md:space-y-0">
            <div className="container mx-auto grid h-fit grid-cols-1 space-x-0 px-8 md:h-screen md:grid-cols-2 md:space-x-20 md:px-20">
                <div className="order-last flex flex-col space-y-5 pt-10 md:order-first md:space-y-6 md:pt-16">
                    <h1 className="font-dettol-sans text-5xl font-semibold text-[#008522] md:text-6xl">
                        {blog.title}
                    </h1>
                    <div className="flex items-center justify-start">
                        <Badge className="rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                            {blog.category}
                        </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                        <BiUserCircle className="text-green-700" />
                        <p className="text-xs">
                            <span className="font-bold">{blog.author}</span>
                        </p>
                    </div>
                    <p className="font-dettol-sans text-justify text-xl font-medium md:text-base md:font-normal">
                        {blog.description}
                    </p>
                </div>
                <div className="-mr-20 md:mr-0">
                    <img
                        src={blog.thumbnail}
                        alt="Blog Thumbnail"
                        className="h-[50vh] rounded-bl-[100px] object-cover md:h-[90%] md:rounded-bl-[200px]"
                    />
                </div>
            </div>
            <div className="container mx-auto space-y-7 px-8 pb-9 md:space-y-10 md:px-64 md:pb-8">
                <p className="font-dettol-sans text-justify">{blog.content}</p>
                <div className="flex items-center justify-between">
                    <Link to={"/blog"}>
                        <Button
                            variant="secondary"
                            className="font-dettol-sans w-auto rounded-4xl border-[2.5px] bg-[#6c757d] px-2 py-3 text-base font-semibold text-white hover:cursor-pointer"
                        >
                            <IoMdArrowRoundBack data-icon="inline-start" />
                            Back
                        </Button>
                    </Link>

                    <div className="flex items-center justify-end">
                        <Link to={`/edit/${blog.objectId}`}>
                            <Button
                                variant="secondary"
                                className="font-dettol-sans w-auto rounded-4xl border-[2.5px] bg-[#0d6efd] px-2 py-3 text-base font-semibold text-white hover:cursor-pointer"
                            >
                                <FaRegEdit data-icon="inline-start" />
                                Edit
                            </Button>
                        </Link>
                        <Button
                            variant="destructive"
                            className="font-dettol-sans w-fit rounded-4xl border-[2.5px] bg-[#dc3545] px-2 py-3 text-base font-semibold text-white hover:cursor-pointer"
                            disabled={isPending}
                            onClick={() => handleDeleteClick()}
                        >
                            {isPending ? (
                                <>
                                    <Spinner data-icon="inline-start" /> Loading
                                </>
                            ) : (
                                <>
                                    <RiDeleteBinLine data-icon="inline-start" />
                                    Delete
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BlogDetail;
