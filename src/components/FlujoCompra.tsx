import { useState } from 'react';
import { ShoppingCart, ChevronRight, ArrowRight, Play, CreditCard, Package, Lightbulb, Zap, Lock } from 'lucide-react';

// Import real screenshots from La Rebaja
import imgDetalleProducto from '../assets/compra/compra1.png';
import imgCarrito from '../assets/compra/compra2.png';
import imgCompletaCompra from '../assets/compra/compra3.png';
import imgResumenCompra from '../assets/compra/compra4.png';
import imgCarritoVacio from '../assets/compra/compra5.png';
import imgCheckout from '../assets/compra/compra6.png';
import imgPuntoRecogida from '../assets/compra/compra7.png';
import imgDatosCheckout from '../assets/compra/compra8.png';
import imgMetodosPago from '../assets/compra/compra9.png';

// Import expanded images (.5)
import imgCarritoExpanded from '../assets/compra/compra2.5.png';
import imgCompletaCompraExpanded from '../assets/compra/compra3.5.png';
import imgCheckoutExpanded from '../assets/compra/compra6.5.png';
import imgMetodosPagoExpanded from '../assets/compra/compra9.5.png';

interface FlujoCompraProps {
  onNext?: () => void;
}

export function FlujoCompra({ onNext }: FlujoCompraProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  const [imageScale, setImageScale] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });

  // Scroll up and advance step
  const handleNext = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  // Scroll up and call external onNext if present
  const handleFinish = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (onNext) onNext();
  };

  const steps = [
    {
      title: 'Detalle del Producto',
      description: 'Revisa toda la información antes de agregar al carrito',
      image: imgDetalleProducto,
      expandedImage: imgDetalleProducto, // No tiene .5
      tips: [
        'Lee los comentarios de otros usuarios para tomar mejores decisiones',
        'Revisa la disponibilidad y el precio actualizado',
        'Agrega la cantidad deseada antes de añadir al carrito'
      ]
    },
    {
      title: 'Carrito de Compras',
      description: 'Verifica tu pedido antes de continuar al pago',
      image: imgCarrito,
      expandedImage: imgCarritoExpanded, // Tiene compra2.5.png
      tips: [
        'Ajusta cantidades directamente desde el carrito',
        'Revisa el subtotal y total antes de finalizar',
        'Puedes eliminar productos deslizando o tocando el ícono'
      ]
    },
    {
      title: 'Completa tu Compra',
      description: 'Sugerencias personalizadas para mejorar tu pedido',
      image: imgCompletaCompra,
      expandedImage: imgCompletaCompraExpanded, // Tiene compra3.5.png
      tips: [
        'Aprovecha las recomendaciones de productos complementarios',
        'Agrega artículos sugeridos para completar tu compra',
        'Las bolsas reutilizables te ayudan a cuidar el medio ambiente'
      ]
    },
    {
      title: 'Resumen de Compra',
      description: 'Revisa el detalle completo antes de pagar',
      image: imgResumenCompra,
      expandedImage: imgResumenCompra, // No tiene .5
      tips: [
        'Verifica el subtotal, costos de envío y total a pagar',
        'Puedes modificar cantidades antes de finalizar',
        'Revisa los términos y condiciones para una compra segura'
      ]
    },
    {
      title: 'Carrito Vacío',
      description: 'Estado cuando no hay productos en el carrito',
      image: imgCarritoVacio,
      expandedImage: imgCarritoVacio, // No tiene .5
      tips: [
        'Navega por categorías para descubrir productos',
        'Usa la búsqueda para encontrar lo que necesitas',
        'Los productos que agregues aparecerán aquí'
      ]
    },
    {
      title: 'Proceso de Pago',
      description: 'Completa tus datos personales, entrega y método de pago',
      image: imgCheckout,
      expandedImage: imgCheckoutExpanded, // Tiene compra6.5.png
      tips: [
        'Completa tus datos personales para la factura',
        'Usa tu ubicación actual para entregas más precisas',
        'Elige el método de pago que prefieras: tarjeta, efectivo o transferencia'
      ]
    },
    {
      title: 'Punto de Recogida',
      description: 'Opción para recoger tu pedido en tienda',
      image: imgPuntoRecogida,
      expandedImage: imgPuntoRecogida, // No tiene .5
      tips: [
        'Selecciona la tienda más cercana para recoger tu pedido',
        'Revisa los horarios de operación de la tienda',
        'Puedes hacer cambios en tu pedido antes de recogerlo'
      ]
    },
    {
      title: 'Datos de Checkout',
      description: 'Ingresa tus datos para completar la compra',
      image: imgDatosCheckout,
      expandedImage: imgDatosCheckout, // No tiene .5
      tips: [
        'Asegúrate de que todos los campos estén completos',
        'Revisa los detalles de envío antes de finalizar',
        'Puedes guardar tus datos para futuras compras'
      ]
    },
    {
      title: 'Métodos de Pago',
      description: 'Elige el método de pago que prefieras',
      image: imgMetodosPago,
      expandedImage: imgMetodosPagoExpanded, // Tiene compra9.5.png
      tips: [
        'Revisa los métodos de pago disponibles',
        'Asegúrate de que tu tarjeta esté activa y con saldo suficiente',
        'Puedes pagar con tarjeta de crédito, débito o transferencia bancaria'
      ]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-linear-to-br from-green-600 to-green-600 p-4 rounded-2xl">
          <ShoppingCart className="size-8 text-white" />
        </div>
        <div>
          <h1 className="text-4xl bg-linear-to-r from-green-600 to-green-600 bg-clip-text text-transparent">
            Proceso de Compra
          </h1>
          <p className="text-gray-600 dark:text-gray-400">De carrito a confirmación en minutos</p>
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
                  currentStep === index ? 'w-8 bg-green-600' : 'w-2 bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {/* Progress Steps */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-gray-800 dark:text-gray-200 mb-4">Progreso de compra</h3>
            <div className="space-y-3">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                    index === currentStep
                      ? 'bg-linear-to-r from-[#FFD84F]/30 to-[#FFE380]/30 dark:from-[#FFD84F]/20 dark:to-[#FFE380]/20 border-2 border-[#FFD84F]'
                      : index < currentStep
                      ? 'bg-[#FFD84F]/10 dark:bg-[#FFD84F]/5 border border-[#FFD84F]/30 dark:border-[#FFD84F]/20'
                      : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className={`size-8 rounded-full flex items-center justify-center shrink-0 ${
                    index < currentStep
                      ? 'bg-green-600 text-white'
                      : index === currentStep
                      ? 'bg-green-600 text-white ring-4 ring-green-200'
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {index < currentStep ? '✓' : index + 1}
                  </div>
                  <span className={`text-sm ${
                    index <= currentStep ? 'text-gray-800 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Current Step Info */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-100 dark:bg-green-900/30 text-green-600 size-10 rounded-full flex items-center justify-center">
                {currentStep + 1}
              </div>
              <h2 className="text-2xl text-gray-800 dark:text-gray-200">{steps[currentStep].title}</h2>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6">{steps[currentStep].description}</p>

            {/* Tips */}
            <div className="bg-linear-to-r from-[#FFD84F]/20 to-[#FFE380]/20 dark:from-[#FFD84F]/10 dark:to-[#FFE380]/10 rounded-2xl p-6 border border-[#FFD84F]/30 dark:border-[#FFD84F]/20">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="size-5 text-green-600" />
                <h3 className="text-gray-800 dark:text-gray-200">Consejos útiles</h3>
              </div>
              <ul className="space-y-3">
                {steps[currentStep].tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <ChevronRight className="size-5 text-green-600 mt-0.5 shrink-0" />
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
                onClick={handleNext}
                className="flex-1 bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer hover:bg-red-800"
              >
                Siguiente
              </button>
            ) : onNext ? (
              <button
                onClick={handleFinish}
                className="flex-1 group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                <span>Preguntas Frecuentes</span>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <a
                href="/preguntas-frecuentes"
                className="flex-1 group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                <span>Preguntas Frecuentes</span>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Key Features */}
      {/* <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl text-gray-800 dark:text-gray-200 mb-6">Checkout Optimizado</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Checkout Rápido',
              description: 'Completa tu compra en menos de 2 minutos',
              icon: 'Zap',
              color: 'yellow'
            },
            {
              title: 'Pagos Seguros',
              description: 'Encriptación SSL y cumplimiento PCI DSS',
              icon: 'Lock',
              color: 'green'
            },
            {
              title: 'Múltiples Opciones',
              description: 'Elige entre varios métodos de pago y envío',
              icon: 'CreditCard',
              color: 'blue'
            }
          ].map((feature, index) => (
            <div key={index} className={`bg-linear-to-br from-${feature.color}-50 to-${feature.color}-100 rounded-2xl p-6 border border-${feature.color}-200`}>
              <div className="mb-3">
                {feature.icon === 'Zap' && <Zap className="size-10 text-yellow-600" />}
                {feature.icon === 'Lock' && <Lock className="size-10 text-green-600" />}
                {feature.icon === 'CreditCard' && <CreditCard className="size-10 text-blue-600" />}
              </div>
              <h3 className="text-gray-800 dark:text-gray-200 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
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
            className="relative bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200 border border-gray-200 dark:border-gray-700"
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
                  className="bg-gray-50 dark:bg-gray-800 p-6 flex items-center justify-center border-r border-gray-200 dark:border-gray-700 overflow-hidden"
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
                    src={steps[currentStep].expandedImage.src} 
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
                  <div className="bg-green-50 dark:bg-green-900/30 border-l-4 border-green-600 rounded-r-xl p-4">
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{steps[currentStep].description}</p>
                  </div>

                  <div className="bg-linear-to-r from-[#FFD84F]/20 to-[#FFE380]/20 dark:from-[#FFD84F]/10 dark:to-[#FFE380]/10 rounded-2xl p-5 border border-[#FFD84F]/30 dark:border-[#FFD84F]/20">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="size-5 text-green-600" />
                      <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Consejos útiles</h4>
                    </div>
                    <ul className="space-y-3">
                      {steps[currentStep].tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="bg-green-600 text-white size-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">
                            {index + 1}
                          </div>
                          <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{tip}</span>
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