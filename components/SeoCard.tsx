import React, { useState } from 'react';
import { Copy, Check } from './Icons';

interface SeoCardProps {
  title: string;
  icon: React.ReactNode;
  content: string | string[];
  isList?: boolean;
  delay?: number;
}

const SeoCard: React.FC<SeoCardProps> = ({ title, icon, content, isList = false, delay = 0 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    let textToCopy = "";
    if (Array.isArray(content)) {
      textToCopy = content.join(", ");
    } else {
      textToCopy = content;
    }

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'backwards' }}
    >
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm uppercase tracking-wide">
          <span className="text-primary-600">{icon}</span>
          {title}
        </div>
        <button 
          onClick={handleCopy}
          className="text-slate-400 hover:text-primary-600 transition-colors p-1 rounded-md hover:bg-white"
          title="Copier"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
      <div className="p-4">
        {isList && Array.isArray(content) ? (
          <div className="flex flex-wrap gap-2">
            {content.map((item, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700 border border-primary-100"
              >
                {item}
              </span>
            ))}
          </div>
        ) : Array.isArray(content) ? (
            <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm">
                 {content.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
        ) : (
          <p className="text-slate-700 text-sm leading-relaxed font-medium break-words">
            {content}
          </p>
        )}
      </div>
    </div>
  );
};

export default SeoCard;