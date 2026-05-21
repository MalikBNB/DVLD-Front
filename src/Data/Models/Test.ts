import type { TestResult } from "../Common/Enums";

export interface Test {
  testId: string;
  testResult: TestResult;
  notes: string;
}
