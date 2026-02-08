import React, { useState, useEffect, useMemo } from 'react';
import { 
  FaSearch, 
  FaFilter, 
  FaSortAmountDown, 
  FaSortAmountUp,
  FaMapMarkerAlt,
  FaHeart,
  FaFire,
  FaUserFriends,
  FaStar,
  FaSync,
  FaTimes
} from 'react-icons/fa';
import { IoOptions } from 'react-icons/io5';
import ProfileCard from './ProfileCard';
// import ProfileFilterModal from './ProfileFilterModal';

/**
 * Composant ProfileList - Liste des profils avec filtres et tri
 * @param {Array} profiles - Liste des profils
 * @param {Function} onSelectProfile - Fonction pour sélectionner un profil
 * @param {Function} onLikeProfile - Fonction pour liker un profil
 * @param {Function} onMessageProfile - Fonction pour envoyer un message
 * @param {Object} userLocation - Localisation de l'utilisateur
 */
const ProfileList = ({ 
  profiles = [], 
  onSelectProfile, 
  onLikeProfile, 
  onMessageProfile,
  userLocation 
}) => {
  // États
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('matchScore'); // 'matchScore', 'age', 'distance', 'newest'
  const [sortDirection, setSortDirection] = useState('desc');
  const [filters, setFilters] = useState({
    ageRange: [18, 40],
    distance: 50,
    interests: [],
    gender: 'all',
    onlineOnly: false,
    hasPhotos: true,
    verifiedOnly: false
  });
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState('grid'); // 'grid' ou 'list'

  // Simuler le chargement
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Calculer la distance
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return null;
    const R = 6371; // Rayon de la Terre en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Profils filtrés et triés
  const filteredAndSortedProfiles = useMemo(() => {
    if (!profiles || profiles.length === 0) return [];

    let result = [...profiles];

    // Appliquer la recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(profile => 
        profile.name.toLowerCase().includes(term) ||
        profile.city.toLowerCase().includes(term) ||
        profile.job?.toLowerCase().includes(term) ||
        profile.bio.toLowerCase().includes(term) ||
        profile.interests?.some(interest => interest.toLowerCase().includes(term))
      );
    }

    // Appliquer les filtres
    result = result.filter(profile => {
      // Filtre âge
      if (profile.age < filters.ageRange[0] || profile.age > filters.ageRange[1]) {
        return false;
      }

      // Filtre distance
      if (userLocation && profile.location) {
        const distance = calculateDistance(
          userLocation.lat,
          userLocation.lng,
          profile.location.lat,
          profile.location.lng
        );
        if (distance > filters.distance) return false;
      }

      // Filtre genre
      if (filters.gender !== 'all' && profile.gender !== filters.gender) {
        return false;
      }

      // Filtre en ligne
      if (filters.onlineOnly && !profile.isOnline) {
        return false;
      }

      // Filtre photos
      if (filters.hasPhotos && (!profile.photos || profile.photos.length === 0)) {
        return false;
      }

      // Filtre vérifié
      if (filters.verifiedOnly && !profile.isVerified) {
        return false;
      }

      // Filtre centres d'intérêt
      if (filters.interests.length > 0 && profile.interests) {
        const hasCommonInterest = filters.interests.some(interest => 
          profile.interests.includes(interest)
        );
        if (!hasCommonInterest) return false;
      }

      return true;
    });

    // Appliquer le tri
    result.sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case 'matchScore':
          aValue = a.matchScore || 0;
          bValue = b.matchScore || 0;
          break;
        case 'age':
          aValue = a.age;
          bValue = b.age;
          break;
        case 'distance':
          if (userLocation && a.location && b.location) {
            aValue = calculateDistance(
              userLocation.lat,
              userLocation.lng,
              a.location.lat,
              a.location.lng
            ) || Infinity;
            bValue = calculateDistance(
              userLocation.lat,
              userLocation.lng,
              b.location.lat,
              b.location.lng
            ) || Infinity;
          } else {
            aValue = bValue = 0;
          }
          break;
        case 'newest':
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
          break;
        case 'likes':
          aValue = a.likes || 0;
          bValue = b.likes || 0;
          break;
        default:
          return 0;
      }

      const multiplier = sortDirection === 'desc' ? -1 : 1;
      return (aValue - bValue) * multiplier;
    });

    return result;
  }, [profiles, searchTerm, filters, sortBy, sortDirection, userLocation]);

  // Options de tri
  const sortOptions = [
    { value: 'matchScore', label: 'Meilleurs matchs', icon: <FaFire className="w-4 h-4" /> },
    { value: 'newest', label: 'Nouveaux membres', icon: <FaUserFriends className="w-4 h-4" /> },
    { value: 'distance', label: 'Plus proches', icon: <FaMapMarkerAlt className="w-4 h-4" /> },
    { value: 'age', label: 'Âge', icon: <FaStar className="w-4 h-4" /> },
    { value: 'likes', label: 'Plus populaires', icon: <FaHeart className="w-4 h-4" /> }
  ];

  // Nombre de filtres actifs
  const activeFiltersCount = Object.keys(filters).reduce((count, key) => {
    if (key === 'ageRange') {
      return filters[key][0] !== 18 || filters[key][1] !== 40 ? count + 1 : count;
    } else if (key === 'distance') {
      return filters[key] !== 50 ? count + 1 : count;
    } else if (key === 'interests') {
      return filters[key].length > 0 ? count + 1 : count;
    } else if (typeof filters[key] === 'boolean') {
      return filters[key] ? count + 1 : count;
    } else if (typeof filters[key] === 'string') {
      return filters[key] !== 'all' ? count + 1 : count;
    }
    return count;
  }, 0);

  const handleClearFilters = () => {
    setFilters({
      ageRange: [18, 40],
      distance: 50,
      interests: [],
      gender: 'all',
      onlineOnly: false,
      hasPhotos: true,
      verifiedOnly: false
    });
    setSearchTerm('');
  };

  // Rendu des états de chargement
  if (isLoading) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            {/* En-tête de chargement */}
            <div className="mb-12">
              <div className="h-10 bg-gray-200 rounded-lg w-64 mb-4"></div>
              <div className="h-6 bg-gray-200 rounded-lg w-96 mb-8"></div>
            </div>

            {/* Filtres de chargement */}
            <div className="flex flex-wrap gap-4 mb-8">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-200 rounded-xl w-40"></div>
              ))}
            </div>

            {/* Grille de chargement */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-sm h-96">
                  <div className="h-56 bg-gray-200 rounded-t-2xl"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-gray-200 rounded-lg w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-full"></div>
                    <div className="h-4 bg-gray-200 rounded-lg w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                Rencontrez des personnes <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">incroyables</span>
              </h1>
              <p className="text-lg text-gray-600">
                {filteredAndSortedProfiles.length} profils correspondant à vos critères
                {userLocation?.city && ` près de ${userLocation.city}`}
              </p>
            </div>
            
            {/* Bouton vue */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center bg-white rounded-xl border border-gray-200 p-1">
                <button
                  onClick={() => setActiveView('grid')}
                  className={`p-2 rounded-lg transition-all ${activeView === 'grid' ? 'bg-pink-50 text-pink-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setActiveView('list')}
                  className={`p-2 rounded-lg transition-all ${activeView === 'list' ? 'bg-pink-50 text-pink-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
              
              <button
                onClick={() => setIsLoading(true)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
                aria-label="Rafraîchir"
              >
                <FaSync className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Barre de recherche */}
          <div className="relative mb-6">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher par nom, ville, métier ou centre d'intérêt..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-12 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Filtres et tri */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            {/* Bouton filtres */}
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center space-x-2 px-5 py-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <IoOptions className="w-5 h-5 text-gray-700" />
              <span className="font-medium text-gray-700">Filtres</span>
              {activeFiltersCount > 0 && (
                <span className="bg-pink-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Sélecteur de tri */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-4 pr-12 py-3 bg-white border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                <FaSortAmountDown className="w-5 h-5" />
              </div>
            </div>

            {/* Bouton direction tri */}
            <button
              onClick={() => setSortDirection(sortDirection === 'desc' ? 'asc' : 'desc')}
              className="p-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md"
              aria-label={sortDirection === 'desc' ? 'Tri décroissant' : 'Tri croissant'}
            >
              {sortDirection === 'desc' ? (
                <FaSortAmountDown className="w-5 h-5 text-gray-700" />
              ) : (
                <FaSortAmountUp className="w-5 h-5 text-gray-700" />
              )}
            </button>

            {/* Bouton effacer filtres */}
            {activeFiltersCount > 0 && (
              <button
                onClick={handleClearFilters}
                className="flex items-center space-x-2 px-5 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <FaTimes className="w-4 h-4" />
                <span className="font-medium">Effacer les filtres</span>
              </button>
            )}
          </div>

          {/* Stats rapides */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl p-4 border border-pink-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">En ligne</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {profiles.filter(p => p.isOnline).length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                  <FaFire className="w-5 h-5 text-pink-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Nouveaux membres</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {profiles.filter(p => p.isNew).length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaUserFriends className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Proches</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {profiles.filter(p => p.distance && p.distance < 10).length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <FaMapMarkerAlt className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl p-4 border border-purple-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Vérifiés</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {profiles.filter(p => p.isVerified).length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <FaStar className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Liste des profils */}
        {filteredAndSortedProfiles.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaSearch className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Aucun profil trouvé</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Essayez de modifier vos critères de recherche ou d'élargir vos filtres pour trouver plus de profils.
            </p>
            <button
              onClick={handleClearFilters}
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className={activeView === 'grid' ? 
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : 
            "grid grid-cols-1 gap-6"
          }>
            {filteredAndSortedProfiles.map(profile => (
              <ProfileCard 
                key={profile.id} 
                profile={profile} 
                onViewDetails={onSelectProfile}
                onLike={onLikeProfile}
                onMessage={onMessageProfile}
                isLiked={profile.isLiked}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {filteredAndSortedProfiles.length > 0 && (
          <div className="mt-12 flex items-center justify-center">
            <nav className="flex items-center space-x-2">
              <button className="p-3 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              {[1, 2, 3, 4, 5].map(page => (
                <button
                  key={page}
                  className={`w-10 h-10 font-medium rounded-xl transition-all ${page === 1 ? 'bg-pink-500 text-white shadow-md' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  {page}
                </button>
              ))}
              
              <button className="p-3 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </nav>
          </div>
        )}
      </div>

      {/* Modal de filtres */}
      {showFilters && (
        <ProfileFilterModal
          filters={filters}
          onUpdateFilters={setFilters}
          onClose={() => setShowFilters(false)}
        />
      )}
    </section>
  );
};

export default ProfileList;