import { Target, Users, CheckCircle, ArrowRight, Lightbulb } from 'lucide-react';

interface IntroduccionProps {
  onNext?: () => void;
}

export function Introduccion({ onNext }: IntroduccionProps) {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl mb-4 text-[#DE1E2F]">
          Bienvenido a La Rebaja
        </h1>
        <p className="text-xl text-gray-600">
          Tu experiencia de compra, ahora más fácil e intuitiva
        </p>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 md:p-12 mb-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-3xl mb-6 text-gray-800 dark:text-gray-200">Sobre este manual</h2>
        
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          Este manual interactivo ha sido diseñado para guiarte a través de todas las mejoras 
          de experiencia de usuario que hemos implementado en La Rebaja. Descubrirás cómo 
          aprovechar al máximo cada funcionalidad de nuestra aplicación.
        </p>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-linear-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
            <Target className="size-8 text-blue-600 mb-4" />
            <h3 className="text-gray-800 dark:text-gray-200 mb-2">Objetivo</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Ayudarte a dominar todas las funcionalidades de La Rebaja de forma rápida y sencilla
            </p>
          </div>

          <div className="bg-linear-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
            <Users className="size-8 text-purple-600 mb-4" />
            <h3 className="text-gray-800 mb-2">Para quién</h3>
            <p className="text-sm text-gray-600">
              Todos los usuarios: nuevos, habituales y aquellos que buscan descubrir nuevas funciones
            </p>
          </div>

          <div className="bg-linear-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
            <CheckCircle className="size-8 text-green-600 mb-4" />
            <h3 className="text-gray-800 mb-2">Alcance</h3>
            <p className="text-sm text-gray-600">
              Cubre los 4 flujos principales: Home, Asistente Virtual, Mi Cuenta y Proceso de Compra
            </p>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-950 border-l-4 border-blue-600 rounded-lg p-6 mb-8">
          <h3 className="text-gray-800 dark:text-gray-200 mb-3">¿Qué encontrarás en este manual?</h3>
          <ul className="space-y-3">
            {[
              'Guías paso a paso con capturas de pantalla interactivas',
              'Explicación detallada de cada mejora de UX implementada',
              'Consejos y trucos para aprovechar al máximo la app',
              'Solución a preguntas frecuentes',
              'Acceso directo a soporte técnico',
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="size-5 text-blue-600 mt-0.5 shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-linear-to-r from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950 rounded-2xl p-6 border border-purple-200 dark:border-purple-800">
          <div className="flex items-start gap-3">
            <Lightbulb className="size-6 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-gray-800 dark:text-gray-200 mb-3">Consejo</h3>
              <p className="text-gray-700 dark:text-gray-300">
            Puedes navegar libremente por las secciones usando el menú superior o lateral. 
            No es necesario seguir un orden específico, aunque recomendamos empezar por 
            &quot;Conoce la interfaz&quot; si eres nuevo en la app.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Button */}
      <div className="flex justify-end">
        {onNext ? (
          <button
            onClick={onNext}
            className="group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Siguiente</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <a
            href="/interfaz"
            className="group bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Conocer la interfaz</span>
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </a>
        )}
      </div>
    </div>
  );
}