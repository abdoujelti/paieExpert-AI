
import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import PaySlipPreview from './components/PaySlipPreview';
import { PayrollState, PayrollCalculation } from './types';
import { calculatePayroll } from './utils/calculations';
import { analyzePayroll } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<PayrollState>({
    company: {
      name: 'SARL INNOVATION TECH',
      address: '42 Avenue de la République, 75011 Paris',
      siret: '123 456 789 00010',
      codeApe: '6201Z'
    },
    employee: {
      firstName: 'Jean',
      lastName: 'Dupont',
      ssn: '1 85 01 75 001 002 03',
      position: 'Développeur Senior',
      level: 'Cadre - Niveau 3',
      entryDate: '2022-01-15'
    },
    salary: {
      baseSalary: 3500,
      hoursWorked: 151.67,
      overtime25: 0,
      overtime50: 0,
      bonuses: 200,
      transportAllowance: 40,
      withholdingTaxRate: 7.5
    },
    period: '2024-10'
  });

  const [calculation, setCalculation] = useState<PayrollCalculation>(calculatePayroll(state.salary));
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    setCalculation(calculatePayroll(state.salary));
  }, [state.salary]);

  const handleInputChange = (category: keyof PayrollState, field: string, value: string | number) => {
    setState(prev => ({
      ...prev,
      [category]: {
        ...(prev[category] as any),
        [field]: value
      }
    }));
  };

  const triggerAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await analyzePayroll(state, calculation);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Layout>
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-1 space-y-6 no-print">
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 text-indigo-900 flex items-center">
              <span className="mr-2">🏢</span> Entreprise & Salarié
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Entreprise</label>
                <input 
                  type="text" 
                  value={state.company.name}
                  onChange={(e) => handleInputChange('company', 'name', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Nom du Salarié</label>
                <input 
                  type="text" 
                  value={state.employee.lastName}
                  onChange={(e) => handleInputChange('employee', 'lastName', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Poste</label>
                <input 
                  type="text" 
                  value={state.employee.position}
                  onChange={(e) => handleInputChange('employee', 'position', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 text-indigo-900 flex items-center">
              <span className="mr-2">💰</span> Éléments de Rémunération
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Salaire de Base (€)</label>
                <input 
                  type="number" 
                  value={state.salary.baseSalary}
                  onChange={(e) => handleInputChange('salary', 'baseSalary', parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Heures Supp 25%</label>
                  <input 
                    type="number" 
                    value={state.salary.overtime25}
                    onChange={(e) => handleInputChange('salary', 'overtime25', parseFloat(e.target.value) || 0)}
                    className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Primes (€)</label>
                  <input 
                    type="number" 
                    value={state.salary.bonuses}
                    onChange={(e) => handleInputChange('salary', 'bonuses', parseFloat(e.target.value) || 0)}
                    className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Taux Prélèvement à la source (%)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={state.salary.withholdingTaxRate}
                  onChange={(e) => handleInputChange('salary', 'withholdingTaxRate', parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl shadow-sm border border-indigo-100">
             <h2 className="text-lg font-semibold mb-3 text-indigo-900 flex items-center">
              <span className="mr-2">🤖</span> Assistant IA
            </h2>
            <p className="text-sm text-indigo-700 mb-4">
              Analysez la structure de paie pour comprendre les cotisations et identifier des opportunités.
            </p>
            <button 
              onClick={triggerAnalysis}
              disabled={isAnalyzing}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition disabled:opacity-50"
            >
              {isAnalyzing ? "Analyse en cours..." : "Lancer l'Analyse IA"}
            </button>
            {analysis && (
              <div className="mt-4 p-4 bg-white border border-indigo-100 rounded-lg text-sm text-gray-700 whitespace-pre-line shadow-inner overflow-y-auto max-h-60 prose prose-sm">
                {analysis}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Preview & Sticky Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="sticky top-4 z-10 no-print flex justify-end space-x-3 mb-4">
            <button 
              onClick={handlePrint}
              className="flex items-center space-x-2 bg-white border border-gray-200 hover:border-indigo-500 text-gray-700 hover:text-indigo-600 px-4 py-2 rounded-lg transition shadow-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span>Imprimer PDF</span>
            </button>
            <button 
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition shadow-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              <span>Sauvegarder</span>
            </button>
          </div>

          <PaySlipPreview state={state} calculation={calculation} />
        </div>
      </div>
    </Layout>
  );
};

export default App;
