import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import useLogin from "@/hooks/api/useLogin";
import { loginSchema, type LoginSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router";

function Login() {
    const { mutate, isPending } = useLogin();

    const form = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onChange",
    });

    const handleLogin = (values: LoginSchema) => {
        mutate(values);
    };

    return (
        <div className="h-full">
            <div className="grid text-center">
                <img
                    src="login-bg.jpeg"
                    alt="Login Background"
                    className="col-start-1 row-start-1 h-full w-full object-cover"
                />
                <div className="col-start-1 row-start-1 mt-16 mb-16 ml-11 md:mt-26 md:mb-0 md:ml-105">
                    <Card className="w-87.5 sm:max-w-md md:w-xl">
                        <CardHeader>
                            <CardTitle>Login Page</CardTitle>
                            <CardDescription>
                                Enter your data to login to your account.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form
                                id="form-login"
                                onSubmit={form.handleSubmit(handleLogin)}
                            >
                                <FieldGroup>
                                    <Controller
                                        name="email"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-login-email">
                                                    Email
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-login-email"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="john@mail.com"
                                                />
                                                {fieldState.invalid && (
                                                    <FieldError
                                                        errors={[
                                                            fieldState.error,
                                                        ]}
                                                        className="text-left"
                                                    />
                                                )}
                                            </Field>
                                        )}
                                    />
                                    <Controller
                                        name="password"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-login-password">
                                                    Password
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-login-password"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="Your password here"
                                                    type="password"
                                                />
                                                {fieldState.invalid && (
                                                    <FieldError
                                                        errors={[
                                                            fieldState.error,
                                                        ]}
                                                        className="text-left"
                                                    />
                                                )}
                                            </Field>
                                        )}
                                    />
                                </FieldGroup>
                            </form>
                        </CardContent>
                        <CardFooter className="flex-col gap-4">
                            <Field orientation="horizontal">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => form.reset()}
                                    className="hover:cursor-pointer"
                                >
                                    Reset
                                </Button>
                                <Button
                                    type="submit"
                                    form="form-login"
                                    disabled={isPending}
                                    className="hover:cursor-pointer"
                                >
                                    {isPending ? (
                                        <>
                                            <Spinner data-icon="inline-start" />{" "}
                                            Loading
                                        </>
                                    ) : (
                                        "Login"
                                    )}
                                </Button>
                            </Field>
                            <Field
                                orientation="horizontal"
                                className="flex items-center justify-center"
                            >
                                <p>Don't have an account yet?</p>
                                <Link to="/register">
                                    <p className="text-[#0969da]">Register</p>
                                </Link>
                            </Field>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default Login;
