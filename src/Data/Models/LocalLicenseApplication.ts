import type { LicenseClass } from "./LicenseClass";
import type { ServiceApplication } from "./ServiceApplication";

export interface LocalLicenseApplication {
  localLicenseApplicationId: string;
  serviceApplicationId: string;
  serviceApplication: ServiceApplication;
  licenseClassId: string;
  licenseClass: LicenseClass;
}
