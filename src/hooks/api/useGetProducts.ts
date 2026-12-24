import { axiosInstance } from "@/lib/axios";
import type { Product } from "@/types/product";
import { useQuery } from "@tanstack/react-query";

function useGetProducts() {
    return useQuery({
        queryKey: ["companyProducts"],
        queryFn: async () => {
            const response = await axiosInstance.get<Product[]>(
                "data/CompanyProduct",
            );
            return response.data;
        },
    });
}

export default useGetProducts;
