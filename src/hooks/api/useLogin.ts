import { useAuth } from "@/stores/useAuth";
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import type { LoginSchema } from "@/schemas/auth";
import { axiosInstance } from "@/lib/axios";
import toast from "react-hot-toast";

function useLogin() {
    const { login } = useAuth();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (values: LoginSchema) => {
            return await axiosInstance.post("/users/login", {
                login: values.email,
                password: values.password,
            });
        },
        onSuccess: (response) => {
            login({
                name: response.data.name,
                email: response.data.email,
                objectId: response.data.objectId,
                userToken: response.data["user-token"],
            });

            toast.success("Login success!");
            navigate("/");
        },
        onError: () => {
            toast.error("Login failed!");
        },
    });
}

export default useLogin;
