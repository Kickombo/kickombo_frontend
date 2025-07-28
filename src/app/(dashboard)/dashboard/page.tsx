'use client'

import { useAuthStore } from '@/stores/authStore'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const { user, isAuthenticated, logout } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-soccer-green mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-soccer-green">⚽ SoccerVerse</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user.username}!</span>
              <button
                onClick={() => {
                  logout()
                  router.push('/')
                }}
                className="btn-secondary text-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Your Profile</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Username</p>
                  <p className="font-medium">{user.username}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Credibility Score</p>
                  <p className="font-medium text-soccer-green">{user.credibility_score}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-medium">
                    {user.is_verified ? (
                      <span className="text-soccer-green">✓ Verified</span>
                    ) : (
                      <span className="text-soccer-yellow">Pending Verification</span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <h2 className="text-xl font-semibold mb-4">Create a Kick</h2>
              <div className="space-y-4">
                <textarea
                  placeholder="What's on your mind about soccer?"
                  className="input-field min-h-[100px] resize-none"
                />
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <button className="text-soccer-green hover:text-soccer-blue">
                      📷 Add Media
                    </button>
                    <button className="text-soccer-green hover:text-soccer-blue">
                      🏷️ Add Hashtags
                    </button>
                  </div>
                  <button className="btn-primary">Post Kick</button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-soccer-green rounded-full flex items-center justify-center text-white font-semibold">
                    S
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-semibold">soccerfan</span>
                      <span className="text-gray-500 text-sm">2 hours ago</span>
                    </div>
                    <p className="text-gray-800 mb-3">
                      What a game! Manchester United vs Liverpool was absolutely incredible. 
                      The tactical changes in the second half completely changed the momentum. 
                      #MUNvsLIV #PremierLeague
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <button className="hover:text-soccer-green">👍 Like</button>
                      <button className="hover:text-soccer-green">🔄 Rekick</button>
                      <button className="hover:text-soccer-green">💬 Comment</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-soccer-blue rounded-full flex items-center justify-center text-white font-semibold">
                    A
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-semibold">analyst_pro</span>
                      <span className="text-gray-500 text-sm">4 hours ago</span>
                    </div>
                    <p className="text-gray-800 mb-3">
                      My prediction for tonight's Champions League match: 
                      Real Madrid 2-1 Bayern Munich. The midfield battle will be key. 
                      #UCL #RealMadrid #BayernMunich
                    </p>
                    <div className="bg-soccer-green/10 border border-soccer-green/20 rounded-lg p-3 mb-3">
                      <p className="text-sm font-medium text-soccer-green">Prediction: Real Madrid 2-1 Bayern Munich</p>
                      <p className="text-xs text-gray-600">Confidence: 85%</p>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <button className="hover:text-soccer-green">👍 Like</button>
                      <button className="hover:text-soccer-green">🔄 Rekick</button>
                      <button className="hover:text-soccer-green">💬 Comment</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
} 