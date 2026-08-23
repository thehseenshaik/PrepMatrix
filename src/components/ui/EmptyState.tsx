import React from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "No results found",
  description = "Try adjusting your search query or clear filters to view more placement preparation items.",
  actionLabel,
  onAction
}) => {
  return (
    <div className="w-full p-8 rounded-3xl bg-white border border-slate-200 shadow-soft text-center space-y-3 max-w-md mx-auto my-6">
      <div className="w-10 h-10 rounded-2xl bg-sky-50 text-[#0EA5E9] flex items-center justify-center mx-auto">
        <SearchX className="w-5 h-5" />
      </div>
      <div>
        <h4 className="text-sm font-extrabold text-[#0F172A]">{title}</h4>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
      </div>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-3.5 py-1.5 rounded-xl bg-sky-50 text-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-white text-xs font-extrabold transition-all border border-sky-200"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
