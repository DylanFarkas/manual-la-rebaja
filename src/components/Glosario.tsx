import { useState } from 'react';
import { BookOpen, Search, Lightbulb, PartyPopper, BookMarked } from 'lucide-react';

export function Glosario() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const terms = [
    { term: 'Carrito de Compras', definition: 'Espacio virtual donde se almacenan temporalmente los productos que deseas comprar antes de proceder al pago.' },
    { term: 'Checkout', definition: 'Proceso final de compra donde confirmas tu pedido, ingresas información de envío y realizas el pago.' },
    { term: 'Cupón de Descuento', definition: 'Código alfanumérico que proporciona un descuento o beneficio especial al aplicarlo durante la compra.' },
    { term: 'Encriptación SSL', definition: 'Tecnología de seguridad que protege la información que envías a través de internet, especialmente datos de pago.' },
    { term: 'Favoritos', definition: 'Lista personal donde puedes guardar productos que te interesan para encontrarlos fácilmente después.' },
    { term: 'Home', definition: 'Página principal de la aplicación donde se muestran productos destacados, ofertas y categorías principales.' },
    { term: 'Número de Pedido', definition: 'Identificador único asignado a cada compra que te permite rastrear tu pedido.' },
    { term: 'Notificaciones Push', definition: 'Mensajes que la app envía a tu dispositivo para informarte sobre ofertas, actualizaciones de pedidos, etc.' },
    { term: 'PCI DSS', definition: 'Estándar de seguridad para el procesamiento de pagos con tarjeta que garantiza la protección de tus datos financieros.' },
    { term: 'Reembolso', definition: 'Devolución del dinero pagado por un producto cuando se realiza una devolución aprobada.' },
    { term: 'SKU', definition: 'Código único de identificación de cada producto en el inventario.' },
    { term: 'Sincronización', definition: 'Proceso que actualiza automáticamente tu información entre diferentes dispositivos.' },
    { term: 'Tracking', definition: 'Seguimiento en tiempo real de la ubicación y estado de tu pedido durante el envío.' },
    { term: 'UX (Experiencia de Usuario)', definition: 'Diseño y funcionalidad pensados para que tu interacción con la app sea fácil, intuitiva y agradable.' },
    { term: 'Wishlist', definition: 'Lista de deseos donde guardas productos que te gustaría comprar en el futuro.' }
  ];

  const filteredTerms = terms.filter(item => {
    const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLetter = !selectedLetter || item.term.charAt(0).toUpperCase() === selectedLetter;
    return matchesSearch && matchesLetter;
  });

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const availableLetters = new Set(terms.map(t => t.term.charAt(0).toUpperCase()));

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-block bg-linear-to-br from-indigo-500 to-purple-600 p-6 rounded-3xl mb-6">
          <BookOpen className="size-16 text-white" />
        </div>
        <h1 className="text-5xl mb-4 text-[#DE1E2F]">
          Glosario de Términos
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Conoce el significado de términos técnicos y conceptos clave
        </p>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
          <input
            type="text"
            placeholder="Busca un término..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-indigo-500 transition-colors text-gray-900 dark:text-gray-100"
          />
        </div>
      </div>

      {/* Alphabet Filter */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => setSelectedLetter(null)}
            className={`size-10 rounded-lg transition-all ${
              selectedLetter === null
                ? 'bg-linear-to-r from-[#DE1E2F] to-[#FFD84F] text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Todo
          </button>
          {alphabet.map(letter => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter === selectedLetter ? null : letter)}
              disabled={!availableLetters.has(letter)}
              className={`size-10 rounded-lg transition-all ${
                letter === selectedLetter
                  ? 'bg-[#DE1E2F] text-white shadow-md'
                  : availableLetters.has(letter)
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700'
                  : 'bg-gray-50 dark:bg-gray-900 text-gray-300 dark:text-gray-600 cursor-not-allowed'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* Terms List */}
      <div className="space-y-4 mb-8">
        {filteredTerms.length > 0 ? (
          filteredTerms.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start gap-4">
                <div className="bg-linear-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 size-12 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-indigo-600 dark:text-indigo-400">{item.term.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-2">{item.term}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.definition}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-12 text-center border border-gray-200 dark:border-gray-700">
            <BookMarked className="size-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-2">No se encontraron términos</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Intenta con otra búsqueda o selecciona una letra diferente
            </p>
          </div>
        )}
      </div>

      {/* Info Card */}
      <div className="bg-linear-to-r from-[#FFD84F]/20 to-[#FFE380]/20 dark:from-[#FFD84F]/10 dark:to-[#FFE380]/10 rounded-3xl p-8 border border-[#FFD84F]/30 dark:border-[#FFD84F]/20">
        <div className="flex items-start gap-4">
          <Lightbulb className="size-10 text-indigo-600 shrink-0" />
          <div>
            <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-2">¿No encuentras un término?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Este glosario se actualiza constantemente. Si hay un término que no entiendes 
              y no está aquí, contáctanos y lo agregaremos.
            </p>
            <button className="bg-[#DE1E2F] text-white px-6 py-3 rounded-full hover:shadow-lg transition-all">
              Sugerir Término
            </button>
          </div>
        </div>
      </div>

      {/* Completion Message */}
      <div className="mt-12 bg-[#DE1E2F] rounded-3xl shadow-xl p-8 text-white text-center">
        <PartyPopper className="size-16 text-white mx-auto mb-4" />
        <h2 className="text-3xl mb-3">¡Felicitaciones!</h2>
        <p className="text-lg text-green-50 mb-6">
          Has completado el manual de usuario de La Rebaja. Ahora estás listo para 
          aprovechar al máximo todas las funcionalidades de nuestra app.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-[#DE1E2F] px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
            Volver al Inicio
          </button>
          <button className="bg-[#FFD84F] text-gray-900 px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
            Abrir La Rebaja App
          </button>
        </div>
      </div>
    </div>
  );
}
