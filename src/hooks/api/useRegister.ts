import { axiosInstance } from "@/lib/axios";
import type { RegisterSchema } from "@/schemas/auth";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";

function useRegister() {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (values: RegisterSchema) => {
            await axiosInstance.post("/users/register", {
                name: values.name,
                email: values.email,
                password: values.password,
            });
        },
        onSuccess: () => {
            alert("Register success!");
            navigate("/");
        },
        onError: () => {
            alert("Register failed!");
        },
    });
}

export default useRegister;
