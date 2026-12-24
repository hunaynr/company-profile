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
import useRegister from "@/hooks/api/useRegister";
import { registerSchema, type RegisterSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

// https://ui.shadcn.com/docs/forms/react-hook-form

function Register() {
    const { mutate, isPending } = useRegister();

    const form = useForm<RegisterSchema>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
        mode: "onChange",
    });

    const handleRegister = (value: RegisterSchema) => {
        mutate(value);
    };

    return (
        <div className="h-full">
            <div className="container mx-auto px-0 md:px-20">
                <div className="mt-6 mb-6 flex h-[55vh] items-center justify-center text-center md:mt-0 md:mb-0 md:h-[80vh]">
                    <Card className="w-87.5 sm:max-w-md md:w-full">
                        <CardHeader>
                            <CardTitle>Register Page</CardTitle>
                            <CardDescription>
                                Enter your data below to register to your new
                                account.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form
                                id="form-register"
                                onSubmit={form.handleSubmit(handleRegister)}
                            >
                                <FieldGroup>
                                    <Controller
                                        name="name"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-register-name">
                                                    Name
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-register-name"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="John Lee"
                                                    autoComplete="off"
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
                                        name="email"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-register-email">
                                                    Email
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-register-email"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="john@mail.com"
                                                    autoComplete="off"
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
                                                <FieldLabel htmlFor="form-register-password">
                                                    Password
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-register-password"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="Your password here"
                                                    autoComplete="off"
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
                        <CardFooter>
                            <Field orientation="horizontal">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => form.reset()}
                                >
                                    Reset
                                </Button>
                                <Button
                                    type="submit"
                                    form="form-register"
                                    disabled={isPending}
                                >
                                    {isPending ? (
                                        <>
                                            <Spinner data-icon="inline-start" />{" "}
                                            Loading
                                        </>
                                    ) : (
                                        "Submit"
                                    )}
                                </Button>
                            </Field>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default Register;
