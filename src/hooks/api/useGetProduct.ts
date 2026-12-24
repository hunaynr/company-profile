import { axiosInstance } from "@/lib/axios";
import type { Product } from "@/types/product";
import { useQuery } from "@tanstack/react-query";

function useGetProduct(objectId?: string) {
    return useQuery({
        queryKey: ["companyProducts", objectId],
        queryFn: async () => {
            const response = await axiosInstance.get<Product>(
                `data/CompanyProduct/${objectId}`,
            );
            return response.data;
        },
    });
}

export default useGetProduct;
