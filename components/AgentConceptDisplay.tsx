import React from 'react';
import ReactMarkdown from 'react-markdown';
import Card from './common/Card';

interface AgentConceptDisplayProps {
  concept: string;
}

const AgentConceptDisplay: React.FC<AgentConceptDisplayProps> = ({ concept }) => {
  return (
    <Card className="shadow-xl">
       <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4 text-purple-200">
          3. Conceptual AI Agent/Application
        </h2>
        <div 
          className="bg-slate-700/30 p-4 rounded-md max-h-[60vh] overflow-y-auto custom-scrollbar"
        >
          <div className="prose prose-invert prose-sm sm:prose-base max-w-none">
            <ReactMarkdown>{concept}</ReactMarkdown>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AgentConceptDisplay;