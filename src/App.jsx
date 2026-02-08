import React, { useState, useEffect } from 'react';
import { 
  FaHeart, 
  FaWhatsapp, 
  FaShieldAlt, 
  FaCheckCircle,
  FaUsers,
  FaArrowRight,
  FaRocket,
  FaComments,
  FaGlobe,
  FaMobileAlt,
  FaLock,
  FaEnvelope,
  FaChevronDown,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaCrown
} from 'react-icons/fa';
import { IoSparkles, IoStatsChart, IoHeart } from 'react-icons/io5';
import Header from './components/Header';
import ProfileList from './components/ProfileList';
import ProfileDetail from './components/ProfileDetail';
import profilesData from './components/data/profiles';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Composant principal de l'application
 */
const App = () => {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [showAllProfiles, setShowAllProfiles] = useState(false);
  const [likedProfiles, setLikedProfiles] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [stats] = useState({
    totalMatches: 1287,
    activeUsers: 342,
    successStories: 89,
    verifiedProfiles: 245
  });

  // Animation du scroll
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Gestion des likes
  const handleLikeProfile = (profile, isLiked) => {
    if (isLiked) {
      setLikedProfiles(prev => [...prev, profile.id]);
    } else {
      setLikedProfiles(prev => prev.filter(id => id !== profile.id));
    }
  };

  // Gestion des messages
  const handleMessageProfile = (profile) => {
    const message = `Bonjour ${profile.name} ! 👋 J'ai vu ton profil sur RencontrePro et je suis intéressé(e) à faire ta connaissance.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${profile.whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  // Scroll vers la section profiles
  const scrollToProfiles = () => {
    document.getElementById('profiles-section').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white">
      {/* Header */}
      <Header />

      {/* Indicateur de scroll */}
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-gradient-to-r from-pink-200 to-pink-400">
        <motion.div 
          className="h-full bg-gradient-to-r from-pink-500 to-rose-500"
          style={{ width: `${scrollProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-pink-50 to-rose-50 pt-20 pb-24 lg:pt-32 lg:pb-32" id="home">
        {/* Éléments décoratifs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-pink-200 to-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-rose-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 mb-6 px-4 py-2 bg-gradient-to-r from-pink-100 to-rose-100 rounded-full border border-pink-200">
                <IoSparkles className="w-4 h-4 text-pink-600" />
                <span className="text-sm font-semibold text-pink-700">⭐ La révolution des rencontres en ligne</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Trouvez la personne qui vous <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">correspond</span> vraiment
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
                Découvrez des profils authentiques, connectez-vous directement via WhatsApp et créez des rencontres 
                significatives. Sans inscription longue, sans algorithmes complexes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onClick={scrollToProfiles}
                  className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Commencer gratuitement</span>
                  <FaArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button 
                  onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 font-bold rounded-full border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <FaRocket className="mr-3 w-5 h-5" />
                  <span>Comment ça marche</span>
                </button>
              </div>
              
              {/* Stats en ligne */}
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center">
                  <FaUsers className="w-5 h-5 text-pink-500 mr-2" />
                  <span className="font-semibold text-gray-700">{profilesData.length}+ membres actifs</span>
                </div>
                <div className="flex items-center">
                  <FaShieldAlt className="w-5 h-5 text-green-500 mr-2" />
                  <span className="font-semibold text-gray-700">Profils vérifiés</span>
                </div>
                <div className="flex items-center">
                  <FaComments className="w-5 h-5 text-blue-500 mr-2" />
                  <span className="font-semibold text-gray-700">Chat direct</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-6 md:p-8 border border-gray-100">
                {/* Floating cards effect */}
                <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 w-16 h-16 md:w-24 md:h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl rotate-6">
                  <FaCrown className="w-6 h-6 md:w-10 md:h-10 text-white" />
                </div>
                
                <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 w-14 h-14 md:w-20 md:h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl -rotate-12">
                  <IoHeart className="w-5 h-5 md:w-8 md:h-8 text-white" />
                </div>
                
                {/* CORRECTION ICI : 4 colonnes au lieu de 2 */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
                  {profilesData.slice(0, 4).map((profile, index) => (
                    <motion.div
                      key={profile.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="relative group cursor-pointer"
                      onClick={() => setSelectedProfile(profile)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="relative overflow-hidden rounded-xl md:rounded-2xl aspect-square mb-2 md:mb-3">
                        <img 
                          src={profile.photos[0]} 
                          alt={profile.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        {/* Badge d'âge */}
                        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                          <span className="font-bold text-xs md:text-sm text-gray-800">{profile.age} ans</span>
                        </div>
                      </div>
                      <div className="text-center">
                        <h4 className="font-bold text-gray-900 text-sm md:text-base">{profile.name}</h4>
                        <p className="text-xs md:text-sm text-gray-600 flex items-center justify-center">
                          <FaMapMarkerAlt className="w-2 h-2 md:w-3 md:h-3 mr-1" />
                          {profile.city}
                        </p>
                      </div>
                      {/* Indicateur en ligne */}
                      <div className="absolute top-2 right-2 w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full animate-pulse"></div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-200">
                  <div className="flex items-center justify-center space-x-3 md:space-x-4">
                    <div className="text-center">
                      <div className="text-lg md:text-2xl font-bold text-gray-900">{stats.totalMatches}</div>
                      <div className="text-xs md:text-sm text-gray-600">Rencontres</div>
                    </div>
                    <div className="h-6 md:h-8 w-px bg-gray-300"></div>
                    <div className="text-center">
                      <div className="text-lg md:text-2xl font-bold text-gray-900">{stats.successStories}</div>
                      <div className="text-xs md:text-sm text-gray-600">Succès</div>
                    </div>
                    <div className="h-6 md:h-8 w-px bg-gray-300"></div>
                    <div className="text-center">
                      <div className="text-lg md:text-2xl font-bold text-gray-900">{stats.verifiedProfiles}</div>
                      <div className="text-xs md:text-sm text-gray-600">Vérifiés</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <button
            onClick={scrollToProfiles}
            className="flex flex-col items-center text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Défiler vers le bas"
          >
            <span className="text-sm mb-2">Découvrir</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <FaChevronDown className="w-6 h-6" />
            </motion.div>
          </button>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-pink-50 via-rose-50 to-pink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <FaUsers className="w-8 h-8" />, value: "2,500+", label: "Membres actifs", color: "text-pink-600" },
              { icon: <IoStatsChart className="w-8 h-8" />, value: "87%", label: "Satisfaction", color: "text-rose-600" },
              { icon: <FaCheckCircle className="w-8 h-8" />, value: "94%", label: "Profils vérifiés", color: "text-green-600" },
              { icon: <FaWhatsapp className="w-8 h-8" />, value: "24h", label: "Réponse moyenne", color: "text-blue-600" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-white to-gray-50 mb-6 ${stat.color} bg-opacity-20`}>
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section "Comment ça marche" */}
      <section className="py-20 bg-white" id="how-it-works">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
                Simplicité & Efficacité
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rencontrez des personnes en seulement 3 étapes simples
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                number: "01",
                icon: <FaGlobe className="w-10 h-10" />,
                title: "Explorez les profils",
                description: "Parcourez des profils authentiques près de chez vous, avec photos vérifiées et centres d'intérêt détaillés.",
                color: "from-blue-500 to-cyan-500"
              },
              {
                number: "02",
                icon: <FaHeart className="w-10 h-10" />,
                title: "Trouvez vos matchs",
                description: "Likez les profils qui vous intéressent et découvrez vos compatibilités avec notre algorithme intelligent.",
                color: "from-pink-500 to-rose-500"
              },
              {
                number: "03",
                icon: <FaWhatsapp className="w-10 h-10" />,
                title: "Connectez-vous",
                description: "Contactez directement via WhatsApp sans intermédiaire. Simple, rapide et sécurisé.",
                color: "from-green-500 to-emerald-500"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative group"
              >
                <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full">
                  <div className={`absolute -top-6 -left-6 text-6xl font-bold text-gray-100 z-0`}>
                    {step.number}
                  </div>
                  <div className="relative z-10">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${step.color} mb-8`}>
                      <div className="text-white">{step.icon}</div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                  
                  {/* Élément décoratif */}
                  <div className={`absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-r ${step.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 rotate-12`}></div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Features supplémentaires */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-20 grid md:grid-cols-3 gap-8"
          >
            {[
              { icon: <FaShieldAlt />, title: "100% Sécurisé", desc: "Protection de vos données" },
              { icon: <FaMobileAlt />, title: "Mobile First", desc: "Optimisé pour mobile" },
              { icon: <FaLock />, title: "Respect Privé", desc: "Vos données restent privées" }
            ].map((feature, index) => (
              <div key={index} className="flex items-center space-x-4 p-6 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-100">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-pink-100 to-rose-100 rounded-xl flex items-center justify-center text-pink-600">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section des profils */}
      <section id="profiles-section" className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ProfileList 
            profiles={showAllProfiles ? profilesData : profilesData.slice(0, 12)}
            onSelectProfile={setSelectedProfile}
            onLikeProfile={handleLikeProfile}
            onMessageProfile={handleMessageProfile}
            userLocation={{ lat: 48.8566, lng: 2.3522, city: "Paris" }}
          />
          
          {/* Bouton pour voir plus de profils */}
          {!showAllProfiles && profilesData.length > 12 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <button 
                onClick={() => setShowAllProfiles(true)}
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Voir tous les profils ({profilesData.length})</span>
                <FaArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-gray-500 mt-4">
                Déjà {likedProfiles.length} profils likés dans vos favoris ❤️
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-rose-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Prêt à faire des rencontres authentiques ?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
              Rejoignez des milliers de célibataires qui ont déjà trouvé leur bonheur grâce à RencontrePro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={scrollToProfiles}
                className="px-8 py-4 bg-white hover:bg-gray-50 text-pink-600 font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Commencer gratuitement
              </button>
              <a 
                href="mailto:contact@rencontrepro.fr"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent hover:bg-white/10 text-white font-bold rounded-full border-2 border-white transition-all duration-300"
              >
                <FaEnvelope className="mr-3 w-5 h-5" />
                Nous contacter
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                  <IoHeart className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Rencontre<span className="text-pink-400">Pro</span></span>
              </div>
              <p className="text-gray-400 mb-6">
                La plateforme de rencontre qui privilégie l'authenticité et les vraies connexions.
              </p>
              <div className="flex space-x-4">
                {[FaInstagram, FaFacebook, FaTwitter, FaYoutube].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Navigation</h4>
              <ul className="space-y-4">
                {['Accueil', 'Profils', 'Comment ça marche', 'Tarifs', 'Blog'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Légal</h4>
              <ul className="space-y-4">
                {['Mentions légales', 'Politique de confidentialité', 'CGU', 'Cookies', 'RGPD'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3 text-gray-400">
                  <FaEnvelope className="w-5 h-5" />
                  <span>contact@rencontrepro.fr</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-400">
                  <FaWhatsapp className="w-5 h-5" />
                  <a 
                    href="https://wa.me/+33123456789" 
                    className="hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +33 1 23 45 67 89
                  </a>
                </li>
                <li className="text-gray-400">
                  Paris, France
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-500">
              © {new Date().getFullYear()} RencontrePro. Tous droits réservés. 
              <span className="block mt-2 text-sm">
                Application de démonstration - Tous les profils sont fictifs.
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Modal de détails du profil */}
      <AnimatePresence>
        {selectedProfile && (
          <ProfileDetail 
            profile={selectedProfile} 
            onClose={() => setSelectedProfile(null)}
            onLike={handleLikeProfile}
            isLiked={likedProfiles.includes(selectedProfile.id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;