import React from 'react';
import { FiDollarSign, FiTrendingUp, FiDownload } from 'react-icons/fi';

const Financials = () => {
  // Mock data
  const transactions = [
    { id: 'T01', user: 'Alice Johnson', type: 'Subscription', amount: 49.99, date: '2025-09-01' },
    { id: 'T02', user: 'Anonymous', type: 'Donation', amount: 20.00, date: '2025-09-03' },
    { id: 'T03', user: 'Bob Williams', type: 'Subscription', amount: 19.99, date: '2025-09-05' },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">Financials</h1>
      
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-3">
        <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-gray-500">Total Revenue</h3>
            <p className="text-3xl font-bold text-gray-800">$1,234.56</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-gray-500">Subscriptions (This Month)</h3>
            <p className="text-3xl font-bold text-gray-800">$899.99</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-gray-500">Donations (This Month)</h3>
            <p className="text-3xl font-bold text-gray-800">$334.57</p>
        </div>
      </div>
      
      <div className="p-4 bg-white rounded-lg shadow-md md:p-6">
        <div className="flex flex-col justify-between mb-4 sm:flex-row sm:items-center">
          <h2 className="mb-2 text-xl font-semibold sm:mb-0">Recent Transactions</h2>
          <button className="flex items-center self-start justify-center px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 sm:self-auto">
            <FiDownload className="mr-2" />
            Generate Report
          </button>
        </div>
        <div className="overflow-x-auto">
           <table className="min-w-full bg-white">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-xs text-left sm:text-sm">User</th>
                        <th className="px-6 py-3 text-xs text-left sm:text-sm">Type</th>
                        <th className="px-6 py-3 text-xs text-left sm:text-sm">Date</th>
                        <th className="px-6 py-3 text-xs text-right sm:text-sm">Amount</th>
                    </tr>
                </thead>
                <tbody className="text-gray-700">
                    {transactions.map(t => (
                        <tr key={t.id} className="border-b">
                            <td className="px-6 py-3">{t.user}</td>
                            <td className="px-6 py-3">{t.type}</td>
                            <td className="px-6 py-3">{t.date}</td>
                            <td className="px-6 py-3 font-semibold text-right">${t.amount.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};

export default Financials;