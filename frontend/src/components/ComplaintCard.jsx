import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Tag, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';

const ComplaintCard = ({ complaint }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved':
        return 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'In Progress':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400';
      default:
        return 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400';
      case 'Medium':
        return 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400';
      default:
        return 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400';
    }
  };

  const StatusIcon = ({ status }) => {
    switch (status) {
      case 'Resolved':
        return <CheckCircle2 className="w-4 h-4 mr-1" />;
      case 'In Progress':
        return <Clock className="w-4 h-4 mr-1" />;
      default:
        return <AlertCircle className="w-4 h-4 mr-1" />;
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 transition-all hover:shadow-md"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white line-clamp-1">{complaint.title}</h3>
        <div className="flex space-x-2 shrink-0 ml-2">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(complaint.priority)}`}>
            {complaint.priority} Priority
          </span>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(complaint.status)}`}>
            <StatusIcon status={complaint.status} />
            {complaint.status}
          </span>
        </div>
      </div>

      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
        {complaint.description}
      </p>

      {complaint.aiSummary && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/50">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            <span className="font-semibold mr-1">AI Summary:</span>
            {complaint.aiSummary}
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-500 dark:text-slate-400 mt-auto pt-4 border-t border-slate-100 dark:border-slate-700">
        <div className="flex items-center">
          <MapPin className="w-4 h-4 mr-2 shrink-0" />
          <span className="truncate">{complaint.location}</span>
        </div>
        <div className="flex items-center">
          <Tag className="w-4 h-4 mr-2 shrink-0" />
          <span className="truncate">{complaint.category}</span>
        </div>
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-2 shrink-0" />
          <span className="truncate">{formatDate(complaint.createdAt)}</span>
        </div>
        <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium">
          <span className="truncate">Assigned to: {complaint.department}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ComplaintCard;
