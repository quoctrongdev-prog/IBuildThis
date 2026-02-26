import { products } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

export type FormState = {
    success: boolean;
    errors?: Record<string, string[]>;
    message: string;
}
                        //tu suy ra kieu
                        //products la tabel trong db
                        //id,name,description,...
export type ProductType = InferSelectModel<typeof products >;