import { Sparkles, Search, MessageCircle, Shield } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Turn Your{' '}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Junk
            </span>{' '}
            into{' '}
            <span className="bg-gradient-to-r from-teal-500 to-blue-500 bg-clip-text text-transparent">
              Treasure!
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of users buying and selling amazing second-hand items.
            Give your stuff a new life and discover unique treasures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('marketplace')}
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transform hover:scale-[1.02] transition"
            >
              Start Browsing
            </button>
            <button
              onClick={() => onNavigate('create')}
              className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-orange-500 hover:shadow-xl transform hover:scale-[1.02] transition"
            >
              Sell Something
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-gradient-to-br from-orange-500 to-pink-500 w-16 h-16 rounded-xl flex items-center justify-center mb-4">
              <Search className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Discover Treasures</h3>
            <p className="text-gray-600">
              Browse thousands of unique items from clothes to gadgets, books to vintage furniture.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-gradient-to-br from-teal-500 to-blue-500 w-16 h-16 rounded-xl flex items-center justify-center mb-4">
              <MessageCircle className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Chat & Negotiate</h3>
            <p className="text-gray-600">
              Message sellers directly, ask questions, and make offers on items you love.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-gradient-to-br from-pink-500 to-purple-500 w-16 h-16 rounded-xl flex items-center justify-center mb-4">
              <Shield className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Safe & Secure</h3>
            <p className="text-gray-600">
              Verified users, secure messaging, and community ratings keep everyone safe.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-3xl p-12 text-center text-white">
          <Sparkles className="mx-auto mb-4" size={48} />
          <h2 className="text-3xl font-bold mb-4">
            Sustainability Meets Style
          </h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto opacity-90">
            Every item you buy or sell helps reduce waste and gives things a second chance.
            Join our community making shopping more sustainable and fun!
          </p>
          <button
            onClick={() => onNavigate('marketplace')}
            className="bg-white text-orange-500 px-8 py-3 rounded-xl font-semibold hover:shadow-xl transform hover:scale-[1.02] transition"
          >
            Join the Movement
          </button>
        </div>
      </div>
    </div>
  );
}
