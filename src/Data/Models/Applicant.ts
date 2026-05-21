import type { Gendor } from "../Common/Enums";
import type { ServiceApplication } from "./ServiceApplication";

export interface Applicant {
  applicantId: string;
  nationalNo: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gendor: Gendor;
  address: string;
  phone: string;
  email: string;
  imageUrl: string;
  applications: ServiceApplication[];
}
