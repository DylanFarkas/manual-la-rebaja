import { UserPlus, LogIn, Mail, Lock, Eye, EyeOff, KeyRound, CheckCircle, AlertCircle, ArrowRight, Smartphone, Shield, Globe, Apple } from 'lucide-react';
import { useState } from 'react';

export function AccesoRegistro() {
  const [showPassword, setShowPassword] = useState(false);

  const steps = [
    {
      number: 1,
      title: 'Accede a La Rebaja',
      description: 'Visita https://www.larebajavirtual.com/ desde tu navegador favorito',
      icon: Globe,
      color: 'from-[#DE1E2F] to-[#F04555]',
      details: [
        'Escribe la URL en la barra de direcciones',
        'Agrega un marcador para acceso rápido',
        'También puedes buscar "La Rebaja" en Google'
      ]
    },
    {
      number: 2,
      title: 'Crea tu cuenta',
      description: 'Regístrate de forma rápida y segura',
      icon: UserPlus,
      color: 'from-[#DE1E2F] to-[#F04555]',
      details: [
        'Haz clic en "Crear cuenta" o "Registrarse"',
        'Completa el formulario con tus datos',
        'Acepta los términos y condiciones',
        'Verifica tu correo electrónico'
      ]
    },
    {
      number: 3,
      title: 'Inicia sesión',
      description: 'Accede con tu correo y contraseña',
      icon: LogIn,
      color: 'from-[#DE1E2F] to-[#F04555]',
      details: [
        'Ingresa tu correo electrónico',
        'Ingresa tu contraseña',
        'Marca "Recordarme" para no volver a iniciar sesión',
        'Haz clic en "Iniciar sesión"'
      ]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-block bg-linear-to-br from-[#DE1E2F] to-[#F04555] p-6 rounded-3xl mb-6">
          <UserPlus className="size-16 text-white" />
        </div>
        <h1 className="text-5xl mb-4 text-[#DE1E2F] dark:text-[#F04555]">
          Acceso y Registro
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Comienza a disfrutar de La Rebaja en minutos
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-6 mb-8">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
              <div className="flex items-start gap-6">
                {/* Number Badge */}
                <div className={`bg-linear-to-br ${step.color} size-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shrink-0`}>
                  {step.number}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="size-8 text-[#DE1E2F] dark:text-[#F04555]" />
                    <h2 className="text-2xl text-gray-800 dark:text-gray-200">{step.title}</h2>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{step.description}</p>
                  
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="size-5 text-[#DE1E2F] dark:text-[#F04555] mt-0.5 shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Registration Form Example */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-3xl text-gray-800 dark:text-gray-200 mb-6">Formulario de Registro</h2>
        
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Al crear tu cuenta, necesitarás proporcionar la siguiente información:
        </p>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nombre completo
              </label>
              <input
                type="text"
                placeholder="Juan Pérez"
                className="w-full px-4 py-3 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-[#DE1E2F] dark:focus:border-[#F04555] transition-colors text-gray-900 dark:text-gray-100"
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full px-4 py-3 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-[#DE1E2F] dark:focus:border-[#F04555] transition-colors text-gray-900 dark:text-gray-100"
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Contraseña
              </label>
              <div className="relative">
                    <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-[#DE1E2F] dark:focus:border-[#F04555] transition-colors text-gray-900 dark:text-gray-100"
                  disabled
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  type="button"
                >
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Mínimo 8 caracteres, debe incluir mayúsculas, minúsculas y números
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Teléfono (opcional)
              </label>
              <input
                type="tel"
                placeholder="+57 300 123 4567"
                className="w-full px-4 py-3 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-[#DE1E2F] dark:focus:border-[#F04555] transition-colors text-gray-900 dark:text-gray-100"
                disabled
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                id="terms"
                className="size-5 rounded border-gray-300 dark:border-gray-600 text-[#DE1E2F] focus:ring-[#DE1E2F]"
                disabled
              />
              <label htmlFor="terms" className="text-sm text-gray-700 dark:text-gray-300">
                Acepto los términos y condiciones y la política de privacidad
              </label>
            </div>

            <button
              className="w-full bg-linear-to-r from-[#DE1E2F] to-[#F04555] text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all opacity-50 cursor-not-allowed"
              disabled
            >
              Crear mi cuenta
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
          Este es un ejemplo visual. El formulario real incluye validación en tiempo real.
        </p>
      </div>

      {/* Password Recovery */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <KeyRound className="size-8 text-[#DE1E2F] dark:text-[#F04555]" />
          <h2 className="text-3xl text-gray-800 dark:text-gray-200">¿Olvidaste tu contraseña?</h2>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          No te preocupes, recuperar tu cuenta es muy fácil:
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="bg-[#DE1E2F] dark:bg-[#F04555] size-12 rounded-xl flex items-center justify-center text-white text-xl font-bold mb-4">
              1
            </div>
            <h3 className="text-gray-800 dark:text-gray-200 mb-2">Solicita recuperación</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Haz clic en "Olvidé mi contraseña" en la página de inicio de sesión
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="bg-[#DE1E2F] dark:bg-[#F04555] size-12 rounded-xl flex items-center justify-center text-white text-xl font-bold mb-4">
              2
            </div>
            <h3 className="text-gray-800 dark:text-gray-200 mb-2">Revisa tu email</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Recibirás un correo con un enlace para restablecer tu contraseña
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="bg-[#DE1E2F] dark:bg-[#F04555] size-12 rounded-xl flex items-center justify-center text-white text-xl font-bold mb-4">
              3
            </div>
            <h3 className="text-gray-800 dark:text-gray-200 mb-2">Crea nueva contraseña</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Ingresa tu nueva contraseña y listo, ya puedes acceder
            </p>
          </div>
        </div>

        <div className="mt-6 bg-yellow-50 dark:bg-yellow-950 border-l-4 border-yellow-600 dark:border-yellow-500 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="size-6 text-yellow-600 dark:text-yellow-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-gray-800 dark:text-gray-200 mb-2">Importante</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                El enlace de recuperación expira en 1 hora. Si no recibes el correo, revisa tu carpeta
                de spam o solicita uno nuevo.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Security Features */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="size-8 text-[#DE1E2F] dark:text-[#F04555]" />
          <h2 className="text-3xl text-gray-800 dark:text-gray-200">Tu seguridad es nuestra prioridad</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl">
              <Lock className="size-6 text-[#DE1E2F] dark:text-[#F04555]" />
            </div>
            <div>
              <h3 className="text-gray-800 dark:text-gray-200 mb-2">Encriptación SSL</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Todos tus datos están protegidos con encriptación de nivel bancario
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl">
              <Shield className="size-6 text-[#DE1E2F] dark:text-[#F04555]" />
            </div>
            <div>
              <h3 className="text-gray-800 dark:text-gray-200 mb-2">Autenticación segura</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Verificación de dos factores opcional para mayor seguridad
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl">
              <Mail className="size-6 text-[#DE1E2F] dark:text-[#F04555]" />
            </div>
            <div>
              <h3 className="text-gray-800 dark:text-gray-200 mb-2">Verificación de email</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Confirmamos tu identidad mediante correo electrónico
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl">
              <Eye className="size-6 text-[#DE1E2F] dark:text-[#F04555]" />
            </div>
            <div>
              <h3 className="text-gray-800 dark:text-gray-200 mb-2">Privacidad garantizada</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Nunca compartimos tu información personal con terceros
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* PWA Installation */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-700">
        <div className="flex items-start gap-4 mb-6">
          <Smartphone className="size-8 text-[#DE1E2F] dark:text-[#F04555] shrink-0" />
          <div>
            <h2 className="text-2xl text-gray-800 dark:text-gray-200 mb-2">
              Instala La Rebaja en tu dispositivo móvil
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              Puedes agregar La Rebaja a tu pantalla de inicio para acceder más rápido, como si fuera una app nativa.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <span><Apple /></span> En iOS (Safari)
            </h3>
            <ol className="space-y-2 text-sm">
              <li className="flex gap-2">
                <span className="text-[#DE1E2F] dark:text-[#F04555] font-semibold">1.</span>
                <span className="text-gray-700 dark:text-gray-300">Abre larebaja.com en Safari</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#DE1E2F] dark:text-[#F04555] font-semibold">2.</span>
                <span className="text-gray-700 dark:text-gray-300">Toca el botón de compartir</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#DE1E2F] dark:text-[#F04555] font-semibold">3.</span>
                <span className="text-gray-700 dark:text-gray-300">Selecciona "Agregar a pantalla de inicio"</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#DE1E2F] dark:text-[#F04555] font-semibold">4.</span>
                <span className="text-gray-700 dark:text-gray-300">Confirma tocando "Agregar"</span>
              </li>
            </ol>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <span><Smartphone/></span> En Android (Chrome)
            </h3>
            <ol className="space-y-2 text-sm">
              <li className="flex gap-2">
                <span className="text-[#DE1E2F] dark:text-[#F04555] font-semibold">1.</span>
                <span className="text-gray-700 dark:text-gray-300">Abre larebaja.com en Chrome</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#DE1E2F] dark:text-[#F04555] font-semibold">2.</span>
                <span className="text-gray-700 dark:text-gray-300">Toca el menú (tres puntos)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#DE1E2F] dark:text-[#F04555] font-semibold">3.</span>
                <span className="text-gray-700 dark:text-gray-300">Selecciona "Agregar a pantalla de inicio"</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#DE1E2F] dark:text-[#F04555] font-semibold">4.</span>
                <span className="text-gray-700 dark:text-gray-300">Confirma tocando "Agregar"</span>
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Navigation Button */}
      <div className="flex justify-end mt-12">
        <a
          href="/interfaz"
          className="group bg-[#DE1E2F] dark:bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
        >
          <span>Conocer la Interfaz</span>
          <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}
