import React, { useState, useEffect } from 'react';
import { 
  FaTimes, 
  FaWhatsapp, 
  FaMapMarkerAlt, 
  FaChevronLeft, 
  FaChevronRight,
  FaHeart,
  FaShareAlt,
  FaFlag,
  FaUser,
  FaBirthdayCake,
  FaGraduationCap,
  FaBriefcase,
  FaMusic,
  FaCamera,
  FaUtensils,
  FaRunning,
  FaBook,
  FaGamepad
} from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';
import { MdLocationOn, MdFavorite } from 'react-icons/md';

/**
 * Composant ProfileDetail - Modal avec les détails complets d'un profil
 * @param {Object} profile - Données du profil sélectionné
 * @param {Function} onClose - Fonction pour fermer le modal
 * @param {Function} onLike - Fonction pour liker le profil
 * @param {boolean} isLiked - Si le profil est liké
 */
const ProfileDetail = ({ profile, onClose, onLike, isLiked = false }) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [localIsLiked, setLocalIsLiked] = useState(isLiked);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  
  // Animation d'ouverture
  useEffect(() => {
    if (profile) {
      setIsModalOpen(true);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [profile]);
  
  if (!profile) return null;
  
  const { 
    name, 
    age, 
    city, 
    bio, 
    photos, 
    interests = [], 
    whatsappNumber, 
    job, 
    education,
    height,
    relationshipGoals,
    lifestyle = {}
  } = profile;
  
  // Fonction pour générer le lien WhatsApp
  const generateWhatsAppLink = () => {
    const message = `Bonjour ${name} ! 👋 J'ai vu ton profil sur RencontrePro et je suis intéressé(e) à faire ta connaissance.`;
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  };
  
  const nextPhoto = () => {
    setCurrentPhotoIndex((prevIndex) => 
      prevIndex === photos.length - 1 ? 0 : prevIndex + 1
    );
    setPhotoLoaded(false);
  };
  
  const prevPhoto = () => {
    setCurrentPhotoIndex((prevIndex) => 
      prevIndex === 0 ? photos.length - 1 : prevIndex - 1
    );
    setPhotoLoaded(false);
  };
  
  const handleClose = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };
  
  const handleLike = () => {
    setLocalIsLiked(!localIsLiked);
    if (onLike) {
      onLike(profile, !localIsLiked);
    }
  };
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Profil de ${name} sur RencontrePro`,
        text: `Découvrez le profil de ${name} sur RencontrePro`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Lien copié dans le presse-papier !');
    }
  };
  
  // Icônes pour les centres d'intérêt
  const interestIcons = {
    'Musique': <FaMusic className="inline mr-2" />,
    'Photographie': <FaCamera className="inline mr-2" />,
    'Cuisine': <FaUtensils className="inline mr-2" />,
    'Sport': <FaRunning className="inline mr-2" />,
    'Lecture': <FaBook className="inline mr-2" />,
    'Jeux vidéo': <FaGamepad className="inline mr-2" />,
  };
  
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${isModalOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* Overlay avec flou */}
      <div 
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${isModalOpen ? 'bg-opacity-70 backdrop-blur-sm' : 'bg-opacity-0'}`}
        onClick={handleClose}
      ></div>
      
      {/* Contenu du modal */}
      <div 
        className={`relative w-full max-w-5xl mx-4 max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl transform transition-all duration-300 ${isModalOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bouton de fermeture */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-50 p-3 bg-white/90 hover:bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
          aria-label="Fermer"
        >
          <IoMdClose className="w-6 h-6 text-gray-700" />
        </button>
        
        {/* En-tête du modal */}
        <div className="relative h-96 overflow-hidden">
          {/* Photo principale */}
          <div className="relative h-full">
            {!photoLoaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <FaUser className="w-20 h-20 text-gray-300 animate-pulse" />
              </div>
            )}
            
            <img 
              src={photos[currentPhotoIndex]} 
              alt={`${name} - Photo ${currentPhotoIndex + 1}`}
              className={`w-full h-full object-cover transition-opacity duration-500 ${photoLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setPhotoLoaded(true)}
            />
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            
            {/* Navigation photos */}
            {photos.length > 1 && (
              <>
                <button 
                  onClick={prevPhoto}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-300 hover:scale-110"
                  aria-label="Photo précédente"
                >
                  <FaChevronLeft className="w-5 h-5" />
                </button>
                
                <button 
                  onClick={nextPhoto}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-300 hover:scale-110"
                  aria-label="Photo suivante"
                >
                  <FaChevronRight className="w-5 h-5" />
                </button>
                
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {photos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentPhotoIndex(index);
                        setPhotoLoaded(false);
                      }}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentPhotoIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}`}
                      aria-label={`Aller à la photo ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
            
            {/* Informations rapides sur l'image */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-3xl font-bold mb-2">{name}, {age} ans</h2>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <MdLocationOn className="w-5 h-5 mr-2" />
                  <span className="font-medium">{city}</span>
                </div>
                {job && (
                  <div className="flex items-center">
                    <FaBriefcase className="w-4 h-4 mr-2" />
                    <span>{job}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Contenu scrollable */}
        <div className="overflow-y-auto max-h-[calc(90vh-24rem)]">
          <div className="p-8">
            {/* Actions rapides */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
              <div className="flex space-x-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${localIsLiked ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'}`}
                >
                  {localIsLiked ? (
                    <MdFavorite className="w-5 h-5" />
                  ) : (
                    <FaHeart className="w-5 h-5" />
                  )}
                  <span className="font-semibold">
                    {localIsLiked ? 'Retirer le like' : 'Ajouter aux favoris'}
                  </span>
                </button>
                
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 rounded-full transition-all duration-300"
                >
                  <FaShareAlt className="w-5 h-5" />
                  <span className="font-semibold">Partager</span>
                </button>
              </div>
              
              <button className="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                <FaFlag className="w-5 h-5" />
              </button>
            </div>
            
            {/* Miniatures des photos */}
            {photos.length > 1 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Photos ({photos.length})</h3>
                <div className="grid grid-cols-5 gap-3">
                  {photos.map((photo, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentPhotoIndex(index);
                        setPhotoLoaded(false);
                      }}
                      className={`relative overflow-hidden rounded-xl transition-all duration-300 transform hover:scale-105 ${index === currentPhotoIndex ? 'ring-2 ring-pink-500 ring-offset-2' : 'hover:ring-2 hover:ring-gray-300'}`}
                    >
                      <img
                        src={photo}
                        alt={`Miniature ${index + 1}`}
                        className="w-full h-24 object-cover"
                      />
                      {index === currentPhotoIndex && (
                        <div className="absolute inset-0 bg-black/20"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Sections d'informations */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Colonne principale */}
              <div className="lg:col-span-2 space-y-8">
                {/* Biographie */}
                <section>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <FaUser className="w-5 h-5 mr-3 text-pink-500" />
                    À propos de moi
                  </h3>
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{bio}</p>
                  </div>
                </section>
                
                {/* Centres d'intérêt */}
                {interests.length > 0 && (
                  <section>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <FaHeart className="w-5 h-5 mr-3 text-pink-500" />
                      Centres d'intérêt
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {interests.map((interest, index) => (
                        <span 
                          key={index}
                          className="inline-flex items-center px-4 py-3 bg-gradient-to-r from-pink-50 to-rose-50 text-pink-700 rounded-full border border-pink-100 hover:from-pink-100 hover:to-rose-100 transition-all duration-300"
                        >
                          {interestIcons[interest] || <FaHeart className="w-4 h-4 mr-2" />}
                          {interest}
                        </span>
                      ))}
                    </div>
                  </section>
                )}
              </div>
              
              {/* Colonne latérale */}
              <div className="space-y-8">
                {/* Informations personnelles */}
                <section className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="text-lg font-bold text-gray-800 mb-4">Informations</h4>
                  <div className="space-y-4">
                    {age && (
                      <div className="flex items-center text-gray-700">
                        <FaBirthdayCake className="w-5 h-5 mr-3 text-pink-500" />
                        <div>
                          <div className="font-medium">Âge</div>
                          <div className="text-gray-600">{age} ans</div>
                        </div>
                      </div>
                    )}
                    
                    {height && (
                      <div className="flex items-center text-gray-700">
                        <FaUser className="w-5 h-5 mr-3 text-pink-500" />
                        <div>
                          <div className="font-medium">Taille</div>
                          <div className="text-gray-600">{height} cm</div>
                        </div>
                      </div>
                    )}
                    
                    {education && (
                      <div className="flex items-center text-gray-700">
                        <FaGraduationCap className="w-5 h-5 mr-3 text-pink-500" />
                        <div>
                          <div className="font-medium">Éducation</div>
                          <div className="text-gray-600">{education}</div>
                        </div>
                      </div>
                    )}
                    
                    {relationshipGoals && (
                      <div className="flex items-center text-gray-700">
                        <FaHeart className="w-5 h-5 mr-3 text-pink-500" />
                        <div>
                          <div className="font-medium">Recherche</div>
                          <div className="text-gray-600">{relationshipGoals}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
                
                {/* Style de vie */}
                {Object.keys(lifestyle).length > 0 && (
                  <section className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border border-pink-100">
                    <h4 className="text-lg font-bold text-gray-800 mb-4">Style de vie</h4>
                    <div className="space-y-3">
                      {lifestyle.smoking && (
                        <div className="flex justify-between">
                          <span className="text-gray-700">Tabac</span>
                          <span className="font-medium text-gray-800">{lifestyle.smoking}</span>
                        </div>
                      )}
                      {lifestyle.drinking && (
                        <div className="flex justify-between">
                          <span className="text-gray-700">Alcool</span>
                          <span className="font-medium text-gray-800">{lifestyle.drinking}</span>
                        </div>
                      )}
                      {lifestyle.exercise && (
                        <div className="flex justify-between">
                          <span className="text-gray-700">Sport</span>
                          <span className="font-medium text-gray-800">{lifestyle.exercise}</span>
                        </div>
                      )}
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Bouton de contact WhatsApp fixe */}
        <div className="sticky bottom-0 bg-gradient-to-t from-white via-white to-white/95 border-t border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                Prêt(e) à faire connaissance avec {name} ?
              </p>
              <p className="text-xs text-gray-500">
                Message pré-rempli prêt à être envoyé
              </p>
            </div>
            
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <FaWhatsapp className="w-6 h-6" />
              <span className="text-lg">Contacter via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetail;