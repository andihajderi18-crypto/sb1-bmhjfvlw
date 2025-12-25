import { useEffect, useState } from 'react';
import { MapPin, Clock, Heart, MessageCircle, DollarSign, Package, User as UserIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Listing, Profile } from '../lib/types';
import { useAuth } from '../contexts/AuthContext';

interface ListingDetailPageProps {
  listingId: string;
  onNavigate: (page: string, id?: string) => void;
}

interface ListingWithSeller extends Listing {
  seller: Profile;
}

export default function ListingDetailPage({ listingId, onNavigate }: ListingDetailPageProps) {
  const [listing, setListing] = useState<ListingWithSeller | null>(null);
  const [loading, setLoading] = useState(true);
  const [offerAmount, setOfferAmount] = useState('');
  const [offerMessage, setOfferMessage] = useState('');
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { user, profile } = useAuth();

  useEffect(() => {
    loadListing();
  }, [listingId]);

  const loadListing = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('listings')
        .select(`
          *,
          seller:profiles(*)
        `)
        .eq('id', listingId)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setListing(data as ListingWithSeller);
        if (user) {
          await supabase.rpc('increment_listing_views', { listing_uuid: listingId });
        }
      }
    } catch (error) {
      console.error('Error loading listing:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMakeOffer = async () => {
    if (!user || !offerAmount) return;

    try {
      const { error } = await supabase.from('offers').insert({
        listing_id: listingId,
        buyer_id: user.id,
        amount: parseFloat(offerAmount),
        message: offerMessage,
      });

      if (error) throw error;

      setShowOfferForm(false);
      setOfferAmount('');
      setOfferMessage('');
      alert('Offer sent successfully!');
    } catch (error) {
      console.error('Error making offer:', error);
      alert('Failed to send offer');
    }
  };

  const handleContactSeller = async () => {
    if (!user || !listing) return;

    try {
      const { error } = await supabase.from('messages').insert({
        listing_id: listingId,
        sender_id: user.id,
        receiver_id: listing.seller_id,
        content: `Hi! I'm interested in your listing: ${listing.title}`,
      });

      if (error) throw error;
      onNavigate('messages');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Listing not found</h2>
          <button
            onClick={() => onNavigate('marketplace')}
            className="text-orange-500 hover:text-orange-600"
          >
            Back to marketplace
          </button>
        </div>
      </div>
    );
  }

  const images = listing.images.length > 0
    ? listing.images
    : ['https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=1200'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => onNavigate('marketplace')}
          className="text-gray-600 hover:text-gray-900 mb-6 flex items-center gap-2"
        >
          ← Back to marketplace
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg mb-4">
              <img
                src={images[currentImageIndex]}
                alt={listing.title}
                className="w-full h-96 object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`rounded-lg overflow-hidden ${
                      currentImageIndex === index ? 'ring-2 ring-orange-500' : ''
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${listing.title} ${index + 1}`}
                      className="w-full h-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h1 className="text-3xl font-bold mb-4">{listing.title}</h1>

              <div className="flex items-center justify-between mb-6">
                <div className="text-4xl font-bold text-orange-500">
                  ${listing.price.toFixed(2)}
                </div>
                <button className="p-3 rounded-full hover:bg-gray-100 transition">
                  <Heart size={24} className="text-gray-600" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <Package size={20} />
                  <span className="capitalize">{listing.condition.replace('_', ' ')}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={20} />
                  <span>{listing.location || 'Not specified'}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={20} />
                  <span>{formatTimeAgo(listing.created_at)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <UserIcon size={20} />
                  <span>{listing.views} views</span>
                </div>
              </div>

              {listing.shipping_options && listing.shipping_options.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Shipping Options:</h3>
                  <div className="flex gap-2">
                    {listing.shipping_options.map((option) => (
                      <span
                        key={option}
                        className="px-3 py-1 bg-gray-100 rounded-full text-sm capitalize"
                      >
                        {option}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {user && user.id !== listing.seller_id && (
                <div className="space-y-3">
                  <button
                    onClick={handleContactSeller}
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} />
                    Contact Seller
                  </button>
                  <button
                    onClick={() => setShowOfferForm(!showOfferForm)}
                    className="w-full bg-white border-2 border-orange-500 text-orange-500 px-6 py-3 rounded-xl font-semibold hover:bg-orange-50 transition flex items-center justify-center gap-2"
                  >
                    <DollarSign size={20} />
                    Make an Offer
                  </button>

                  {showOfferForm && (
                    <div className="bg-gray-50 p-4 rounded-xl space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Your Offer ($)
                        </label>
                        <input
                          type="number"
                          value={offerAmount}
                          onChange={(e) => setOfferAmount(e.target.value)}
                          placeholder="0.00"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          step="0.01"
                          min="0"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Message (optional)
                        </label>
                        <textarea
                          value={offerMessage}
                          onChange={(e) => setOfferMessage(e.target.value)}
                          placeholder="Add a message to your offer..."
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          rows={3}
                        />
                      </div>
                      <button
                        onClick={handleMakeOffer}
                        className="w-full bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
                      >
                        Send Offer
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold mb-4">Description</h2>
              <p className="text-gray-700 whitespace-pre-wrap">
                {listing.description || 'No description provided.'}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold mb-4">Seller Information</h2>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {listing.seller.username[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{listing.seller.username}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>⭐ {listing.seller.rating.toFixed(1)}</span>
                    <span>•</span>
                    <span>{listing.seller.total_sales} sales</span>
                  </div>
                </div>
              </div>
              {listing.seller.bio && (
                <p className="mt-4 text-gray-700">{listing.seller.bio}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
