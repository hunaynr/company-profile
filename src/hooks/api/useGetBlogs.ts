import { axiosInstance } from "@/lib/axios";
import type { Blog } from "@/types/blog";
import { useQuery } from "@tanstack/react-query";

function useGetBlogs() {
    return useQuery({
        queryKey: ["companyBlogs"],
        queryFn: async () => {
            const response =
                await axiosInstance.get<Blog[]>("data/CompanyBlog");
            return response.data;
        },
    });
}

export default useGetBlogs;
