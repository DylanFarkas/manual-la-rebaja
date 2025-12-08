import { Mail, Phone, MessageCircle, Clock, MapPin, ArrowRight, Send, Lightbulb, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

interface SoporteProps {
  onNext?: () => void;
}

export function Soporte({ onNext }: SoporteProps) {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-block bg-linear-to-br from-yellow-500 to-yellow-500 p-6 rounded-3xl mb-6">
          <MessageCircle className="size-16 text-white" />
        </div>
        <h1 className="text-5xl mb-4 text-[#DE1E2F]">
          Soporte Técnico
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Estamos aquí para ayudarte cuando lo necesites
        </p>
      </div>

      {/* Contact Methods */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[
          {
            icon: MessageCircle,
            title: 'Chat en Vivo',
            description: 'Respuesta inmediata',
            detail: 'Disponible 24/7',
            color: 'from-[#DE1E2F] to-[#B01825]',
            action: 'Iniciar Chat'
          },
          {
            icon: Mail,
            title: 'Correo Electrónico',
            description: 'soporte@larebaja.com',
            detail: 'Respuesta en 24h',
            color: 'from-[#FFD84F] to-[#E5C23E]',
            action: 'Enviar Email'
          },
          {
            icon: Phone,
            title: 'Teléfono',
            description: '+57 (1) 234-5678',
            detail: 'Lun-Vie 8AM-8PM',
            color: 'from-[#F04555] to-[#DE1E2F]',
            action: 'Llamar Ahora'
          }
        ].map((method, index) => {
          const Icon = method.icon;
          return (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6 hover:shadow-2xl transition-all hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
              <div className={`bg-linear-to-br ${method.color} p-4 rounded-2xl inline-block mb-4`}>
                <Icon className="size-8 text-white" />
              </div>
              <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-2">{method.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-1">{method.description}</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">{method.detail}</p>
              <button className={`w-full bg-linear-to-r ${method.color} text-white py-3 rounded-full hover:shadow-lg transition-all`}>
                {method.action}
              </button>
            </div>
          );
        })}
      </div>

      {/* Contact Form */}
      {/* <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl text-gray-800 dark:text-gray-200 mb-6">Envíanos un Mensaje</h2>
        
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">Nombre Completo</label>
              <input
                type="text"
                placeholder="Tu nombre"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-gray-900 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">Correo Electrónico</label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-gray-900 dark:text-gray-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">Asunto</label>
            <select className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-gray-900 dark:text-gray-100">
              <option>Selecciona un tema</option>
              <option>Problema con un pedido</option>
              <option>Devolución o reembolso</option>
              <option>Problema técnico</option>
              <option>Sugerencia o comentario</option>
              <option>Otro</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">Mensaje</label>
            <textarea
              rows={6}
              placeholder="Describe tu consulta o problema..."
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 transition-colors resize-none text-gray-900 dark:text-gray-100"
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto bg-[#DE1E2F] text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
          >
            <Send className="size-5" />
            <span>Enviar Mensaje</span>
          </button>
        </form>
      </div> */}

      {/* Office Info */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl">
              <Clock className="size-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-2">Horarios de Atención</h3>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p>Lunes a Viernes: 8:00 AM - 8:00 PM</p>
                <p>Sábados: 9:00 AM - 6:00 PM</p>
                <p>Domingos: 10:00 AM - 4:00 PM</p>
                <p className="text-sm text-gray-500 mt-3">Chat en vivo disponible 24/7</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl">
              <MapPin className="size-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-2">Oficinas Principales</h3>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p>Calle 123 #45-67</p>
                <p>Bogotá, Colombia</p>
                <p>Edificio La Rebaja, Piso 5</p>
                <p className="text-sm text-gray-500 mt-3">Visitas solo con cita previa</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 mb-8">
        <div className="flex items-start gap-3 mb-4">
          <Lightbulb className="size-6 text-blue-600 shrink-0 mt-1" />
          <h3 className="text-xl text-gray-800 dark:text-gray-200">Consejos para obtener ayuda más rápido</h3>
        </div>
        <ul className="space-y-3 text-gray-700 dark:text-gray-300">
          <li className="flex items-start gap-3">
            <span className="text-blue-600 mt-1">•</span>
            <span>Ten a la mano tu número de pedido si consultas sobre un pedido específico</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-blue-600 mt-1">•</span>
            <span>Incluye capturas de pantalla si reportas un problema técnico</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-blue-600 mt-1">•</span>
            <span>Revisa primero las Preguntas Frecuentes - muchas dudas tienen respuesta inmediata ahí</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-blue-600 mt-1">•</span>
            <span>Usa el chat en vivo para consultas urgentes</span>
          </li>
        </ul>
      </div>

      {/* Social Media */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl text-gray-800 dark:text-gray-200 mb-6">Síguenos en Redes Sociales</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Facebook', color: 'bg-gray-50 dark:bg-gray-800', icon: 'Facebook' },
            { name: 'Instagram', color: 'bg-gray-50 dark:bg-gray-800', icon: 'Instagram' },
            { name: 'Twitter', color: 'bg-gray-50 dark:bg-gray-800', icon: 'Twitter' },
            { name: 'YouTube', color: 'bg-gray-50 dark:bg-gray-800', icon: 'Youtube' }
          ].map((social, index) => (
            <button
              key={index}
              className={`${social.color} text-white p-4 rounded-2xl hover:shadow-lg transition-all hover:scale-105`}
            >
              <div className="mb-2 flex justify-center">
                {social.icon === 'Facebook' && <Facebook className="size-8 text-gray-600 dark:text-gray-200" />}
                {social.icon === 'Instagram' && <Instagram className="size-8 text-gray-600 dark:text-gray-200" />}
                {social.icon === 'Twitter' && <Twitter className="size-8 text-gray-600 dark:text-gray-200" />}
                {social.icon === 'Youtube' && <Youtube className="size-8 text-gray-600 dark:text-gray-200" />}
              </div>
              <div className="text-sm dark:text-gray-200 text-gray-900">{social.name}</div>
            </button>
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
            <span>Ver Glosario</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <a
            href="/glosario"
            className="group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Ver Glosario</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </a>
        )}
      </div>
    </div>
  );
}
