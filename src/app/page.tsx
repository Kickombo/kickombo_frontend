import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-soccer-green to-soccer-blue">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-6">
            ⚽ SoccerVerse
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            The ultimate social platform for soccer fans. Share kicks, make predictions, 
            and engage with the global soccer community.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/auth/login"
              className="bg-white text-soccer-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/auth/register"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-soccer-green transition-colors"
            >
              Join SoccerVerse
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-2">Share Kicks</h3>
              <p className="text-white/80">
                Post your thoughts, analysis, and predictions about matches, players, and teams.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">Make Predictions</h3>
              <p className="text-white/80">
                Predict match outcomes and build your credibility score in the community.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <div className="text-3xl mb-4">⚽</div>
              <h3 className="text-xl font-semibold mb-2">Live Updates</h3>
              <p className="text-white/80">
                Get real-time match updates and engage in live discussions during games.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
