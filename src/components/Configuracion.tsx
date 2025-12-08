import { Settings, Cookie, Trash2, RefreshCw, Bell, Lock, Eye, Download, Shield, Zap, Database, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';

export function Configuracion() {
    const sections = [
        {
            icon: Cookie,
            title: 'Gestión de Cookies y Caché',
            color: 'from-orange-500 to-orange-600',
            items: [
                {
                    subtitle: '¿Qué son las cookies?',
                    description: 'Pequeños archivos que almacenan información sobre tu navegación para mejorar tu experiencia.',
                    type: 'info'
                },
                {
                    subtitle: 'Limpiar caché del navegador',
                    description: 'Si la página carga lentamente o ves información desactualizada:',
                    steps: [
                        'Chrome: Ctrl+Shift+Supr (Cmd+Shift+Supr en Mac)',
                        'Selecciona "Imágenes y archivos en caché"',
                        'Elige el rango de tiempo',
                        'Haz clic en "Borrar datos"'
                    ],
                    type: 'guide'
                },
                {
                    subtitle: 'Administrar cookies',
                    description: 'Puedes controlar qué cookies acepta tu navegador desde la configuración de privacidad.',
                    type: 'info'
                }
            ]
        },
        {
            icon: Bell,
            title: 'Preferencias de Notificaciones',
            color: 'from-blue-500 to-blue-600',
            items: [
                {
                    subtitle: 'Tipos de notificaciones',
                    description: 'En La Rebaja puedes recibir notificaciones sobre:',
                    steps: [
                        'Actualizaciones de pedidos y envíos',
                        'Ofertas y descuentos exclusivos',
                        'Productos en tu lista de deseos',
                        'Recordatorios de carrito abandonado'
                    ],
                    type: 'list'
                },
                {
                    subtitle: 'Activar/Desactivar notificaciones',
                    description: 'Puedes gestionar tus preferencias desde Mi Cuenta > Configuración > Notificaciones',
                    type: 'info'
                },
                {
                    subtitle: 'Notificaciones del navegador',
                    description: 'Para recibir notificaciones push, debes dar permiso cuando el navegador lo solicite.',
                    type: 'info'
                }
            ]
        },
        {
            icon: Lock,
            title: 'Privacidad y Seguridad',
            color: 'from-purple-500 to-purple-600',
            items: [
                {
                    subtitle: 'Cambiar contraseña',
                    description: 'Te recomendamos cambiar tu contraseña cada 3-6 meses:',
                    steps: [
                        'Ve a Mi Cuenta > Seguridad',
                        'Haz clic en "Cambiar contraseña"',
                        'Ingresa tu contraseña actual',
                        'Crea una nueva contraseña segura',
                        'Confirma el cambio'
                    ],
                    type: 'guide'
                },
                {
                    subtitle: 'Autenticación de dos factores (2FA)',
                    description: 'Añade una capa extra de seguridad activando 2FA en tu cuenta.',
                    type: 'info'
                },
                {
                    subtitle: 'Cerrar sesión en todos los dispositivos',
                    description: 'Si crees que tu cuenta fue accedida sin autorización, puedes cerrar todas las sesiones activas.',
                    type: 'info'
                }
            ]
        },
        {
            icon: Zap,
            title: 'Optimización del Rendimiento',
            color: 'from-green-500 to-green-600',
            items: [
                {
                    subtitle: 'Acelera la carga',
                    description: 'Consejos para una navegación más rápida:',
                    steps: [
                        'Cierra pestañas que no estés usando',
                        'Desactiva extensiones innecesarias del navegador',
                        'Mantén tu navegador actualizado',
                        'Usa una conexión Wi-Fi estable',
                        'Limpia el caché regularmente'
                    ],
                    type: 'list'
                },
                {
                    subtitle: 'Modo de datos reducidos',
                    description: 'Si tienes conexión limitada, puedes activar el modo de ahorro de datos en tu navegador.',
                    type: 'info'
                }
            ]
        },
        {
            icon: Database,
            title: 'Gestión de Datos',
            color: 'from-indigo-500 to-indigo-600',
            items: [
                {
                    subtitle: 'Datos almacenados localmente',
                    description: 'La Rebaja guarda temporalmente en tu navegador:',
                    steps: [
                        'Productos en tu carrito',
                        'Preferencias de visualización',
                        'Historial de búsqueda',
                        'Productos vistos recientemente'
                    ],
                    type: 'list'
                },
                // {
                //   subtitle: 'Exportar tus datos',
                //   description: 'Puedes solicitar una copia de toda tu información desde Mi Cuenta > Privacidad > Descargar mis datos.',
                //   type: 'info'
                // },
                {
                    subtitle: 'Eliminar tu cuenta',
                    description: 'Si deseas eliminar permanentemente tu cuenta y todos tus datos, contacta a soporte técnico.',
                    type: 'info'
                }
            ]
        },
        {
            icon: RefreshCw,
            title: 'Actualizaciones',
            color: 'from-pink-500 to-pink-600',
            items: [
                {
                    subtitle: 'Actualizaciones automáticas',
                    description: 'Como La Rebaja es una aplicación web, siempre tendrás la última versión al cargar la página.',
                    type: 'info'
                },
                {
                    subtitle: 'Ver novedades',
                    description: 'Puedes revisar las últimas mejoras y características en la sección "Novedades" del sitio.',
                    type: 'info'
                },
                {
                    subtitle: 'Forzar actualización',
                    description: 'Si ves contenido desactualizado, recarga la página con Ctrl+Shift+R (Cmd+Shift+R en Mac).',
                    type: 'info'
                }
            ]
        }
    ];

    const commonIssues = [
        {
            problem: 'La página no carga correctamente',
            solution: 'Limpia el caché, desactiva extensiones del navegador, o prueba en modo incógnito',
            severity: 'medium'
        },
        {
            problem: 'No puedo ver las imágenes',
            solution: 'Verifica tu conexión a internet y asegúrate de que las imágenes no estén bloqueadas en tu navegador',
            severity: 'low'
        },
        {
            problem: 'El sitio es muy lento',
            solution: 'Cierra pestañas innecesarias, limpia el caché, y verifica tu velocidad de internet',
            severity: 'medium'
        },
        {
            problem: 'Mis datos no se guardan',
            solution: 'Asegúrate de que las cookies estén habilitadas y que no estés navegando en modo incógnito',
            severity: 'high'
        }
    ];

    return (
        <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-block bg-rebaja-red dark:bg-rebaja-red-dark p-6 rounded-3xl mb-6">
                    <Settings className="size-16 text-white" />
                </div>
                <h1 className="text-5xl mb-4 text-rebaja-red dark:text-rebaja-red-light">
                    Configuración y Mantenimiento
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    Optimiza tu experiencia y mantén todo funcionando perfectamente
                </p>
            </div>

            {/* Main Sections */}
            <div className="space-y-8 mb-8">
                {sections.map((section, index) => {
                    const Icon = section.icon;
                    return (
                        <div key={index} className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="bg-rebaja-red dark:bg-rebaja-red-dark p-3 rounded-2xl flex items-center justify-center">
                                    <Icon className="size-8 text-white" />
                                </div>
                                <h2 className="text-3xl text-gray-800 dark:text-gray-200">{section.title}</h2>
                            </div>

                            <div className="space-y-6">
                                {section.items.map((item, idx) => (
                                    <div key={idx} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                                        <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-3">{item.subtitle}</h3>
                                        <p className="text-gray-600 dark:text-gray-400 mb-3">{item.description}</p>

                                        {item.steps && (
                                            <ul className="space-y-2">
                                                {item.steps.map((step, stepIdx) => (
                                                    <li key={stepIdx} className="flex items-start gap-3">
                                                        <CheckCircle className="size-5 text-rebaja-red dark:text-rebaja-red-light mt-0.5 shrink-0" />
                                                        <span className="text-gray-700 dark:text-gray-300">{step}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Common Issues */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-6">
                    <AlertTriangle className="size-8 text-rebaja-yellow dark:text-rebaja-yellow-dark" />
                    <h2 className="text-3xl text-gray-800 dark:text-gray-200">Problemas Comunes y Soluciones</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    {commonIssues.map((issue, index) => (
                        <div key={index} className="p-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
                            <div className="flex items-start gap-3 mb-3">
                                <AlertTriangle
                                    className={`size-6 shrink-0 mt-0.5 ${issue.severity === 'high'
                                            ? 'text-rebaja-red dark:text-rebaja-red-light'
                                            : issue.severity === 'medium'
                                                ? 'text-rebaja-yellow dark:text-rebaja-yellow-dark'
                                                : 'text-gray-600 dark:text-gray-400'
                                        }`}
                                />
                                <div>
                                    <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">{issue.problem}</h3>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                        <span className="font-medium">Solución:</span> {issue.solution}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Browser Specific Settings */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
                <h2 className="text-3xl text-gray-800 dark:text-gray-200 mb-6">Configuraciones por Navegador</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                            <span>🌐</span> Google Chrome
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                            <li><strong>Limpiar caché:</strong> chrome://settings/clearBrowserData</li>
                            <li><strong>Cookies:</strong> chrome://settings/cookies</li>
                            <li><strong>Notificaciones:</strong> chrome://settings/content/notifications</li>
                        </ul>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                            <span>🦊</span> Firefox
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                            <li><strong>Limpiar caché:</strong> Ctrl+Shift+Supr</li>
                            <li><strong>Cookies:</strong> Preferencias &gt; Privacidad</li>
                            <li><strong>Notificaciones:</strong> Preferencias &gt; Permisos</li>
                        </ul>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                            <span>📘</span> Safari
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                            <li><strong>Limpiar caché:</strong> Safari &gt; Borrar historial</li>
                            <li><strong>Cookies:</strong> Preferencias &gt; Privacidad</li>
                            <li><strong>Notificaciones:</strong> Preferencias &gt; Sitios web</li>
                        </ul>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                            <span>🌊</span> Edge
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                            <li><strong>Limpiar caché:</strong> edge://settings/clearBrowserData</li>
                            <li><strong>Cookies:</strong> edge://settings/content/cookies</li>
                            <li><strong>Notificaciones:</strong> edge://settings/content/notifications</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Best Practices */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-6">
                    <Shield className="size-8 text-rebaja-red dark:text-rebaja-red-light" />
                    <h2 className="text-2xl text-gray-800 dark:text-gray-200">Buenas Prácticas de Mantenimiento</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        'Limpia el caché mensualmente para evitar problemas',
                        'Mantén tu navegador actualizado a la última versión',
                        'Usa contraseñas únicas y seguras',
                        'Activa la autenticación de dos factores',
                        'Cierra sesión en dispositivos públicos',
                        'Revisa regularmente tu historial de pedidos',
                        'Mantén actualizada tu información de contacto',
                        'Haz copias de seguridad de tus datos importantes'
                    ].map((practice, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="size-5 text-rebaja-red dark:text-rebaja-red-light mt-0.5 shrink-0" />
                            <span className="text-gray-700 dark:text-gray-300">{practice}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-end mt-12">
                <a
                    href="/soporte"
                    className="group bg-[#DE1E2F] dark:bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
                >
                    <span>Soporte Técnico</span>
                    <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
        </div>
    );
}
