
import { z } from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

const studentSchema = z.object({
  name: z
    .string()
    .min(4, "Name must be at least 4 characters")
    .max(20, "Maximum 20 characters")
    .trim()
    .regex(/^[A-Za-z .]+$/, "Only letters, spaces and dots are allowed")
    .transform(clean),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email")
    .transform(clean),

  age: z.coerce
    .number()
    .int("Age must be a whole number")
    .min(18, "Age must be at least 18")
    .max(50, "Age should not exceed 50"),

  department: z.enum(["CSE", "IT", "ECE", "MECH", "CSBS"], {
    message: "Select a department",
  }),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export default studentSchema;
