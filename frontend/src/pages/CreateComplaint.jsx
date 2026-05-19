import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { FileText, MapPin, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import api from '../services/api';

const CreateComplaint = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
  });
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const navigate = useNavigate();

  const categories = [
    'Infrastructure',
    'Utility',
    'Sanitation',
    'Security',
    'Noise',
    'Other'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.category || !formData.location) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      // Step 1: Get AI Analysis
      const aiResponse = await api.post('/ai/analyze', {
        title: formData.title,
        description: formData.description,
      });

      const aiData = aiResponse.data;
      setAiResult(aiData);

      // Step 2: Save Complaint
      const complaintData = {
        ...formData,
        priority: aiData.priority,
        department: aiData.department,
        aiSummary: aiData.summary,
        aiResponse: aiData.response,
      };

      await api.post('/complaints', complaintData);
      
      toast.success('Complaint registered successfully!');
      
      // Navigate after a short delay to let user see AI response
      setTimeout(() => {
        navigate('/dashboard');
      }, 4000);

    } catch (error) {
      console.error(error);
      toast.error('Failed to register complaint');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Register a Complaint</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Our AI will automatically route your issue to the correct department.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Complaint Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Broken Streetlight on Main St."
                  className="block w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <div className="relative">
                  <textarea
                    name="description"
                    rows={5}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Provide details about the issue..."
                    className="block w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors resize-none"
                  />
                  <FileText className="absolute top-3 right-3 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors"
                  >
                    <option value="" disabled>Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Location
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Enter exact location"
                      className="block w-full pl-10 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors"
                    />
                    <MapPin className="absolute top-3.5 left-3 w-5 h-5 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 font-medium disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-600/30"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    AI is analyzing your complaint...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Submit & Analyze
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* AI Analysis Result Panel */}
        <div className="md:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={aiResult ? { opacity: 1, x: 0 } : { opacity: 0.5, x: 0 }}
            className={`rounded-2xl p-6 border ${
              aiResult 
                ? 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800 shadow-md' 
                : 'bg-slate-50 border-slate-200 dark:bg-slate-800/50 dark:border-slate-700'
            }`}
          >
            <div className="flex items-center mb-4 text-blue-600 dark:text-blue-400 font-bold">
              <Sparkles className="w-5 h-5 mr-2" />
              AI Assistant
            </div>
            
            {aiResult ? (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Priority Detected</h4>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${
                    aiResult.priority === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                    aiResult.priority === 'Medium' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                    'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                  }`}>
                    {aiResult.priority}
                  </span>
                </div>
                
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Assigned Department</h4>
                  <p className="text-slate-800 dark:text-white font-medium">{aiResult.department}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Summary</h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm italic">"{aiResult.summary}"</p>
                </div>

                <div className="pt-4 border-t border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-white block mb-1">Automated Response:</span>
                    {aiResult.response}
                  </p>
                </div>
                
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-4 text-center">
                  Redirecting to dashboard...
                </p>
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Submit your complaint to see AI analysis, including automatic priority assignment and department routing.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CreateComplaint;
