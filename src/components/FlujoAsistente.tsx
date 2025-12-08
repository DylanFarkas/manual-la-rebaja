import { useState } from 'react';
import { MessageCircle, ChevronRight, ArrowRight, Play, Bot, Zap, Lightbulb, Brain, TrendingUp } from 'lucide-react';

// Import real screenshots from La Rebaja
import imgAsistenteBoton from '../assets/asistente/asistente1.png';
import imgAsistenteFormulario from '../assets/asistente/asistente2.png';
import imgAsistenteOpciones from '../assets/asistente/asistente3.png';
import imgAsistente4 from '../assets/asistente/asistente4.png';
import imgAsistente5 from '../assets/asistente/asistente5.png';

// Import expanded images (.5)
import imgAsistenteFormularioExpanded from '../assets/asistente/asistente2.5.png';
import imgAsistenteOpcionesExpanded from '../assets/asistente/asistente3.5.png';
import imgAsistente4Expanded from '../assets/asistente/asistente4.5.png';
import imgAsistente5Expanded from '../assets/asistente/asistente5.5.png';

interface FlujoAsistenteProps {
  onNext?: () => void;
}

export function FlujoAsistente({ onNext }: FlujoAsistenteProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  const [imageScale, setImageScale] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });

  const steps = [
      {
      title: 'Botón Flotante del Asistente',
      description: 'Acceso rápido desde cualquier pantalla',
      image: imgAsistenteBoton.src,
      expandedImage: imgAsistenteBoton.src, 
      tips: [
        'El botón flotante está disponible en todas las pantallas',
        'Toca el ícono del asistente para iniciar una conversación',
        'El asistente está disponible 24/7 para ayudarte'
      ]
    },
    {
      title: 'Iniciar Conversación',
      description: 'Completa tus datos para personalizar la experiencia',
      image: imgAsistenteFormulario.src,
      expandedImage: imgAsistenteFormularioExpanded.src, 
      tips: [
        'Ingresa tu nombre y teléfono para iniciar',
        'Los datos ayudan a personalizar las respuestas',
        'Tu información está protegida y segura'
      ]
    },
    {
      title: 'Opciones Rápidas',
      description: 'Accede a las funciones más comunes con un toque',
      image: imgAsistenteOpciones.src,
      expandedImage: imgAsistenteOpcionesExpanded.src, 
      tips: [
        'Usa las opciones predefinidas para acciones rápidas',
        'Compra ahora, revisa promociones o rastrea pedidos',
        'Envía reclamos y sugerencias directamente desde aquí'
      ]
    },
    {
      title: 'Asistente Responde Preguntas',
      description: 'Consulta información sobre productos, servicios y ayuda en tiempo real. El asistente puede responder dudas frecuentes y guiarte en el proceso de compra.',
      image: imgAsistente4.src,
      expandedImage: imgAsistente4Expanded.src, 
      tips: [
        'Pregunta por disponibilidad de productos o detalles de uso',
        'Solicita ayuda para encontrar promociones o descuentos',
        'Recibe soporte inmediato sobre el funcionamiento de la web'
      ]
    },
    {
      title: 'Seguimiento y Estado de Pedidos',
      description: 'Visualiza el estado de tus pedidos y recibe notificaciones automáticas sobre envíos, entregas o incidencias. El asistente te mantiene informado en todo momento.',
      image: imgAsistente5.src,
      expandedImage: imgAsistente5Expanded.src, 
      tips: [
        'Consulta el estado actual de tus compras',
        'Recibe alertas sobre cambios o entregas',
        'Gestiona reclamos o devoluciones desde el chat'
      ]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-linear-to-br from-purple-600 to-purple-600 p-4 rounded-2xl">
          <MessageCircle className="size-8 text-white" />
        </div>
        <div>
          <h1 className="text-4xl bg-linear-to-r from-purple-600 to-purple-600 bg-clip-text text-transparent">
            Asistente Virtual
          </h1>
          <p className="text-gray-600">Tu ayudante personal para compras inteligentes</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Visual Preview Area */}
        <div>
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-6 border border-gray-200 dark:border-gray-700">
            <div className="overflow-hidden rounded-2xl shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                 onClick={() => setIsImageExpanded(true)}>
              <img
                src={steps[currentStep].image}
                alt={steps[currentStep].title}
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="text-center text-sm text-gray-500 mt-3">Clic para ampliar</p>
          </div>

          {/* Step Indicators */}
          <div className="flex gap-2 justify-center">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`h-2 rounded-full transition-all ${currentStep === index ? 'w-8 bg-purple-600' : 'w-2 bg-gray-300'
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
              <div className="bg-purple-100 text-purple-600 size-10 rounded-full flex items-center justify-center">
                {currentStep + 1}
              </div>
              <h2 className="text-2xl text-gray-800 dark:text-white">{steps[currentStep].title}</h2>
            </div>

            <p className="text-gray-600 mb-6">{steps[currentStep].description}</p>

            {/* Tips */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-[#FFD84F]/30 dark:border-[#FFD84F]/20">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="size-5 text-purple-600" />
                <h3 className="text-gray-800 dark:text-gray-200">Consejos útiles</h3>
              </div>
              <ul className="space-y-3">
                {steps[currentStep].tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <ChevronRight className="size-5 text-purple-600 mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Example Interactions */}
          {/* <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">Ejemplos de preguntas</h3>
            <div className="space-y-3">
              {[
                '¿Dónde está mi pedido?',
                'Quiero devolver un producto',
                'Muéstrame ofertas en electrónica',
                '¿Cómo aplico un cupón de descuento?'
              ].map((question, index) => (
                <div key={index} className="bg-linear-to-r from-[#FFD84F]/20 to-[#FFE380]/20 rounded-xl p-3 text-sm text-gray-700 border border-[#FFD84F]/30">
                  {question}
                </div>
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
                <span>Mi Cuenta</span>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <a
                href="/flujos/cuenta"
                className="flex-1 group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                <span>Mi Cuenta</span>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Key Features */}
      {/* <div className="bg-white rounded-3xl shadow-xl p-8">
        <h2 className="text-2xl text-gray-800 mb-6">Capacidades del Asistente</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'IA Avanzada',
              description: 'Comprende contexto y ofrece respuestas precisas',
              icon: 'Brain',
              color: 'purple'
            },
            {
              title: 'Respuestas Rápidas',
              description: 'Obtén ayuda en segundos, no en minutos',
              icon: 'Zap',
              color: 'yellow'
            },
            {
              title: 'Aprendizaje Continuo',
              description: 'Mejora con cada interacción para servirte mejor',
              icon: 'TrendingUp',
              color: 'green'
            }
          ].map((feature, index) => (
            <div key={index} className={`bg-linear-to-br from-${feature.color}-50 to-${feature.color}-100 rounded-2xl p-6 border border-${feature.color}-200`}>
              <div className="mb-3">
                {feature.icon === 'Brain' && <Brain className="size-10 text-purple-600" />}
                {feature.icon === 'Zap' && <Zap className="size-10 text-yellow-600" />}
                {feature.icon === 'TrendingUp' && <TrendingUp className="size-10 text-green-600" />}
              </div>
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
                    src={steps[currentStep].expandedImage} 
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
                  <div className="bg-purple-50 border-l-4 border-purple-600 rounded-r-xl p-4">
                    <p className="text-sm text-gray-700 leading-relaxed">{steps[currentStep].description}</p>
                  </div>

                  <div className="bg-linear-to-r from-[#FFD84F]/20 to-[#FFE380]/20 rounded-2xl p-5 border border-[#FFD84F]/30">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="size-5 text-purple-600" />
                      <h4 className="text-sm font-semibold text-gray-800">Consejos útiles</h4>
                    </div>
                    <ul className="space-y-3">
                      {steps[currentStep].tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="bg-purple-600 text-white size-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">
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