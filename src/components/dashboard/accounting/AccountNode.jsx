import { useState } from 'react';
import { ChevronRight, ChevronDown, FolderOpen, Folder, Hash } from 'lucide-react';

export default function AccountNode({ account, level, selectedAccountId, onSelect, getChildren }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const children = getChildren(account.id);
  const hasChildren = children.length > 0;
  const isSelected = selectedAccountId === account.id;

  return (
    <div>
      <div 
        className={`flex items-center py-2 px-2 rounded-lg cursor-pointer transition-colors ${
          isSelected ? 'bg-primary-50 border border-primary-100' : 'hover:bg-slate-50 border border-transparent'
        }`}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={() => onSelect(account.id)}
      >
        {/* Expand/Collapse Toggle */}
        <div 
          className="w-6 h-6 flex items-center justify-center mr-1"
          onClick={(e) => {
            e.stopPropagation();
            if (hasChildren) setIsExpanded(!isExpanded);
          }}
        >
          {hasChildren ? (
            isExpanded ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />
          ) : (
            <span className="w-4 h-4"></span> // Spacer
          )}
        </div>

        {/* Icon based on account type/children */}
        <div className={`mr-3 flex items-center justify-center ${isSelected ? 'text-primary-600' : 'text-slate-400'}`}>
          {hasChildren ? (
            isExpanded ? <FolderOpen className="w-4 h-4" /> : <Folder className="w-4 h-4" />
          ) : (
            <Hash className="w-4 h-4" />
          )}
        </div>

        {/* Account Name */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm truncate select-none ${hasChildren ? 'font-semibold text-slate-800' : 'font-medium text-slate-700'} ${isSelected ? 'text-primary-700' : ''}`}>
            {account.code ? `${account.code} - ` : ''}{account.name}
          </p>
        </div>
        
        {/* Balance Badge (Optional preview) */}
        {!hasChildren && account.balance !== undefined && (
          <span className={`text-xs select-none font-medium px-2 py-0.5 rounded-full ${
            account.balance >= 0 ? 'bg-slate-100 text-slate-600' : 'bg-red-50 text-red-600'
          }`}>
            ${Math.abs(account.balance).toLocaleString()}
          </span>
        )}
      </div>

      {/* Render Children Recursive */}
      {hasChildren && isExpanded && (
        <div className="mt-1">
          {children.map(child => (
            <AccountNode 
              key={child.id}
              account={child}
              level={level + 1}
              selectedAccountId={selectedAccountId}
              onSelect={onSelect}
              getChildren={getChildren}
            />
          ))}
        </div>
      )}
    </div>
  );
}
