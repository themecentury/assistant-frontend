import { useState } from 'react';
import { Plus, CreditCard, MoreVertical, Trash2, Edit2 } from 'lucide-react';
import Modal from '../../../components/Modal';

interface Account {
    id: number;
    name: string;
    balance: number;
    type: string;
    number: string;
    color: string;
}

export default function Accounts() {
    const [accounts, setAccounts] = useState<Account[]>([
        { id: 1, name: 'Main Checking', balance: 18350.50, type: 'Checking', number: '4589', color: 'bg-gray-900' },
        { id: 2, name: 'Savings Goal', balance: 6149.50, type: 'Savings', number: '9921', color: 'bg-blue-600' },
        { id: 3, name: 'Business Expense', balance: 2400.00, type: 'Business', number: '1234', color: 'bg-purple-600' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAccount, setEditingAccount] = useState<Account | null>(null);
    const [formData, setFormData] = useState<Partial<Account>>({
        name: '',
        type: 'Checking',
        balance: 0,
        number: '',
        color: 'bg-gray-900'
    });

    const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

    const colors = [
        { label: 'Black', value: 'bg-gray-900' },
        { label: 'Blue', value: 'bg-blue-600' },
        { label: 'Purple', value: 'bg-purple-600' },
        { label: 'Green', value: 'bg-emerald-600' },
        { label: 'Red', value: 'bg-rose-600' },
    ];

    const handleOpenModal = (account?: Account) => {
        if (account) {
            setEditingAccount(account);
            setFormData(account);
        } else {
            setEditingAccount(null);
            setFormData({
                name: '',
                type: 'Checking',
                balance: 0,
                number: '',
                color: 'bg-gray-900'
            });
        }
        setIsModalOpen(true);
        setActiveDropdown(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingAccount) {
            setAccounts(accounts.map(acc => acc.id === editingAccount.id ? { ...acc, ...formData } as Account : acc));
        } else {
            setAccounts([...accounts, { ...formData, id: Date.now() } as Account]);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this account?')) {
            setAccounts(accounts.filter(acc => acc.id !== id));
        }
        setActiveDropdown(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">My Accounts</h2>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Add Account
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {accounts.map((account) => (
                    <div key={account.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-all relative">
                        <div className={`p-6 ${account.color} text-white`}>
                            <div className="flex justify-between items-start mb-6">
                                <CreditCard className="w-8 h-8 opacity-80" />
                                <div className="relative">
                                    <button
                                        onClick={() => setActiveDropdown(activeDropdown === account.id ? null : account.id)}
                                        className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
                                    >
                                        <MoreVertical className="w-5 h-5" />
                                    </button>

                                    {activeDropdown === account.id && (
                                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-10 text-gray-700">
                                            <button
                                                onClick={() => handleOpenModal(account)}
                                                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 w-full text-left text-sm"
                                            >
                                                <Edit2 className="w-4 h-4" /> Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(account.id)}
                                                className="flex items-center gap-2 px-4 py-2 hover:bg-red-50 text-red-600 w-full text-left text-sm"
                                            >
                                                <Trash2 className="w-4 h-4" /> Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm opacity-80">{account.name}</p>
                                <h3 className="text-2xl font-bold">${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
                            </div>
                            <div className="mt-6 flex justify-between items-end opacity-80">
                                <p className="text-xs uppercase tracking-wider">{account.type}</p>
                                <p className="text-xs font-mono">**** {account.number}</p>
                            </div>
                        </div>
                        <div className="p-4 bg-gray-50 flex justify-between items-center text-sm">
                            <span className="text-gray-500">Last updated: Just now</span>
                            <button
                                onClick={() => handleOpenModal(account)}
                                className="text-blue-600 font-medium hover:text-blue-700"
                            >
                                View Details
                            </button>
                        </div>
                    </div>
                ))}

                {/* Add New Placeholder */}
                <button
                    onClick={() => handleOpenModal()}
                    className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all text-gray-400 hover:text-blue-600 min-h-[220px]"
                >
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                        <Plus className="w-6 h-6" />
                    </div>
                    <span className="font-medium">Link New Account</span>
                </button>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingAccount ? "Edit Account" : "Add New Account"}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Account Name</label>
                        <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Main Checking"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="Checking">Checking</option>
                                <option value="Savings">Savings</option>
                                <option value="Business">Business</option>
                                <option value="Investment">Investment</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last 4 Digits</label>
                            <input
                                type="text"
                                maxLength={4}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.number}
                                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                                placeholder="0000"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Balance</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.balance}
                                onChange={(e) => setFormData({ ...formData, balance: parseFloat(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Style</label>
                        <div className="flex gap-2">
                            {colors.map((color) => (
                                <button
                                    key={color.value}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, color: color.value })}
                                    className={`w-8 h-8 rounded-full ${color.value} ${formData.color === color.value ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`}
                                    title={color.label}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transaction-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transaction-colors"
                        >
                            {editingAccount ? 'Save Changes' : 'Create Account'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
