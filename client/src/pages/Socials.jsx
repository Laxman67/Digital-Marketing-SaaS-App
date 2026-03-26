import { useState, useEffect } from "react"
import DashboardLayout from "../layouts/DashboardLayout"
import { Plus, Check, X, Key, User, Shield } from "lucide-react"
import { SocialIcon } from 'react-social-icons';


const Socials = () => {
    const [connectedAccounts, setConnectedAccounts] = useState([])
    const [loading, setLoading] = useState(false)

    // Mock data - in real app, this would come from your API
    useEffect(() => {
        const savedAccounts = localStorage.getItem('socialAccounts')
        if (savedAccounts) {
            setConnectedAccounts(JSON.parse(savedAccounts))
        }
    }, [])

    const saveAccounts = (accounts) => {
        setConnectedAccounts(accounts)
        localStorage.setItem('socialAccounts', JSON.stringify(accounts))
    }

    const handleConnect = async (platform) => {
        setLoading(true)

        // Simulate OAuth flow - in real app, this would open OAuth popup


        setTimeout(() => {
            window.open(
                "http://localhost:5173/",
                "_blank",
                "width=500,height=800,left=200,top=100"
            );
            const newAccount = {
                id: Date.now(),
                platform,
                account_id: `${platform}_${Date.now()}`,
                access_token: `mock_access_token_${Date.now()}`,
                refresh_token: `mock_refresh_token_${Date.now()}`,
                connected_at: new Date().toISOString(),
                status: 'connected'
            }

            const updatedAccounts = [...connectedAccounts.filter(acc => acc.platform !== platform), newAccount]
            saveAccounts(updatedAccounts)
            setLoading(false)
        }, 1500)
    }

    const handleDisconnect = (platform) => {
        const updatedAccounts = connectedAccounts.filter(acc => acc.platform !== platform)
        saveAccounts(updatedAccounts)
    }

    const getPlatformIcon = (platform) => {
        switch (platform) {
            case 'google': return <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">G</div>
            case 'facebook': return <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">F</div>
            case 'instagram': return <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">I</div>
            default: return <User className="w-5 h-5 text-gray-600" />
        }
    }

    const getPlatformColor = (platform) => {
        switch (platform) {
            case 'google': return 'bg-blue-50 border-blue-200 hover:bg-blue-100'
            case 'facebook': return 'bg-blue-50 border-blue-200 hover:bg-blue-100'
            case 'instagram': return 'bg-pink-50 border-pink-200 hover:bg-pink-100'
            default: return 'bg-gray-50 border-gray-200 hover:bg-gray-100'
        }
    }

    const platforms = [
        { name: 'google', label: 'Google', description: 'Connect your Google account' },
        { name: 'facebook', label: 'Facebook', description: 'Connect your Facebook page' },
        { name: 'instagram', label: 'Instagram', description: 'Connect your Instagram business account' }
    ]

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Social Accounts</h1>
                    <p className="text-gray-600">Connect your social media accounts to enable automated posting and analytics</p>
                </div>

                {/* Connected Accounts Summary */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-green-600" />
                            Connected Accounts
                        </h2>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            {connectedAccounts.length} Active
                        </span>
                    </div>

                    {connectedAccounts.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No social accounts connected yet</p>
                    ) : (
                        <div className="space-y-3">
                            {connectedAccounts.map((account) => (
                                <div key={account.id} className={`flex items-center justify-between p-4 rounded-lg border ${getPlatformColor(account.platform)}`}>
                                    <div className="flex items-center gap-3">
                                        {getPlatformIcon(account.platform)}
                                        <div>
                                            <p className="font-medium text-gray-900 capitalize">{account.platform}</p>
                                            <p className="text-sm text-gray-600">ID: {account.account_id}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="flex items-center gap-1 text-green-600 text-sm">
                                            <Check className="w-4 h-4" />
                                            Connected
                                        </span>
                                        <button
                                            onClick={() => handleDisconnect(account.platform)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Disconnect account"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Available Platforms */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Platforms</h2>
                    <div className="grid gap-4">
                        {platforms.map((platform) => {
                            const isConnected = connectedAccounts.some(acc => acc.platform === platform.name)
                            return (
                                <div
                                    key={platform.name}
                                    className={`flex items-center justify-between p-4 rounded-lg border transition-all ${isConnected
                                        ? 'bg-gray-50 border-gray-200 opacity-60'
                                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        {getPlatformIcon(platform.name)}
                                        <div>
                                            <h3 className="font-medium text-gray-900">{platform.label}</h3>
                                            <p className="text-sm text-gray-600">{platform.description}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleConnect(platform.name)}
                                        disabled={isConnected || loading}
                                        className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${isConnected
                                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                            : 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed'
                                            }`}
                                    >
                                        {isConnected ? (
                                            <>
                                                <Check className="w-4 h-4" />
                                                Connected
                                            </>
                                        ) : (
                                            <>
                                                <Plus className="w-4 h-4" />
                                                Connect
                                            </>
                                        )}
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Token Information */}
                {connectedAccounts.length > 0 && (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Key className="w-5 h-5 text-gray-600" />
                            Stored Tokens
                        </h2>
                        <div className="space-y-3">
                            {connectedAccounts.map((account) => (
                                <div key={account.id} className="bg-gray-50 rounded-lg p-4">
                                    <h4 className="font-medium text-gray-900 mb-2 capitalize">{account.platform} Tokens</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                                        <div>
                                            <span className="font-medium text-gray-700">Access Token:</span>
                                            <p className="text-gray-600 font-mono text-xs break-all">{account.access_token}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700">Refresh Token:</span>
                                            <p className="text-gray-600 font-mono text-xs break-all">{account.refresh_token}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700">Account ID:</span>
                                            <p className="text-gray-600 font-mono text-xs">{account.account_id}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700">Connected:</span>
                                            <p className="text-gray-600 text-xs">{new Date(account.connected_at).toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}

export default Socials