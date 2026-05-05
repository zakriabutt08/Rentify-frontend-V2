import AccountNode from './AccountNode';

export default function AccountTree({ accounts, selectedAccountId, onSelect }) {
  // Get children for a specific parent ID
  const getChildren = (parentId) => {
    return accounts.filter(acc => acc.parentId === parentId).sort((a, b) => a.name.localeCompare(b.name));
  };

  // Root accounts have no parentId
  const rootAccounts = getChildren(null);

  if (rootAccounts.length === 0) {
    return (
      <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
        <p className="text-slate-500 text-sm">No accounts found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {rootAccounts.map(account => (
        <AccountNode 
          key={account.id}
          account={account}
          level={0}
          selectedAccountId={selectedAccountId}
          onSelect={onSelect}
          getChildren={getChildren}
        />
      ))}
    </div>
  );
}
