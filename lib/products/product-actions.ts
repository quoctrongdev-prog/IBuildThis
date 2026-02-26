'use server';
// 'use server'; //Dung de tuong tac voi csdl (CRUD)
import { auth, currentUser } from "@clerk/nextjs/server";
import { productSchema } from "./product-validations";
import z, { success } from "zod";
import { db } from "@/db";
import { products } from "@/db/schema";
import { FormState } from "@/types";
import { eq, sql } from "drizzle-orm";
import { refresh } from "next/cache";


export const addProductAction = async (prevState: FormState, formData: FormData) => {
    console.log(formData);

    //auth check da dang nhap chua
    try {
        const {userId, orgId} = await auth();
        if(!userId) {
            return {
                success: false,
                message: "You must be logged in to add a product"
            };
        }

        if(!orgId) {
            return {
                success: false,
                message: "You must belong to an organization to submit a product"
            };
        }

        //data
        const user = await currentUser();
        const userEmail = user?.emailAddresses[0].emailAddress || 'anonymous';
        //const userEmail = user?.primaryEmailAddress?.emailAddress || 'anonymous'; 
        //Lay email nguoi dung, neu khong co thi mac dinh la 'anonymous'

        const rawFormData = Object.fromEntries(formData.entries());
        // VD: {
        //   name: 'John Doe',
        //   email: 'johndoe@example.com'
        // }

        //validate data
        //safeParse tra ve 1 object co 2 thuoc tinh: 
        //success va data (neu thanh cong) hoac error (neu that bai)
        //cua zod
        const validatedData = productSchema.safeParse(rawFormData);

        if(!validatedData.success) {
            console.log(validatedData.error.flatten().fieldErrors);
            return {
                success: false,
                errors: validatedData.error.flatten().fieldErrors,
                message: 'Invalid data'
            };
        };

        const {name, slug, tagline, description,
            websiteUrl, tags
        } = validatedData.data;

        const tagsArray = tags ? tags.filter((tag)=> typeof
    tag === 'string') : [];
        
        //transform the data
        await db.insert(products).values({
            name,
            slug,
            tagline,
            description,
            websiteUrl, 
            tags: tagsArray,
            status: 'pending',
            submittedBy: userEmail,
            organizationId: orgId,
            userId
        });
        return {
            success: true,
            message: 'Product submitted successfully! It will be reviewed shortly.',

        }

    } catch (error) {
        console.error(error);

        if (error instanceof z.ZodError) {
            return {
                success: false,
                errors: error.flatten().fieldErrors,
                message: "Failed to submit product",
            }
        }

    return {
            success: false,
            errors: {},
            message: 'Failed to submit product',
        }
    }

   
    
}

export const upVoteProductAction = async (productId: number) => {
    try {
        const {userId, orgId} = await auth();
        if(!userId) {
            return {
                success: false,
                message: "You must be logged in to add a product"
            };
        }

        if(!orgId) {
            return {
                success: false,
                message: "You must belong to an organization to submit a product"
            };
        }
        
        await db.update(products).set({
            voteCount: sql`GREATEST(0, vote_count + 1)`,
        }).where(eq(products.id, productId));
        
        refresh();

        return {
            success: true,
            message:"Upvoted successfully"
        }
        
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Failed to upvote product",
            voteCount: 0,
        }
    }
}

export const downVoteProductAction = async (productId: number) => {
    try {
        const {userId, orgId} = await auth();
        if(!userId) {
            return {
                success: false,
                message: "You must be logged in to add a product"
            };
        }

        if(!orgId) {
            return {
                success: false,
                message: "You must belong to an organization to submit a product"
            };
        }
        
        await db.update(products).set({
            voteCount: sql`GREATEST(0, vote_count - 1)`,
        }).where(eq(products.id, productId));

        refresh();

        return {
            success: true,
            message:"Downvote successfully"
        }
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Failed to downvote product",
            voteCount: 0,
        }
    }
}
