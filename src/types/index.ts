import { companySchema, customerSchema, hotelSchema, umrahAgentSchema } from "@/lib/validator";
import type z from "zod";

export type CustomerFormData = z.infer<typeof customerSchema>;

export type HotelFormData = z.infer<typeof hotelSchema>;
export type UmrahAgentFormData = z.infer<typeof umrahAgentSchema>;
export type CompanyFormValues = z.infer<typeof companySchema>;
