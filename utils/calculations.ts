
import { SalaryData, PayrollCalculation } from '../types';

export const calculatePayroll = (data: SalaryData): PayrollCalculation => {
  const hourlyRate = data.baseSalary / 151.67; // Standard 35h month
  const overtimeValue = (data.overtime25 * hourlyRate * 1.25) + (data.overtime50 * hourlyRate * 1.5);
  
  const brut = data.baseSalary + overtimeValue + data.bonuses;

  // Simplified French rates (Average values)
  const rates = {
    health: 0.015,
    retirement: 0.11,
    unemployment: 0.04,
    csgCrds: 0.097 * 0.9825, // 9.7% of 98.25% of gross
    employerGlobal: 0.45 // Global estimate for employer
  };

  const health = brut * rates.health;
  const retirement = brut * rates.retirement;
  const unemployment = brut * rates.unemployment;
  const csgCrds = brut * rates.csgCrds;

  const socialChargesEmployee = health + retirement + unemployment + csgCrds;
  const socialChargesEmployer = brut * rates.employerGlobal;

  const netToPayBeforeTax = brut - socialChargesEmployee + data.transportAllowance;
  
  // Net imposable is usually Net to pay before tax - non-deductible CSG + CSG/CRDS
  const netImposable = netToPayBeforeTax + (brut * 0.029); // Roughly
  
  const withholdingTaxAmount = netImposable * (data.withholdingTaxRate / 100);
  const netToPay = netToPayBeforeTax - withholdingTaxAmount;

  return {
    brut,
    socialChargesEmployee,
    socialChargesEmployer,
    netImposable,
    netToPayBeforeTax,
    withholdingTaxAmount,
    netToPay,
    details: {
      health,
      retirement,
      unemployment,
      csgCrds
    }
  };
};

export const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(val);
};
