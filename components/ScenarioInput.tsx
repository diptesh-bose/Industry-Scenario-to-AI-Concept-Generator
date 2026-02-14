
import React, { useState } from 'react';
import Card from './common/Card';
import Button from './common/Button';

interface ScenarioInputProps {
  onGeneratePlan: (scenario: string) => void;
  isLoading: boolean;
  initialScenario: string;
  onScenarioChange: (scenario: string) => void;
}

const ScenarioInput: React.FC<ScenarioInputProps> = ({ onGeneratePlan, isLoading, initialScenario, onScenarioChange }) => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGeneratePlan(initialScenario);
  };

  return (
    <Card className="p-6 shadow-xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="scenario" className="block text-lg font-semibold mb-2 text-purple-200">
            1. Describe Your Industry Scenario
          </label>
          <textarea
            id="scenario"
            value={initialScenario}
            onChange={(e) => onScenarioChange(e.target.value)}
            placeholder="E.g., A retail company wants to improve customer retention by personalizing marketing campaigns based on purchase history and browsing behavior..."
            rows={8}
            className="w-full p-3 bg-slate-700/50 text-gray-100 border border-purple-500 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors duration-150 custom-scrollbar"
            required
          />
          <p className="mt-1 text-sm text-purple-400">
            Provide a detailed description of the situation, challenge, or opportunity.
          </p>
        </div>
        <div className="text-right">
          <Button type="submit" isLoading={isLoading} disabled={isLoading || !initialScenario.trim()} variant="primary">
            Generate Plan
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default ScenarioInput;
