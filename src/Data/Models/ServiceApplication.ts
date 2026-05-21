import type { ApplicationStatus } from "../Common/Enums";

export interface ServiceApplication {
  applicationId: string;
  applicationDate: Date;
  applicationStatus: ApplicationStatus;
  paidFees: number;
}
