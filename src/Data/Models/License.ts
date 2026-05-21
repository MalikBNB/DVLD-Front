import type { LicenseIssueReason } from "../Common/Enums";
import type { DetainedLicense } from "./DetainedLicense";

export interface License {
  issueDate: string;
  expirationDate: string;
  paidFees: number;
  isActive: boolean;
  notes: string | null;
  issueReason: LicenseIssueReason;
  applicationId: string;
  driverId: string;
  licenseClassId: number | null;
  detainedLicenses: DetainedLicense[];
}
