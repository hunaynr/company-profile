import { axiosInstance } from "@/lib/axios";
import type { EditBlogSchema } from "@/schemas/blog";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

interface ResponseFileService {
    fileURL: string;
    filePath: string;
}

function useEditBlog(objectId?: string) {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (values: EditBlogSchema) => {
            const formData = new FormData();
            formData.append("file", values.thumbnail);

            const folderName: string = "images";
            const fileName = Date.now() + Math.floor(Math.random() * 1000);
            const response = await axiosInstance.post<ResponseFileService>(
                `/files/${folderName}/${fileName}`,
                formData,
            );

            await axiosInstance.put(`/data/CompanyBlog/${objectId}`, {
                title: values.title,
                description: values.description,
                author: values.author,
                category: values.category,
                content: values.content,
                thumbnail: response.data.fileURL,
            });
        },
        onSuccess: () => {
            toast.success("Update Data Success!");
            navigate("/blog");
        },
        onError: () => {
            toast.error("Update Data Failed!");
        },
    });
}

export default useEditBlog;
