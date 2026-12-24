import z from "zod";

export const createBlogSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    author: z.string().min(1, "Author is required"),
    category: z.string().min(1, "Category is required"),
    content: z.string().min(1, "Content is required"),
    thumbnail: z.instanceof(File, { message: "Thumbnail must be a file" }),
});

export const editBlogSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    author: z.string().min(1, "Author is required"),
    category: z.string().min(1, "Category is required"),
    content: z.string().min(1, "Content is required"),
    thumbnail: z.instanceof(File, { message: "Thumbnail must be a file" }),
});

export const deleteBlogSchema = z.object({
    objectId: z.string().min(1, "Object ID is required"),
});

export type CreateBlogSchema = z.infer<typeof createBlogSchema>;

export type EditBlogSchema = z.infer<typeof editBlogSchema>;

export type DeleteBlogSchema = z.infer<typeof deleteBlogSchema>;
