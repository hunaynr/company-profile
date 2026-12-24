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
import { Textarea } from "@/components/ui/textarea";
import useCreateBlog from "@/hooks/api/useCreateBlog";
import { createBlogSchema, type CreateBlogSchema } from "@/schemas/blog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router";

function CreateBlog() {
    const { mutate, isPending } = useCreateBlog();

    const form = useForm<CreateBlogSchema>({
        resolver: zodResolver(createBlogSchema),
        defaultValues: {
            title: "",
            description: "",
            author: "",
            category: "",
            content: "",
            thumbnail: undefined,
        },
    });

    const handleCreate = (values: CreateBlogSchema) => {
        mutate(values);
    };

    return (
        <div className="h-full">
            <div className="grid text-center">
                <img
                    src="register-bg.jpeg"
                    alt="Create Blog Background"
                    className="col-start-1 row-start-1 h-full w-full object-cover"
                />
                <div className="col-start-1 row-start-1">
                    <Card className="mt-14 mb-14 ml-11 w-87.5 sm:max-w-md md:ml-105 md:w-xl">
                        <CardHeader>
                            <CardTitle>Create Blog</CardTitle>
                            <CardDescription>
                                Enter the data below to create a new blog.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form
                                id="form-create-blog"
                                onSubmit={form.handleSubmit(handleCreate)}
                            >
                                <FieldGroup>
                                    <Controller
                                        name="title"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-create-blog-title">
                                                    Title
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-create-blog-title"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="Your blog title"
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
                                        name="description"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-create-blog-description">
                                                    Description
                                                </FieldLabel>
                                                <Textarea
                                                    {...field}
                                                    id="form-create-blog-description"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="Your blog description"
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
                                        name="author"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-create-blog-author">
                                                    Author
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-create-blog-author"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="Your blog author"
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
                                        name="category"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-create-blog-category">
                                                    Category
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-create-blog-category"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="Your blog category"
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
                                        name="content"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-create-blog-content">
                                                    Content
                                                </FieldLabel>
                                                <Textarea
                                                    {...field}
                                                    id="form-create-blog-content"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="Your blog content"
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
                                        name="thumbnail"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel htmlFor="form-create-blog-thumbnail">
                                                    Thumbnail
                                                </FieldLabel>
                                                <Input
                                                    id="form-create-blog-thumbnail"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
                                                    placeholder="Your blog thumbnail"
                                                    type="file"
                                                    onChange={(e) => {
                                                        const file =
                                                            e.target.files?.[0];
                                                        if (file)
                                                            field.onChange(
                                                                file,
                                                            );
                                                    }}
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
                                <div className="flex w-full justify-between">
                                    <Link to="/blog">
                                        <Button
                                            variant="outline"
                                            className="hover:cursor-pointer"
                                        >
                                            Cancel
                                        </Button>
                                    </Link>
                                    <div className="flex justify-end gap-2">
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
                                            form="form-create-blog"
                                            disabled={isPending}
                                            className="hover:cursor-pointer"
                                        >
                                            {isPending ? (
                                                <>
                                                    <Spinner data-icon="inline-start" />{" "}
                                                    Saving...
                                                </>
                                            ) : (
                                                "Submit"
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            </Field>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default CreateBlog;
