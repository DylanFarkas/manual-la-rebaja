import { ShoppingCart, Sparkles, ArrowRight, Home, Bot, UserCircle, ShoppingBag } from 'lucide-react';

interface PortadaProps {
  onStart: () => void;
}

export function Portada({ onStart }: PortadaProps) {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
      <div className="text-center max-w-4xl mx-auto">
        {/* Animated Icon */}
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 bg-[#DE1E2F]/20 blur-3xl rounded-full animate-pulse" />
          <div className="relative bg-[#DE1E2F] p-8 rounded-3xl shadow-2xl dark:shadow-[#DE1E2F]/20">
            <ShoppingCart className="size-24 text-white" />
          </div>
          <div className="absolute -top-2 -right-2">
            <Sparkles className="size-8 text-yellow-400 animate-bounce" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-6xl mb-4 text-[#DE1E2F]">
          Manual de Usuario
        </h1>
        <h2 className="text-4xl mb-6 text-gray-800">La Rebaja App</h2>
        
        {/* Subtitle */}
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Descubre todas las mejoras de experiencia de usuario que hemos preparado para ti. 
          Una guía interactiva y fácil de seguir.
        </p>

        {/* Version Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-gray-800 border border-blue-200 dark:border-gray-700 rounded-full px-6 py-3 mb-12">
          <span className="size-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-blue-900 dark:text-blue-400">Versión 2.0</span>
          <span className="text-gray-400">•</span>
          <span className="text-gray-600 dark:text-gray-400">Diciembre 2025</span>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { title: 'Home Mejorado', icon: 'Home', color: 'bg-[#DE1E2F]' },
            { title: 'Asistente Virtual', icon: 'Bot', color: 'bg-[#E5C23E]' },
            { title: 'Mi Cuenta', icon: 'UserCircle', color: 'bg-[#DE1E2F]' },
            { title: 'Compra Fácil', icon: 'ShoppingBag', color: 'bg-[#E5C23E]' },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
            >
              <div className={`${feature.color} size-16 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                {feature.icon === 'Home' && <Home className="size-8 text-white" />}
                {feature.icon === 'Bot' && <Bot className="size-8 text-white" />}
                {feature.icon === 'UserCircle' && <UserCircle className="size-8 text-white" />}
                {feature.icon === 'ShoppingBag' && <ShoppingBag className="size-8 text-white" />}
              </div>
              <h3 className="text-gray-800 dark:text-gray-200">{feature.title}</h3>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="group bg-[#DE1E2F] text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-3"
        >
          <span className="text-xl">Comenzar el tour</span>
          <ArrowRight className="size-6 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Footer Info */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manual creado por el equipo de UX de La Rebaja
          </p>
        </div>
      </div>
    </div>
  );
}
