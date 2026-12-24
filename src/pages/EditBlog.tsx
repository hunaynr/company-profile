import Loading from "@/components/Loading";
import NotFound from "@/components/NotFound";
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
import useEditBlog from "@/hooks/api/useEditBlog";
import useGetBlog from "@/hooks/api/useGetBlog";
import { editBlogSchema, type EditBlogSchema } from "@/schemas/blog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link, useParams } from "react-router";

function EditBlog() {
    const params = useParams();

    const { data: blog, isLoading } = useGetBlog(params.objectId);

    if (isLoading) {
        return <Loading />;
    }

    if (!blog) {
        return <NotFound message="Blog Not Found" showBtnHome />;
    }

    const { mutate, isPending } = useEditBlog(params.objectId);

    const form = useForm<EditBlogSchema>({
        resolver: zodResolver(editBlogSchema),
        defaultValues: {
            title: blog?.title,
            description: blog?.description,
            author: blog?.author,
            category: blog?.category,
            content: blog?.content,
            thumbnail: undefined,
        },
    });

    const handleEdit = (values: EditBlogSchema) => {
        mutate(values);
    };

    return (
        <div className="h-full">
            <div className="grid text-center">
                <img
                    src="/register-bg.jpeg"
                    alt="Edit Blog Background"
                    className="col-start-1 row-start-1 h-full w-full object-cover"
                />
                <div className="col-start-1 row-start-1">
                    <Card className="mt-14 mb-14 ml-11 w-87.5 sm:max-w-md md:ml-105 md:w-xl">
                        <CardHeader>
                            <CardTitle>Edit Blog Page</CardTitle>
                            <CardDescription>
                                Enter the data to edit an existing blog.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form
                                id="form-edit-blog"
                                onSubmit={form.handleSubmit(handleEdit)}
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
                                                <FieldLabel htmlFor="form-edit-blog-title">
                                                    Title
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-edit-blog-title"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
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
                                                <FieldLabel htmlFor="form-edit-blog-description">
                                                    Description
                                                </FieldLabel>
                                                <Textarea
                                                    {...field}
                                                    id="form-edit-blog-description"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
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
                                                <FieldLabel htmlFor="form-edit-blog-author">
                                                    Author
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-edit-blog-author"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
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
                                                <FieldLabel htmlFor="form-edit-blog-category">
                                                    Category
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    id="form-edit-blog-category"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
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
                                                <FieldLabel htmlFor="form-edit-blog-content">
                                                    Content
                                                </FieldLabel>
                                                <Textarea
                                                    {...field}
                                                    id="form-edit-blog-content"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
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
                                                <FieldLabel htmlFor="form-edit-blog-thumbnail">
                                                    Thumbnail
                                                </FieldLabel>
                                                <Input
                                                    id="form-edit-blog-thumbnail"
                                                    aria-invalid={
                                                        fieldState.invalid
                                                    }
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
                                <Link to={`/blog/${blog?.objectId}`}>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="hover:cursor-pointer"
                                    >
                                        Cancel
                                    </Button>
                                </Link>
                                <Button
                                    type="submit"
                                    form="form-edit-blog"
                                    disabled={isPending}
                                    className="hover:cursor-pointer"
                                >
                                    {isPending ? (
                                        <>
                                            <Spinner data-icon="inline-start" />{" "}
                                            Loading
                                        </>
                                    ) : (
                                        "Save"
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

export default EditBlog;
