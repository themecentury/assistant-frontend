import { User, Mail, Globe } from 'lucide-react';

export default function Profile() {
    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-2xl">
                        JD
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
                        <p className="text-gray-500">john.doe@example.com</p>
                        <div className="mt-2 flex gap-2">
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                                Active
                            </span>
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                                Admin
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Info */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b border-gray-50 flex items-center gap-2">
                        <User className="w-5 h-5 text-gray-400" />
                        <h3 className="font-semibold text-gray-900">Personal Information</h3>
                    </div>
                    <div className="p-4 space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-500 uppercase">Full Name</label>
                            <p className="text-gray-900">John Doe</p>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-500 uppercase">Email</label>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-400" />
                                <p className="text-gray-900">john.doe@example.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b border-gray-50 flex items-center gap-2">
                        <Globe className="w-5 h-5 text-gray-400" />
                        <h3 className="font-semibold text-gray-900">Preferences</h3>
                    </div>
                    <div className="p-4 space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-900">Currency</p>
                                <p className="text-sm text-gray-500">Display currency for finance</p>
                            </div>
                            <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
                                <option>USD ($)</option>
                                <option>EUR (€)</option>
                                <option>GBP (£)</option>
                            </select>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-900">Timezone</p>
                                <p className="text-sm text-gray-500">Your local timezone</p>
                            </div>
                            <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
                                <option>UTC-5 (EST)</option>
                                <option>UTC+0 (GMT)</option>
                                <option>UTC+1 (CET)</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
