import React from 'react';
import { Terminal, Shield, Plug, Copy, Download, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Integration() {
  const codeSnippet = `const xtownSecurity = require('xtown-security-middleware');

app.use(xtownSecurity({
  apiKey: process.env.XTOWN_API_KEY
}));`;

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Integration Guide</h1>
        <p className="text-sm text-slate-500 mt-1">Connect your applications to the XTown Security Dashboard.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex gap-4">
        <Shield className="w-6 h-6 text-blue-600 shrink-0" />
        <div>
          <h3 className="font-semibold text-blue-900">Important Information</h3>
          <p className="text-blue-800 text-sm mt-1">
            This dashboard works <strong>only</strong> with applications that integrate our API Security Middleware. 
            Simply entering another website URL (like Flipkart, Amazon, etc.) will NOT monitor their APIs. You must have source code access to install the middleware.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">Quick Start</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Download className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">1. Download Middleware</h3>
              <p className="text-sm text-slate-500 mt-1">Install our NPM package in your project.</p>
            </div>
            <div className="w-full mt-2 relative">
              <div className="bg-slate-900 text-slate-300 text-sm font-mono p-3 rounded-xl text-left">
                npm i xtown-security-middleware
              </div>
              <button 
                onClick={() => copyToClipboard('npm i xtown-security-middleware')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white transition-colors"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
              <Plug className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">2. Configure Setup</h3>
              <p className="text-sm text-slate-500 mt-1">Add the middleware to your Express.js server.</p>
            </div>
            <div className="w-full mt-2 relative">
              <pre className="bg-slate-900 text-slate-300 text-sm font-mono p-4 rounded-xl text-left overflow-x-auto">
                {codeSnippet}
              </pre>
              <button 
                onClick={() => copyToClipboard(codeSnippet)}
                className="absolute right-2 top-4 p-1.5 text-slate-400 hover:text-white transition-colors"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100">
        <h3 className="font-bold text-slate-900 mb-4">Step-by-Step Flow</h3>
        <div className="space-y-4">
          {[
            "Register your Application on the Applications page.",
            "Navigate to API Keys and generate a new key for that application.",
            "Install the middleware in your codebase.",
            "Pass the generated API Key to the middleware configuration.",
            "Run your application server.",
            "The dashboard will automatically start receiving and analyzing request logs!"
          ].map((step, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-medium text-xs flex items-center justify-center mt-0.5">
                {index + 1}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
