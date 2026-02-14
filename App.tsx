
import React, { useState, useCallback } from 'react';
import ScenarioInput from './components/ScenarioInput';
import PlanDisplay from './components/PlanDisplay';
import AgentConceptDisplay from './components/AgentConceptDisplay';
import { generatePlanFromScenario, generateAgentConceptFromPlan } from './services/geminiService';
import Card from './components/common/Card';
import Button from './components/common/Button'; // Using the custom button

const App: React.FC = () => {
  const [scenario, setScenario] = useState<string>('');
  const [plan, setPlan] = useState<string | null>(null);
  const [agentConcept, setAgentConcept] = useState<string | null>(null);
  
  const [isLoadingPlan, setIsLoadingPlan] = useState<boolean>(false);
  const [isLoadingAgentConcept, setIsLoadingAgentConcept] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePlan = useCallback(async (currentScenario: string) => {
    if (!currentScenario.trim()) {
      setError("Scenario cannot be empty.");
      return;
    }
    setIsLoadingPlan(true);
    setError(null);
    setPlan(null); // Clear previous plan
    setAgentConcept(null); // Clear previous agent concept
    try {
      const generatedPlan = await generatePlanFromScenario(currentScenario);
      setPlan(generatedPlan);
    } catch (err) {
      if (err instanceof Error) {
        setError(`Failed to generate plan: ${err.message}`);
      } else {
        setError("Failed to generate plan: An unknown error occurred.");
      }
      console.error(err);
    } finally {
      setIsLoadingPlan(false);
    }
  }, []);

  const handleGenerateAgentConcept = useCallback(async () => {
    if (!plan) {
      setError("A plan must be generated first.");
      return;
    }
    setIsLoadingAgentConcept(true);
    setError(null);
    setAgentConcept(null); // Clear previous agent concept
    try {
      const generatedConcept = await generateAgentConceptFromPlan(plan);
      setAgentConcept(generatedConcept);
    } catch (err) {
      if (err instanceof Error) {
        setError(`Failed to generate agent concept: ${err.message}`);
      } else {
        setError("Failed to generate agent concept: An unknown error occurred.");
      }
      console.error(err);
    } finally {
      setIsLoadingAgentConcept(false);
    }
  }, [plan]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-gray-100 p-4 sm:p-8 flex flex-col items-center selection:bg-pink-500 selection:text-white">
      <header className="mb-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Industry Scenario to <span className="text-pink-400">AI Concept</span> Generator
        </h1>
        <p className="mt-2 text-lg text-purple-300">
          Transform your industry scenarios into actionable plans and AI agent concepts.
        </p>
      </header>

      <main className="w-full max-w-3xl space-y-8">
        {error && (
          <Card className="p-4 bg-red-500/30 border-red-500/50">
            <p className="text-red-100 font-semibold">Error:</p>
            <p className="text-red-200">{error}</p>
          </Card>
        )}

        <ScenarioInput
          onGeneratePlan={handleGeneratePlan}
          isLoading={isLoadingPlan}
          initialScenario={scenario}
          onScenarioChange={setScenario}
        />

        {plan && (
          <div className="space-y-6">
            <PlanDisplay plan={plan} />
            <div className="text-center">
              <Button
                onClick={handleGenerateAgentConcept}
                isLoading={isLoadingAgentConcept}
                disabled={isLoadingAgentConcept || !plan}
                variant="secondary"
              >
                Generate AI Agent Concept
              </Button>
            </div>
          </div>
        )}

        {agentConcept && (
          <AgentConceptDisplay concept={agentConcept} />
        )}
      </main>
      <footer className="mt-12 text-center text-sm text-purple-400">
        <p>&copy; {new Date().getFullYear()} AI Concept Generator. Powered by Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
