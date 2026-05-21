import type { License } from "./License";
import type { ServiceApplication } from "./ServiceApplication";

export interface DetainedLicense {
  detainedLicenseId: string;
  fineFees: number;
  isReleased: boolean;
  detainDate: string;
  releaseDate: string | null;
  releaseApplication: ServiceApplication | null;
  license: License | null;
}
