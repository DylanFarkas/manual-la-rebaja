import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronRight, Search, ArrowRight, UserCircle, Package, CreditCard, Undo2, Settings } from 'lucide-react';

interface SolucionProblemasProps {
  onNext?: () => void;
}

export function SolucionProblemas({ onNext }: SolucionProblemasProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      category: 'Cuenta y Acceso',
      icon: 'UserCircle',
      questions: [
        {
          q: '¿Cómo recupero mi contraseña?',
          a: 'Toca en "Olvidé mi contraseña" en la pantalla de inicio de sesión. Recibirás un correo con instrucciones para crear una nueva contraseña. Si no recibes el correo, revisa tu carpeta de spam.'
        },
        {
          q: '¿Puedo usar la misma cuenta en varios dispositivos?',
          a: 'Sí, puedes acceder a tu cuenta desde cualquier dispositivo. Tus datos, pedidos y carrito se sincronizan automáticamente.'
        },
        {
          q: '¿Cómo actualizo mi información personal?',
          a: 'Ve a Mi Cuenta > Configuración > Editar Perfil. Allí podrás actualizar tu nombre, correo, teléfono y foto de perfil.'
        }
      ]
    },
    {
      category: 'Pedidos y Envíos',
      icon: 'Package',
      questions: [
        {
          q: '¿Cómo rastro mi pedido?',
          a: 'Ve a Mi Cuenta > Mis Pedidos. Selecciona el pedido que quieres rastrear y verás su estado en tiempo real con un mapa de seguimiento.'
        },
        {
          q: '¿Cuánto tiempo tarda el envío?',
          a: 'Los tiempos de envío varían según tu ubicación: Ciudad: 1-2 días hábiles, Nacional: 3-5 días hábiles, Zonas rurales: 5-7 días hábiles.'
        },
        {
          q: '¿Puedo cambiar la dirección de envío después de hacer el pedido?',
          a: 'Sí, si el pedido aún no ha sido despachado. Ve a Mis Pedidos, selecciona el pedido y toca "Modificar dirección". Si ya fue despachado, contacta a soporte.'
        }
      ]
    },
    {
      category: 'Pagos y Facturación',
      icon: 'CreditCard',
      questions: [
        {
          q: '¿Qué métodos de pago aceptan?',
          a: 'Aceptamos tarjetas de crédito/débito (Visa, Mastercard, American Express), transferencias bancarias, PayPal y pago contra entrega en zonas seleccionadas.'
        },
        {
          q: '¿Mis datos de pago están seguros?',
          a: 'Absolutamente. Usamos encriptación SSL de 256 bits y cumplimos con el estándar PCI DSS. Nunca almacenamos información completa de tarjetas.'
        },
        {
          q: '¿Cómo aplico un cupón de descuento?',
          a: 'En el carrito de compras, verás un campo que dice "Aplicar cupón". Ingresa tu código y toca "Aplicar". El descuento se reflejará inmediatamente.'
        }
      ]
    },
    {
      category: 'Devoluciones y Reembolsos',
      icon: 'Undo2',
      questions: [
        {
          q: '¿Cuál es la política de devoluciones?',
          a: 'Tienes 30 días desde la recepción para devolver productos. El producto debe estar sin usar, con etiquetas y en su empaque original.'
        },
        {
          q: '¿Cómo inicio una devolución?',
          a: 'Ve a Mi Cuenta > Mis Pedidos > Selecciona el producto > "Solicitar devolución". Sigue los pasos y recibirás una etiqueta de envío por correo.'
        },
        {
          q: '¿Cuánto tarda el reembolso?',
          a: 'Una vez recibido y verificado el producto, el reembolso se procesa en 3-5 días hábiles. Aparecerá en tu método de pago original en 5-10 días hábiles.'
        }
      ]
    },
    {
      category: 'Problemas Técnicos',
      icon: 'Settings',
      questions: [
        {
          q: 'La app se cierra inesperadamente',
          a: 'Intenta: 1) Cerrar completamente la app y abrirla de nuevo, 2) Borrar el caché en Configuración > Apps > La Rebaja > Borrar caché, 3) Actualizar a la última versión, 4) Reiniciar tu dispositivo.'
        },
        {
          q: 'No puedo ver las imágenes de productos',
          a: 'Verifica tu conexión a internet. Si el problema persiste, ve a Configuración de la app y activa "Cargar imágenes de alta calidad".'
        },
        {
          q: 'El asistente virtual no responde',
          a: 'Asegúrate de tener conexión a internet estable. Si el problema continúa, cierra y abre la app. El asistente también puede estar en mantenimiento temporalmente.'
        }
      ]
    }
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      item => 
        item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (typeof item.a === 'string' && item.a.toLowerCase().includes(searchTerm.toLowerCase()))
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-block bg-linear-to-br from-blue-600 to-blue-600 p-6 rounded-3xl mb-6">
          <HelpCircle className="size-16 text-white" />
        </div>
        <h1 className="text-5xl mb-4 text-blue-600">
          Preguntas Frecuentes
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Encuentra respuestas rápidas a las dudas más comunes
        </p>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
          <input
            type="text"
            placeholder="Busca tu pregunta aquí..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-blue-500 transition-colors text-gray-900 dark:text-gray-100"
          />
        </div>
      </div>

      {/* FAQs */}
      <div className="space-y-6 mb-8">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="bg-linear-to-r from-[#FFD84F]/20 to-[#FFE380]/20 dark:from-[#FFD84F]/10 dark:to-[#FFE380]/10 p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="text-blue-600">
                    {category.icon === 'UserCircle' && <UserCircle className="size-8" />}
                    {category.icon === 'Package' && <Package className="size-8" />}
                    {category.icon === 'CreditCard' && <CreditCard className="size-8" />}
                    {category.icon === 'Undo2' && <Undo2 className="size-8" />}
                    {category.icon === 'Settings' && <Settings className="size-8" />}
                  </div>
                  <h2 className="text-2xl text-gray-800 dark:text-gray-200">{category.category}</h2>
                </div>
              </div>
              
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {category.questions.map((item, index) => {
                  const globalIndex = categoryIndex * 100 + index;
                  const isExpanded = expandedFaq === globalIndex;
                  
                  return (
                    <div key={index}>
                      <button
                        onClick={() => setExpandedFaq(isExpanded ? null : globalIndex)}
                        className="w-full text-left p-6 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`mt-1 transition-transform ${isExpanded ? 'rotate-90' : ''}`}>
                            <ChevronRight className="size-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-gray-800 dark:text-gray-200 mb-1">{item.q}</h3>
                            {isExpanded && (
                              <p className="text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
                                {item.a}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-12 text-center border border-gray-200 dark:border-gray-700">
            <Search className="size-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-2">No encontramos resultados</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Intenta con otros términos de búsqueda o contacta a soporte
            </p>
          </div>
        )}
      </div>

      {/* Help Card */}
      <div className="bg-[#DE1E2F] rounded-3xl shadow-xl p-8 text-white mb-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h2 className="text-3xl mb-3">¿No encontraste lo que buscabas?</h2>
            <p className="text-blue-100 mb-4">
              Nuestro equipo de soporte está listo para ayudarte las 24 horas del día
            </p>
          </div>
          <button
            onClick={onNext}
            className="bg-white text-blue-600 px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Contactar Soporte
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-end">
        {onNext ? (
          <button
            onClick={onNext}
            className="group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Ir a Configuración</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <a
            href="/configuracion"
            className="group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Ir a Configuración</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </a>
        )}
      </div>
    </div>
  );
}