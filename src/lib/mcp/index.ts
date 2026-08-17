import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listCourses from "./tools/list-courses";
import getPricing from "./tools/get-pricing";
import getBookingInfo from "./tools/get-booking-info";
import getPaymentMethods from "./tools/get-payment-methods";
import getContactInfo from "./tools/get-contact-info";
import submitContactMessage from "./tools/submit-contact-message";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "wendy-japanese-mcp",
  title: "Wendy Sensei's Japanese Classroom",
  version: "0.1.0",
  instructions:
    "Tools for Wendy Sensei's Japanese classroom. Use `list_courses` and `get_pricing` for the course catalog and fees, `get_booking_info` for trial-lesson forms and weekly availability, `get_payment_methods` for how to pay, `get_contact_info` for contact channels, and `submit_contact_message` to send the teacher an enquiry.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [
    listCourses,
    getPricing,
    getBookingInfo,
    getPaymentMethods,
    getContactInfo,
    submitContactMessage,
  ],
});
