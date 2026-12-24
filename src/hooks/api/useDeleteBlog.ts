import { axiosInstance } from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

function useDeleteBlog(objectId?: string) {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async () => {
            await axiosInstance.delete(`data/CompanyBlog/${objectId}`);
        },
        onSuccess: () => {
            toast.success("Delete data success!");
            navigate("/blog");
        },
        onError: () => {
            toast.error("Delete data failed!");
        },
    });
}

export default useDeleteBlog;
