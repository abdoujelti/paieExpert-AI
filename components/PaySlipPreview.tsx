
import React from 'react';
import { PayrollState, PayrollCalculation } from '../types';
import { formatCurrency } from '../utils/calculations';

interface Props {
  state: PayrollState;
  calculation: PayrollCalculation;
}

const PaySlipPreview: React.FC<Props> = ({ state, calculation }) => {
  const { company, employee, salary, period } = state;

  return (
    <div className="bg-white p-8 border border-gray-300 shadow-lg rounded-sm max-w-4xl mx-auto text-xs sm:text-sm font-mono text-gray-800">
      {/* Header */}
      <div className="flex justify-between border-b-2 border-gray-800 pb-4 mb-6">
        <div>
          <h2 className="text-lg font-bold uppercase mb-1">{company.name || 'Nom de l\'entreprise'}</h2>
          <p>{company.address || 'Adresse de l\'entreprise'}</p>
          <p>SIRET: {company.siret || '000 000 000 00000'}</p>
          <p>APE: {company.codeApe || '0000Z'}</p>
        </div>
        <div className="text-right">
          <h1 className="text-xl font-bold mb-2">BULLETIN DE PAIE</h1>
          <p className="font-bold">Période : {period || 'Mois/Année'}</p>
          <p>Paiement le : 30/{period.split('-')[1] || 'MM'}/2024</p>
        </div>
      </div>

      {/* Employee Info */}
      <div className="grid grid-cols-2 gap-8 mb-6 p-4 border border-gray-200 bg-gray-50">
        <div>
          <p className="font-bold text-gray-500 mb-1">SALARIÉ</p>
          <p className="text-base font-bold">{employee.lastName} {employee.firstName}</p>
          <p>Matricule: 2024-001</p>
          <p>SSN: {employee.ssn}</p>
          <p>Entrée: {employee.entryDate}</p>
        </div>
        <div>
          <p className="font-bold text-gray-500 mb-1">EMPLOI</p>
          <p><span className="font-semibold">Poste :</span> {employee.position}</p>
          <p><span className="font-semibold">Niveau :</span> {employee.level}</p>
          <p><span className="font-semibold">Base :</span> 151.67 H</p>
        </div>
      </div>

      {/* Details Table */}
      <table className="w-full mb-6 border-collapse">
        <thead className="bg-gray-100 border-t border-b border-gray-800 text-left">
          <tr>
            <th className="py-2 px-1">RUBRIQUE</th>
            <th className="py-2 px-1 text-right">BASE</th>
            <th className="py-2 px-1 text-right">TAUX</th>
            <th className="py-2 px-1 text-right">PART SAL.</th>
            <th className="py-2 px-1 text-right">PART PATR.</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          <tr>
            <td className="py-1 px-1">Salaire de base</td>
            <td className="py-1 px-1 text-right">{salary.baseSalary.toFixed(2)}</td>
            <td className="py-1 px-1 text-right">1.00</td>
            <td className="py-1 px-1 text-right">{formatCurrency(salary.baseSalary)}</td>
            <td className="py-1 px-1 text-right"></td>
          </tr>
          {salary.overtime25 > 0 && (
            <tr>
              <td className="py-1 px-1">Heures Supp 25%</td>
              <td className="py-1 px-1 text-right">{salary.overtime25}</td>
              <td className="py-1 px-1 text-right">1.25</td>
              <td className="py-1 px-1 text-right">{formatCurrency(salary.overtime25 * (salary.baseSalary / 151.67) * 1.25)}</td>
              <td className="py-1 px-1 text-right"></td>
            </tr>
          )}
          {salary.bonuses > 0 && (
            <tr>
              <td className="py-1 px-1">Primes / Gratifications</td>
              <td className="py-1 px-1 text-right">1.00</td>
              <td className="py-1 px-1 text-right">-</td>
              <td className="py-1 px-1 text-right">{formatCurrency(salary.bonuses)}</td>
              <td className="py-1 px-1 text-right"></td>
            </tr>
          )}
          <tr className="bg-gray-50 font-bold border-t border-gray-300">
            <td className="py-2 px-1 uppercase">Total Salaire Brut</td>
            <td colSpan={2}></td>
            <td className="py-2 px-1 text-right">{formatCurrency(calculation.brut)}</td>
            <td className="py-2 px-1 text-right">{formatCurrency(calculation.socialChargesEmployer)}</td>
          </tr>
          {/* Deductions */}
          <tr>
            <td className="py-1 px-1 italic">Santé</td>
            <td className="py-1 px-1 text-right">{calculation.brut.toFixed(2)}</td>
            <td className="py-1 px-1 text-right">1.50%</td>
            <td className="py-1 px-1 text-right">-{formatCurrency(calculation.details.health)}</td>
            <td className="py-1 px-1 text-right"></td>
          </tr>
          <tr>
            <td className="py-1 px-1 italic">Retraite</td>
            <td className="py-1 px-1 text-right">{calculation.brut.toFixed(2)}</td>
            <td className="py-1 px-1 text-right">11.00%</td>
            <td className="py-1 px-1 text-right">-{formatCurrency(calculation.details.retirement)}</td>
            <td className="py-1 px-1 text-right"></td>
          </tr>
          <tr>
            <td className="py-1 px-1 italic">Chômage</td>
            <td className="py-1 px-1 text-right">{calculation.brut.toFixed(2)}</td>
            <td className="py-1 px-1 text-right">4.00%</td>
            <td className="py-1 px-1 text-right">-{formatCurrency(calculation.details.unemployment)}</td>
            <td className="py-1 px-1 text-right"></td>
          </tr>
          <tr>
            <td className="py-1 px-1 italic">CSG / CRDS</td>
            <td className="py-1 px-1 text-right">{(calculation.brut * 0.9825).toFixed(2)}</td>
            <td className="py-1 px-1 text-right">9.70%</td>
            <td className="py-1 px-1 text-right">-{formatCurrency(calculation.details.csgCrds)}</td>
            <td className="py-1 px-1 text-right"></td>
          </tr>
        </tbody>
      </table>

      {/* Summary Footer */}
      <div className="grid grid-cols-2 gap-4">
        <div className="border border-gray-200 p-3 space-y-1">
          <div className="flex justify-between">
            <span>Net Imposable:</span>
            <span className="font-bold">{formatCurrency(calculation.netImposable)}</span>
          </div>
          <div className="flex justify-between">
            <span>Prélèvement à la source ({salary.withholdingTaxRate}%):</span>
            <span className="font-bold">-{formatCurrency(calculation.withholdingTaxAmount)}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>Cumul Brut Annuel:</span>
            <span>{formatCurrency(calculation.brut * 12)}</span>
          </div>
        </div>
        <div className="bg-indigo-900 text-white p-4 flex flex-col justify-center items-center rounded-sm">
          <p className="text-sm font-bold uppercase tracking-wider mb-1">NET À PAYER</p>
          <p className="text-3xl font-extrabold">{formatCurrency(calculation.netToPay)}</p>
        </div>
      </div>

      <div className="mt-8 text-[10px] text-gray-500 border-t border-gray-100 pt-2 flex justify-between">
        <p>Dans votre intérêt, conservez ce bulletin sans limitation de durée.</p>
        <p>Généré via PaieExpert AI</p>
      </div>
    </div>
  );
};

export default PaySlipPreview;
