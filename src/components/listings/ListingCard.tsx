import { MapPin, Star, Clock } from 'lucide-react';
import { Listing } from '../../lib/supabase';

type ListingCardProps = {
  listing: Listing;
  onClick: (listing: Listing) => void;
};

export function ListingCard({ listing, onClick }: ListingCardProps) {
  const imageUrl = listing.media && listing.media.length > 0
    ? listing.media[0].url
    : 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400';

  const formatDate = (date: string) => {
    const now = new Date();
    const created = new Date(date);
    const diffInHours = Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 24) {
      return `Il y a ${diffInHours}h`;
    }
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
      return `Il y a ${diffInDays}j`;
    }
    return created.toLocaleDateString('fr-FR');
  };

  return (
    <div
      onClick={() => onClick(listing)}
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden border border-gray-200"
    >
      <div className="aspect-video w-full overflow-hidden bg-gray-100">
        <img
          src={imageUrl}
          alt={listing.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 flex-1">
            {listing.title}
          </h3>
          <span className="ml-2 px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-700 whitespace-nowrap">
            {listing.type === 'service' ? 'Service' : 'Produit'}
          </span>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
          {listing.description_offer}
        </p>

        <div className="border-t border-gray-100 pt-3 mb-3">
          <p className="text-sm font-medium text-gray-700 mb-1">Recherche:</p>
          <p className="text-sm text-gray-600 line-clamp-2">
            {listing.desired_exchange_desc}
          </p>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            {listing.user && (
              <div className="flex items-center space-x-1">
                {listing.user.avatar_url ? (
                  <img
                    src={listing.user.avatar_url}
                    alt={listing.user.display_name}
                    className="w-6 h-6 rounded-full"
                  />
                ) : (
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">
                    {listing.user.display_name[0].toUpperCase()}
                  </div>
                )}
                <span className="font-medium">{listing.user.display_name}</span>
                {listing.user.rating_count > 0 && (
                  <div className="flex items-center ml-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="ml-0.5 text-xs">{listing.user.rating_avg.toFixed(1)}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-3">
            {listing.city && (
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{listing.city}</span>
              </div>
            )}
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDate(listing.created_at)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
