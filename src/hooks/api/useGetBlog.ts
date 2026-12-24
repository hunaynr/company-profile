import { axiosInstance } from "@/lib/axios";
import type { Blog } from "@/types/blog";
import { useQuery } from "@tanstack/react-query";

function useGetBlog(objectId?: string) {
    return useQuery({
        queryKey: ["companyBlogs", objectId],
        queryFn: async () => {
            const response = await axiosInstance.get<Blog>(
                `data/CompanyBlog/${objectId}`,
            );
            return response.data;
        },
    });
}

export default useGetBlog;
