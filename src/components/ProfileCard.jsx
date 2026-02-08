import React, { useState } from 'react';
import { 
  FaHeart, 
  FaRegHeart, 
  FaCommentDots, 
  FaMapMarkerAlt, 
  FaUser,
  FaEye,
  FaChevronLeft,
  FaChevronRight,
  FaCircle,
  FaRegEye
} from 'react-icons/fa';
import { 
  IoPerson,
  IoLocationOutline,
  IoEyeOutline 
} from 'react-icons/io5';
import { 
  MdWorkOutline,
  MdFavorite,
  MdFavoriteBorder 
} from 'react-icons/md';

/**
 * Composant ProfileCard - Carte de présentation d'un profil
 * @param {Object} profile - Données du profil
 * @param {Function} onViewDetails - Fonction pour afficher les détails
 * @param {Function} onLike - Fonction pour liker le profil (optionnel)
 * @param {Function} onMessage - Fonction pour envoyer un message (optionnel)
 */
const ProfileCard = ({ 
  profile, 
  onViewDetails, 
  onLike, 
  onMessage,
  isLiked = false 
}) => {
  const { name, age, city, bio, photos, job, hobbies = [] } = profile;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [localIsLiked, setLocalIsLiked] = useState(isLiked);
  const [imageLoading, setImageLoading] = useState(true);

  const nextImage = (e) => {
    e.stopPropagation();
    if (photos.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % photos.length);
    }
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (photos.length > 1) {
      setCurrentImageIndex((prev) => (prev - 1 + photos.length) % photos.length);
    }
  };

  const handleLikeClick = (e) => {
    e.stopPropagation();
    setLocalIsLiked(!localIsLiked);
    if (onLike) {
      onLike(profile, !localIsLiked);
    }
  };

  const handleMessageClick = (e) => {
    e.stopPropagation();
    if (onMessage) {
      onMessage(profile);
    }
  };

  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1 border border-gray-100"
      onClick={() => onViewDetails(profile)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onViewDetails(profile);
        }
      }}
    >
      {/* Badge Nouveau/En ligne */}
      {profile.isNew && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-full animate-pulse flex items-center shadow-md">
            <FaCircle className="w-2 h-2 mr-1.5 animate-ping" />
            NOUVEAU
          </span>
        </div>
      )}
      
      {profile.isOnline && (
        <div className="absolute top-4 right-4 z-10">
          <span className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-md">
            <FaCircle className="w-2 h-2 mr-1.5 text-white animate-pulse" />
            En ligne
          </span>
        </div>
      )}

      {/* Container Image */}
      <div className="relative h-64 sm:h-72 overflow-hidden">
        {imageLoading && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse flex items-center justify-center">
            <IoPerson className="w-16 h-16 text-gray-300" />
          </div>
        )}
        
        <img 
          src={photos[currentImageIndex]} 
          alt={`Photo de profil de ${name}`}
          className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoading ? 'opacity-0' : 'opacity-100 group-hover:scale-105 transition-transform duration-500'}`}
          loading="lazy"
          onLoad={() => setImageLoading(false)}
        />
        
        {/* Indicateurs d'images multiples */}
        {photos.length > 1 && (
          <>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {photos.map((_, index) => (
                <div 
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentImageIndex ? 'bg-white scale-125' : 'bg-white/50'}`}
                />
              ))}
            </div>
            
            {/* Boutons navigation images */}
            <button 
              onClick={prevImage}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg opacity-0 group-hover:opacity-100"
              aria-label="Image précédente"
              type="button"
            >
              <FaChevronLeft className="w-4 h-4" />
            </button>
            
            <button 
              onClick={nextImage}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg opacity-0 group-hover:opacity-100"
              aria-label="Image suivante"
              type="button"
            >
              <FaChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
        
        {/* Compteur d'images */}
        {photos.length > 1 && (
          <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
            {currentImageIndex + 1}/{photos.length}
          </div>
        )}
        
        {/* Actions rapides */}
        <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={handleLikeClick}
            className="p-2.5 bg-white/95 hover:bg-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label={localIsLiked ? "Retirer le like" : "Ajouter aux favoris"}
            type="button"
          >
            {localIsLiked ? (
              <MdFavorite className="w-5 h-5 text-red-500" />
            ) : (
              <MdFavoriteBorder className="w-5 h-5 text-gray-700 hover:text-red-500 transition-colors" />
            )}
          </button>
          
          {onMessage && (
            <button 
              onClick={handleMessageClick}
              className="p-2.5 bg-white/95 hover:bg-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
              aria-label="Envoyer un message"
              type="button"
            >
              <FaCommentDots className="w-5 h-5 text-gray-700 hover:text-blue-500 transition-colors" />
            </button>
          )}
        </div>
      </div>

      {/* Informations du profil */}
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-xl font-bold text-gray-800 truncate">{name}</h3>
              <span className="text-lg font-semibold text-pink-600 whitespace-nowrap">{age} ans</span>
            </div>
            
            <div className="flex items-center text-gray-600 mb-2">
              <IoLocationOutline className="w-4 h-4 mr-1.5 text-gray-500" />
              <span className="text-sm truncate">{city}</span>
            </div>
            
            {job && (
              <div className="flex items-center text-gray-700 mt-2">
                <MdWorkOutline className="w-4 h-4 mr-1.5 text-gray-500" />
                <span className="text-sm font-medium bg-gray-50 px-3 py-1 rounded-full inline-block">
                  {job}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
          {bio}
        </p>

        {/* Hobbies/Intérêts */}
        {hobbies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {hobbies.slice(0, 3).map((hobby, index) => (
              <span 
                key={index}
                className="px-3 py-1.5 bg-gradient-to-r from-pink-50 to-rose-50 text-pink-700 text-xs font-medium rounded-full border border-pink-100 hover:from-pink-100 hover:to-rose-100 transition-all duration-300"
              >
                {hobby}
              </span>
            ))}
            {hobbies.length > 3 && (
              <span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors">
                +{hobbies.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(profile);
            }}
            className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            type="button"
          >
            <FaEye className="w-4 h-4" />
            <span className="font-semibold">Voir profil</span>
          </button>
          
          <div className="flex items-center text-gray-500 text-sm">
            <FaRegEye className="w-4 h-4 mr-1.5" />
            <span className="font-medium">{profile.views || 0}</span>
            <span className="ml-1 text-gray-400">vues</span>
          </div>
        </div>
      </div>

      {/* Match Score (optionnel) */}
      {profile.matchScore && (
        <div className="absolute -top-3 -right-3 z-10">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">{profile.matchScore}%</span>
            </div>
            <div className="absolute inset-0 rounded-full border-4 border-white/30"></div>
          </div>
        </div>
      )}

      {/* Élément décoratif au survol */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-400 via-rose-500 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-x-100 scale-x-0 origin-left"></div>
      
      {/* Overlay au survol */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default ProfileCard;