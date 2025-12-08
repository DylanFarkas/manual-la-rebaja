import { useState } from 'react';
import { Home, ChevronRight, ArrowRight, Play, Lightbulb, Zap, Target, Eye } from 'lucide-react';

// Import home screenshots
import imgHome1 from '../assets/home/home1.png';
import imgHome2 from '../assets/home/home2.png';
import imgHome3 from '../assets/home/home3.png';
import imgHome4 from '../assets/home/home4.png';
import imgHome5 from '../assets/home/home5.png';

// Import expanded images
import imgHome1Expanded from '../assets/home/home1.5.png';
import imgHome2Expanded from '../assets/home/home2.5.png';
import imgHome4Expanded from '../assets/home/home4.5.png';
import imgHome5Expanded from '../assets/home/home5.5.png';

interface FlujoHomeProps {
  onNext?: () => void;
}

export function FlujoHome({ onNext }: FlujoHomeProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  const [imageScale, setImageScale] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });

  const steps = [
    {
      title: 'Pantalla Inicial con Buscador',
      description: 'La pantalla principal permite buscar productos desde la barra superior',
      image: imgHome1,
      expandedImage: imgHome1Expanded,
      tips: [
        'Usa la barra de búsqueda para encontrar productos rápidamente',
        'Consulta "Lo que otros clientes han buscado" para ver búsquedas populares',
        'Accede directamente a productos frecuentes sin escribir'
      ]
    },
    {
      title: 'Sugerencias Automáticas',
      description: 'Al escribir, el sistema despliega sugerencias inteligentes',
      image: imgHome2,
      expandedImage: imgHome2Expanded,
      tips: [
        'Las sugerencias incluyen categorías relacionadas y productos coincidentes',
        'No necesitas escribir el nombre completo del producto',
        'Selecciona "Otros resultados" para ver más opciones'
      ]
    },
    {
      title: 'Resultados con Filtros',
      description: 'Refina tu búsqueda con filtros y ordenamiento avanzado',
      image: imgHome3,
      expandedImage: imgHome3, // No hay home3.5, usa la misma
      tips: [
        'Filtra por departamento, categoría, marca y rango de precio',
        'Ordena los resultados por relevancia, descuentos o precio',
        'Combina múltiples filtros para encontrar exactamente lo que necesitas'
      ]
    },
    {
      title: 'Menú de Categorías',
      description: 'Explora el catálogo completo navegando por categorías',
      image: imgHome4,
      expandedImage: imgHome4Expanded,
      tips: [
        'Accede a todas las categorías desde el menú lateral',
        'Ideal para explorar sin usar el buscador',
        'Navega por Droguería, Alimentos, Belleza y más'
      ]
    },
    {
      title: 'Filtros Especializados',
      description: 'Filtros personalizados según el tipo de producto o necesidad',
      image: imgHome5,
      expandedImage: imgHome5Expanded,
      tips: [
        'Los filtros se adaptan al tipo de producto buscado',
        'Selecciona características específicas (ej: tipo de dolor)',
        'Ordena por "más vendidos" para ver productos populares'
      ]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-linear-to-br from-blue-600 to-blue-600 p-4 rounded-2xl">
          <Home className="size-8 text-white" />
        </div>
        <div>
          <h1 className="text-4xl bg-linear-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">
            Explorar el Home
          </h1>
          <p className="text-gray-600">Tu puerta de entrada a las mejores ofertas</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Visual Preview Area */}
        <div>
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-6 border border-gray-200 dark:border-gray-700">
            <div className="overflow-hidden rounded-2xl shadow-lg cursor-pointer transition-shadow"
                 onClick={() => setIsImageExpanded(true)}>
              <img 
                src={typeof steps[currentStep].image === 'string' ? steps[currentStep].image : steps[currentStep].image.src}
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
                  currentStep === index ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'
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
              <div className="bg-blue-100 text-blue-600 size-10 rounded-full flex items-center justify-center">
                {currentStep + 1}
              </div>
              <h2 className="text-2xl text-gray-800 dark:text-white">{steps[currentStep].title}</h2>
            </div>
            
            <p className="text-gray-600 mb-6">{steps[currentStep].description}</p>

            {/* Tips */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-[#FFD84F]/30 dark:border-[#FFD84F]/20">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="size-5 text-[#DE1E2F]" />
                <h3 className="text-gray-800 dark:text-gray-200">Consejos útiles</h3>
              </div>
              <ul className="space-y-3">
                {steps[currentStep].tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <ChevronRight className="size-5 text-[#DE1E2F] mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all cursor-pointer"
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
                <span>Asistente Virtual</span>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <a
                href="/flujos/asistente"
                className="flex-1 group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                <span>Asistente Virtual</span>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Key Features */}
      {/* <div className="bg-white rounded-3xl shadow-xl p-8">
        <h2 className="text-2xl text-gray-800 mb-6">Mejoras de UX en el Home</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Carga Rápida',
              description: 'Los productos se cargan progresivamente para una experiencia más fluida',
              icon: '⚡',
              color: 'yellow'
            },
            {
              title: 'Personalización',
              description: 'El contenido se adapta a tus preferencias e historial',
              icon: '🎯',
              color: 'blue'
            },
            {
              title: 'Búsqueda Visual',
              description: 'Encuentra lo que buscas más rápido con categorías visuales',
              icon: '👀',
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
            <div className="bg-linear-to-r from-blue-600 to-purple-600 p-3 flex items-center justify-between">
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
                    src={typeof steps[currentStep].expandedImage === 'string' ? steps[currentStep].expandedImage : steps[currentStep].expandedImage.src} 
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
                  <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-4">
                    <p className="text-sm text-gray-700 leading-relaxed">{steps[currentStep].description}</p>
                  </div>

                  <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl p-5 border border-blue-200">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="size-5 text-blue-600" />
                      <h4 className="text-sm font-semibold text-gray-800">Consejos útiles</h4>
                    </div>
                    <ul className="space-y-3">
                      {steps[currentStep].tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="bg-blue-600 text-white size-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">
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
