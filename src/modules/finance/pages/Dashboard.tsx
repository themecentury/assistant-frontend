import { TrendingUp, TrendingDown, DollarSign, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Balance</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">$24,500.00</h3>
                        </div>
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                            <DollarSign className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-green-600">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span>+12% from last month</span>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Income</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">$5,200.00</h3>
                        </div>
                        <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-green-600">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span>+8% from last month</span>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Expenses</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">$1,850.00</h3>
                        </div>
                        <div className="p-3 bg-red-50 text-red-600 rounded-lg">
                            <TrendingDown className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-red-600">
                        <TrendingDown className="w-4 h-4 mr-1" />
                        <span>+2% from last month</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Transactions */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="font-bold text-gray-900">Recent Transactions</h3>
                        <Link to="/finance/transactions" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                            View All
                        </Link>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-full ${i % 2 === 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                        {i % 2 === 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">Grocery Store</h4>
                                        <p className="text-xs text-gray-500">Today, 2:30 PM</p>
                                    </div>
                                </div>
                                <span className={`font-semibold ${i % 2 === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                                    {i % 2 === 0 ? '+' : '-'}$120.50
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* My Cards / Accounts */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="font-bold text-gray-900">My Accounts</h3>
                        <Link to="/finance/accounts" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                            Manage
                        </Link>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-5 rounded-xl shadow-lg">
                            <div className="flex justify-between items-start mb-8">
                                <CreditCard className="w-6 h-6 opacity-80" />
                                <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded">Main</span>
                            </div>
                            <p className="text-sm opacity-80 mb-1">Total Balance</p>
                            <h4 className="text-2xl font-bold mb-4">$18,350.50</h4>
                            <div className="flex justify-between items-end">
                                <p className="text-sm opacity-80">**** 4589</p>
                                <p className="text-xs opacity-60">Exp 12/28</p>
                            </div>
                        </div>

                        <div className="border border-gray-200 p-4 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                    <DollarSign className="w-5 h-5" />
                                </div>
                                <div>
                                    <h5 className="font-medium text-gray-900">Savings</h5>
                                    <p className="text-xs text-gray-500">**** 9921</p>
                                </div>
                            </div>
                            <span className="font-semibold text-gray-900">$6,149.50</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
