import { redirect } from "next/navigation";

// The corporate Edura website no longer hosts a school's admissions form.
// Admissions are part of the separate school website service.
export default function AdmissionsPage() {
  redirect("/demo");
}
