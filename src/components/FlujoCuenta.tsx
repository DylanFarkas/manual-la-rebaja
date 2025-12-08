import { useState } from 'react';
import { User, ChevronRight, ArrowRight, Settings, Shield, Lightbulb, UserCircle, Package, MapPin, CreditCard, Lock, RefreshCw } from 'lucide-react';

// Import real screenshots from La Rebaja
import imgTarjeta from '../assets/cuenta/cuenta1.png';
import imgPedidos from '../assets/cuenta/cuenta2.png';
import imgPerfil from '../assets/cuenta/cuenta3.png';
import imgDirecciones from '../assets/cuenta/cuenta4.png';
import imgFavoritos from '../assets/cuenta/cuenta5.png';

interface FlujoCuentaProps {
  onNext?: () => void;
}

export function FlujoCuenta({ onNext }: FlujoCuentaProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  const [imageScale, setImageScale] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });

  const steps = [
    {
      title: 'Menú de Mi Cuenta',
      description: 'Accede a todas las opciones de tu perfil desde un menú lateral intuitivo',
      image: imgTarjeta,
      tips: [
        'Agrega tarjetas de pago para compras rápidas y seguras',
        //'Navegación clara con iconos identificables',
        'Acceso rápido a todas las secciones desde un solo lugar',
        'Diseño responsivo que se adapta a tu dispositivo'
      ]
    },
    {
      title: 'Historial de Pedidos',
      description: 'Rastrea todas tus compras en un solo lugar',
      image: imgPedidos,
      tips: [
        'Filtra pedidos por estado: entregados, en camino, cancelados',
        'Vuelve a comprar productos con un clic',
      ]
    },
    {
      title: 'Perfil Personal',
      description: 'Gestiona tu información de manera sencilla',
      image: imgPerfil,
      tips: [
        'Actualiza tus datos con un solo toque',
        'Completa todos los campos para una mejor experiencia',
        'Verifica tu correo y teléfono para mayor seguridad'
      ]
    },
    {
      title: 'Gestión de Direcciones',
      description: 'Administra tus direcciones de envío',
      image: imgDirecciones,
      tips: [
        'Agrega múltiples direcciones para envíos rápidos',
        'Marca una dirección como predeterminada',
        'Incluye instrucciones especiales de entrega'
      ]
    },
    {
      title: 'Lista de Favoritos',
      description: 'Guarda tus productos preferidos para comprarlos después',
      image: imgFavoritos,
      tips: [
        'Añade productos con un solo toque al ícono de corazón',
        'Recibe notificaciones cuando tus favoritos tengan descuento',
        //'Comparte tu lista de favoritos con familiares'
      ]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-rebaja-red-light dark:bg-rebaja-red-dark p-4 rounded-2xl">
          <User className="size-8 text-white" />
        </div>
        <div>
          <h1 className="text-4xl bg-linear-to-r from-red-600 to-red-600 bg-clip-text text-transparent">
            Mi Cuenta
          </h1>
          <p className="text-gray-600">Tu espacio personal en La Rebaja</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Visual Preview Area */}
        <div>
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-6 border border-gray-200 dark:border-gray-700">
            <div className="overflow-hidden rounded-2xl shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                 onClick={() => setIsImageExpanded(true)}>
              <img 
                src={steps[currentStep].image.src} 
                alt={steps[currentStep].title}
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">Clic para ampliar</p>
          </div>

          {/* Step Indicators */}
          <div className="flex gap-2 justify-center">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`h-2 rounded-full transition-all ${
                  currentStep === index ? 'w-8 bg-red-600' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {/* Current Step Info */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl mb-6 border border-gray-200 dark:border-gray-700 p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-pink-100 text-red-600 size-10 rounded-full flex items-center justify-center">
                {currentStep + 1}
              </div>
              <h2 className="text-2xl text-gray-800 dark:text-white">{steps[currentStep].title}</h2>
            </div>
            
            <p className="text-gray-600 mb-6">{steps[currentStep].description}</p>

            {/* Tips */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-[#FFD84F]/30 dark:border-[#FFD84F]/20">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="size-5 text-red-600" />
                <h3 className="text-gray-800 dark:text-gray-200">Consejos útiles</h3>
              </div>
              <ul className="space-y-3">
                {steps[currentStep].tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <ChevronRight className="size-5 text-red-600 mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Actions */}
          {/* <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">Acciones Rápidas</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: UserCircle, label: 'Editar perfil' },
                { icon: Package, label: 'Ver pedidos' },
                { icon: MapPin, label: 'Direcciones' },
                { icon: CreditCard, label: 'Pagos' }
              ].map((action, index) => (
                <button
                  key={index}
                  className="bg-linear-to-br from-[#FFD84F]/20 to-[#FFE380]/20 rounded-xl p-4 text-center hover:shadow-md transition-all border border-[#FFD84F]/30"
                >
                  <action.icon className="size-6 mx-auto mb-2 text-[#DE1E2F]" />
                  <div className="text-xs text-gray-700">{action.label}</div>
                </button>
              ))}
            </div>
          </div> */}

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-200 transition-all cursor-pointer"
              >
                Anterior
              </button>
            )}
            {currentStep < steps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="flex-1 bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer hover:bg-red-800"
              >
                Siguiente
              </button>
            ) : onNext ? (
              <button
                onClick={onNext}
                className="flex-1 group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                <span>Proceso de Compra</span>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <a
                href="/flujos/compra"
                className="flex-1 group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                <span>Proceso de Compra</span>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Key Features */}
      {/* <div className="bg-white rounded-3xl shadow-xl p-8">
        <h2 className="text-2xl text-gray-800 mb-6">Gestión de Cuenta Mejorada</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Seguridad',
              description: 'Tus datos protegidos con encriptación de última generación',
              icon: '🔒',
              color: 'pink'
            },
            {
              title: 'Sincronización',
              description: 'Accede a tu cuenta desde cualquier dispositivo',
              icon: '🔄',
              color: 'blue'
            },
            {
              title: 'Control Total',
              description: 'Gestiona cada aspecto de tu experiencia de compra',
              icon: '⚙️',
              color: 'purple'
            }
          ].map((feature, index) => (
            <div key={index} className={`bg-linear-to-br from-${feature.color}-50 to-${feature.color}-100 rounded-2xl p-6 border border-${feature.color}-200`}>
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div> */}

      {/* Modal de imagen ampliada */}
      {isImageExpanded && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsImageExpanded(false)}
        >
          <div 
            className="relative bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del modal */}
            <div className="bg-[#DE1E2F] p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 text-white size-7 rounded-full flex items-center justify-center text-xs font-semibold">
                  {currentStep + 1}
                </div>
                <h3 className="text-base font-semibold text-white">{steps[currentStep].title}</h3>
              </div>
              <button
                onClick={() => setIsImageExpanded(false)}
                className="text-white/80 hover:text-white hover:bg-white/20 rounded-full p-1.5 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Contenedor principal con grid */}
            <div className="overflow-y-auto max-h-[calc(90vh-56px)]">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Imagen a la izquierda */}
                <div 
                  className="bg-gray-50 p-6 flex items-center justify-center border-r border-gray-200 overflow-hidden"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    setImagePosition({ x, y });
                    setImageScale(1.5);
                  }}
                  onMouseLeave={() => {
                    setImageScale(1);
                    setImagePosition({ x: 50, y: 50 });
                  }}
                >
                  <img 
                    src={steps[currentStep].image.src} 
                    alt={steps[currentStep].title}
                    className="w-full h-auto max-h-[calc(50vh-10px)] object-contain rounded-lg shadow-lg transition-transform duration-300 ease-out"
                    style={{
                      transform: `scale(${imageScale})`,
                      transformOrigin: `${imagePosition.x}% ${imagePosition.y}%`
                    }}
                  />
                </div>

                {/* Información a la derecha */}
                <div className="p-6 space-y-4 flex flex-col justify-center">
                  <div className="bg-pink-50 border-l-4 border-pink-600 rounded-r-xl p-4">
                    <p className="text-sm text-gray-700 leading-relaxed">{steps[currentStep].description}</p>
                  </div>

                  <div className="bg-linear-to-r from-[#FFD84F]/20 to-[#FFE380]/20 rounded-2xl p-5 border border-[#FFD84F]/30">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="size-5 text-pink-600" />
                      <h4 className="text-sm font-semibold text-gray-800">Consejos útiles</h4>
                    </div>
                    <ul className="space-y-3">
                      {steps[currentStep].tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="bg-pink-600 text-white size-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">
                            {index + 1}
                          </div>
                          <span className="text-sm text-gray-700 leading-relaxed">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}