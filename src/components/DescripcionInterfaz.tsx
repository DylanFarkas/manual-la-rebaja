import { useState } from 'react';
import { Home, MessageCircle, User, ShoppingCart, Search, Bell, Menu, ArrowRight, Info, Sparkles, Eye, Smartphone, Zap } from 'lucide-react';

interface DescripcionInterfazProps {
  onNext?: () => void;
}

export function DescripcionInterfaz({ onNext }: DescripcionInterfazProps) {
  const [activeArea, setActiveArea] = useState<string | null>(null);

  const interfaceAreas = [
    {
      id: 'header',
      title: 'Barra Superior',
      description: 'Acceso rápido a búsqueda, notificaciones y menú principal',
      icon: Menu,
      color: 'blue',
      position: 'top-0 left-0 right-0 h-16'
    },
    {
      id: 'navigation',
      title: 'Navegación Principal',
      description: 'Accede a Home, Asistente, Mi Cuenta y Carrito con un toque',
      icon: Home,
      color: 'purple',
      position: 'bottom-0 left-0 right-0 h-20'
    },
    {
      id: 'search',
      title: 'Búsqueda Inteligente',
      description: 'Encuentra productos rápidamente con sugerencias en tiempo real',
      icon: Search,
      color: 'green',
      position: 'top-4 left-4 right-4 h-12'
    },
    {
      id: 'notifications',
      title: 'Notificaciones',
      description: 'Mantente al día con ofertas y actualizaciones de tus pedidos',
      icon: Bell,
      color: 'yellow',
      position: 'top-4 right-4'
    },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl mb-4 text-[#DE1E2F]">
          Conoce la Interfaz
        </h1>
        <p className="text-xl text-gray-600">
          Familiarízate con los elementos principales de La Rebaja
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Interactive Phone Mockup */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
          <div className="mx-auto max-w-xs">
            {/* Phone Frame */}
            <div className="relative bg-gray-900 dark:bg-gray-950 rounded-[3rem] p-3 shadow-xl">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-10" />
              
              {/* Screen */}
              <div className="relative bg-linear-to-br from-blue-50 to-purple-50 rounded-[2.5rem] overflow-hidden aspect-9/19">
                {/* Status Bar */}
                <div className="relative h-12 bg-white/50 backdrop-blur-sm px-6 flex items-center justify-between z-20">
                  <span className="text-xs">9:41</span>
                  <div className="flex gap-1">
                    <div className="size-4 bg-gray-800 rounded-sm" />
                    <div className="size-4 bg-gray-800 rounded-sm" />
                    <div className="size-4 bg-gray-800 rounded-sm" />
                  </div>
                </div>

                {/* Header Area */}
                <div
                  className={`relative h-16 bg-white shadow-sm flex items-center justify-between px-4 cursor-pointer transition-all ${
                    activeArea === 'header' ? 'ring-4 ring-blue-500 z-30' : ''
                  }`}
                  onClick={() => setActiveArea(activeArea === 'header' ? null : 'header')}
                >
                  <Menu className="size-6 text-gray-700" />
                  <Search className="size-6 text-gray-700" />
                  <Bell className="size-6 text-gray-700" />
                </div>

                {/* Content Area */}
                <div className="p-4 space-y-4">
                  <div className="bg-white rounded-2xl p-4 shadow-md">
                    <div className="h-4 bg-gray-200 rounded-full w-3/4 mb-2" />
                    <div className="h-4 bg-gray-200 rounded-full w-1/2" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-2xl p-3 shadow-md aspect-square" />
                    <div className="bg-white rounded-2xl p-3 shadow-md aspect-square" />
                  </div>
                </div>

                {/* Bottom Navigation */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 flex items-center justify-around px-4 cursor-pointer transition-all ${
                    activeArea === 'navigation' ? 'ring-4 ring-purple-500 z-30' : ''
                  }`}
                  onClick={() => setActiveArea(activeArea === 'navigation' ? null : 'navigation')}
                >
                  <Home className="size-6 text-blue-600" />
                  <MessageCircle className="size-6 text-gray-400" />
                  <User className="size-6 text-gray-400" />
                  <ShoppingCart className="size-6 text-gray-400" />
                </div>
              </div>
            </div>

            <p className="text-center text-sm text-gray-500 mt-4">
              Haz clic en las áreas para conocer más
            </p>
          </div>
        </div>

        {/* Areas Description */}
        <div className="space-y-4">
          <h2 className="text-2xl text-gray-800 dark:text-gray-200 mb-6">Elementos Principales</h2>
          
          {interfaceAreas.map((area) => {
            const Icon = area.icon;
            const isActive = activeArea === area.id;
            
            return (
              <button
                key={area.id}
                onClick={() => setActiveArea(isActive ? null : area.id)}
                className={`w-full text-left bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-md transition-all hover:shadow-lg border border-gray-200 dark:border-gray-700 ${
                  isActive ? `ring-2 ring-${area.color}-500 scale-105` : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`bg-linear-to-br from-${area.color}-500 to-${area.color}-600 p-3 rounded-xl shrink-0`}>
                    <Icon className="size-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 dark:text-gray-200 mb-2">{area.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{area.description}</p>
                  </div>
                  <div className={`size-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isActive ? `bg-${area.color}-500 border-${area.color}-500` : 'border-gray-300'
                  }`}>
                    {isActive && <div className="size-2 bg-white rounded-full" />}
                  </div>
                </div>
              </button>
            );
          })}

          <div className="bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
            <div className="flex gap-3 mb-3">
              <Info className="size-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-gray-800 dark:text-gray-200 mb-2">Navegación Intuitiva</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Todos los elementos están diseñados para que los alcances fácilmente con una mano, 
                  siguiendo las mejores prácticas de UX móvil.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl text-gray-800 dark:text-gray-200 mb-6">Características Clave de la Interfaz</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Diseño Minimalista',
              description: 'Interfaz limpia que resalta lo importante y elimina distracciones',
              icon: 'Sparkles'
            },
            {
              title: 'Acceso Rápido',
              description: 'Todas las funciones principales a un toque de distancia',
              icon: 'Zap'
            },
            {
              title: 'Feedback Visual',
              description: 'Animaciones sutiles que confirman cada acción',
              icon: 'Eye'
            },
            {
              title: 'Responsive',
              description: 'Se adapta perfectamente a cualquier tamaño de pantalla',
              icon: 'Smartphone'
            },
          ].map((feature, index) => (
            <div key={index} className="flex gap-4 p-4 rounded-xl bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700">
              <div className="text-blue-600">
                {feature.icon === 'Sparkles' && <Sparkles className="size-8" />}
                {feature.icon === 'Zap' && <Zap className="size-8" />}
                {feature.icon === 'Eye' && <Eye className="size-8" />}
                {feature.icon === 'Smartphone' && <Smartphone className="size-8" />}
              </div>
              <div>
                <h3 className="text-gray-800 dark:text-gray-200 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-end">
        {onNext ? (
          <button
            onClick={onNext}
            className="group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Explorar el Home</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <a
            href="/flujos/home"
            className="group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Explorar el Home</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </a>
        )}
      </div>
    </div>
  );
}
