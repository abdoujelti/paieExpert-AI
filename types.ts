
export interface CompanyInfo {
  name: string;
  address: string;
  siret: string;
  codeApe: string;
}

export interface EmployeeInfo {
  firstName: string;
  lastName: string;
  ssn: string; // Social Security Number
  position: string;
  level: string;
  entryDate: string;
}

export interface SalaryData {
  baseSalary: number;
  hoursWorked: number;
  overtime25: number;
  overtime50: number;
  bonuses: number;
  transportAllowance: number;
  withholdingTaxRate: number; // PAS (Prélèvement à la source)
}

export interface PayrollCalculation {
  brut: number;
  socialChargesEmployee: number;
  socialChargesEmployer: number;
  netImposable: number;
  netToPayBeforeTax: number;
  withholdingTaxAmount: number;
  netToPay: number;
  details: {
    health: number;
    retirement: number;
    unemployment: number;
    csgCrds: number;
  };
}

export interface PayrollState {
  company: CompanyInfo;
  employee: EmployeeInfo;
  salary: SalaryData;
  period: string;
}
