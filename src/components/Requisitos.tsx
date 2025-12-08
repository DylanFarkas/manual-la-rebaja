import { Monitor, Smartphone, Wifi, CheckCircle, AlertCircle, Chrome, Globe, Zap, HardDrive, ArrowRight, Lightbulb } from 'lucide-react';

export function Requisitos() {
    const browsers = [
        { name: 'Google Chrome', version: '90+', recommended: true },
        { name: 'Mozilla Firefox', version: '88+', recommended: true },
        { name: 'Safari', version: '14+', recommended: true },
        { name: 'Microsoft Edge', version: '90+', recommended: true },
        { name: 'Opera', version: '76+', recommended: false }
    ];

    const requirements = [
        {
            icon: Monitor,
            title: 'Resolución de Pantalla',
            min: '1280 x 720 píxeles',
            recommended: '1920 x 1080 píxeles o superior',
            color: 'from-[#DE1E2F] to-[#DE1E2F]'
        },
        {
            icon: Wifi,
            title: 'Conexión a Internet',
            min: '5 Mbps',
            recommended: '10 Mbps o superior',
            color: 'from-[#DE1E2F] to-[#DE1E2F]'
        },
        {
            icon: HardDrive,
            title: 'Espacio en Caché',
            min: '50 MB disponibles',
            recommended: '100 MB o más',
            color: 'from-[#DE1E2F] to-[#DE1E2F]'
        },
        {
            icon: Zap,
            title: 'Procesador',
            min: 'Dual-core 1.5 GHz',
            recommended: 'Quad-core 2.0 GHz o superior',
            color: 'from-[#DE1E2F] to-[#DE1E2F]'
        }
    ];

    const features = [
        { name: 'JavaScript', required: true },
        { name: 'Cookies', required: true },
        { name: 'LocalStorage', required: true },
        { name: 'Geolocalización', required: false },
        { name: 'Notificaciones', required: false }
    ];

    return (
        <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-block bg-linear-to-br from-[#DE1E2F] to-[#F04555] p-6 rounded-3xl mb-6">
                    <Monitor className="size-16 text-white" />
                </div>
                <h1 className="text-5xl mb-4 text-[#DE1E2F] dark:text-[#F04555]">
                    Requisitos del Sistema
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    Asegúrate de tener todo listo para la mejor experiencia
                </p>
            </div>

            {/* Browsers Section */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-6">
                    <Globe className="size-8 text-[#DE1E2F] dark:text-[#F04555]" />
                    <h2 className="text-3xl text-gray-800 dark:text-gray-200">Navegadores Compatibles</h2>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6">
                    La Rebaja funciona en los navegadores más populares. Para obtener el mejor rendimiento,
                    asegúrate de usar la última versión de tu navegador favorito.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {browsers.map((browser, index) => (
                        <div
                            key={index}
                            className={`p-4 rounded-2xl border-2 transition-all hover:shadow-lg ${browser.recommended
                                ? 'bg-green-50 dark:bg-green-950 border-green-300 dark:border-green-800'
                                : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                                }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <Chrome className={`size-6 ${browser.recommended
                                    ? 'text-green-600 dark:text-green-400'
                                    : 'text-gray-600 dark:text-gray-400'
                                    }`} />
                                {browser.recommended && (
                                    <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">
                                        Recomendado
                                    </span>
                                )}
                            </div>
                            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">{browser.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Versión {browser.version}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* System Requirements */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
                <h2 className="text-3xl text-gray-800 dark:text-gray-200 mb-6">Especificaciones Técnicas</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    {requirements.map((req, index) => {
                        const Icon = req.icon;
                        return (
                            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                                <div className={`bg-linear-to-r ${req.color} p-3 rounded-xl inline-block mb-4`}>
                                    <Icon className="size-6 text-white" />
                                </div>
                                <h3 className="text-xl text-gray-800 dark:text-gray-200 mb-4">{req.title}</h3>

                                <div className="space-y-3">
                                    <div className="flex items-start gap-2">
                                        <AlertCircle className="size-5 text-yellow-600 dark:text-yellow-500 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Mínimo</p>
                                            <p className="text-gray-700 dark:text-gray-300">{req.min}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2">
                                        <CheckCircle className="size-5 text-green-600 dark:text-green-500 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Recomendado</p>
                                            <p className="text-gray-700 dark:text-gray-300">{req.recommended}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Features Required */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
                <h2 className="text-3xl text-gray-800 dark:text-gray-200 mb-6">Funcionalidades del Navegador</h2>

                <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Para que La Rebaja funcione correctamente, necesitas tener habilitadas las siguientes funcionalidades:
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
                        >
                            {feature.required ? (
                                <div className="bg-red-100 dark:bg-red-950 p-2 rounded-lg">
                                    <AlertCircle className="size-5 text-red-600 dark:text-red-400" />
                                </div>
                            ) : (
                                <div className="bg-blue-100 dark:bg-blue-950 p-2 rounded-lg">
                                    <CheckCircle className="size-5 text-blue-600 dark:text-blue-400" />
                                </div>
                            )}
                            <div>
                                <h3 className="text-gray-800 dark:text-gray-200">{feature.name}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {feature.required ? 'Obligatorio' : 'Opcional'}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 bg-blue-50 dark:bg-blue-950 border-l-4 border-blue-600 dark:border-blue-500 rounded-lg p-6">
                    <div className="flex items-start gap-3">
                        <CheckCircle className="size-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="text-gray-800 dark:text-gray-200 mb-2">¿Cómo habilitar estas funciones?</h3>
                            <p className="text-gray-700 dark:text-gray-300 text-sm">
                                En la mayoría de los navegadores modernos, estas funciones están habilitadas por defecto.
                                Si tienes problemas, ve a la configuración de tu navegador y asegúrate de que JavaScript
                                y las cookies estén permitidos para larebaja.com
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Devices */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-200 dark:border-gray-700">
                <h2 className="text-3xl text-gray-800 dark:text-gray-200 mb-6">Dispositivos Compatibles</h2>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                        <Monitor className="size-12 text-[#DE1E2F] dark:text-[#F04555] mx-auto mb-4" />
                        <h3 className="text-gray-800 dark:text-gray-200 mb-2">Computadoras</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Windows 10+, macOS 10.14+, Linux (Ubuntu 18.04+)
                        </p>
                    </div>

                    <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                        <Smartphone className="size-12 text-[#DE1E2F] dark:text-[#F04555] mx-auto mb-4" />
                        <h3 className="text-gray-800 dark:text-gray-200 mb-2">Tablets</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            iPad (iOS 14+), Android tablets (Android 10+)
                        </p>
                    </div>

                    <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                        <Smartphone className="size-12 text-[#DE1E2F] dark:text-[#F04555] mx-auto mb-4" />
                        <h3 className="text-gray-800 dark:text-gray-200 mb-2">Móviles</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            iPhone (iOS 14+), Android (versión 10+)
                        </p>
                    </div>
                </div>

                <div className="mt-6 bg-blue-50 dark:bg-blue-950 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
                    <div className="flex items-start gap-3">
                        <Smartphone className="size-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="text-gray-800 dark:text-gray-200 mb-2">Diseño Responsive</h3>
                            <p className="text-gray-700 dark:text-gray-300 text-sm">
                                La Rebaja se adapta automáticamente a cualquier tamaño de pantalla, brindándote
                                la mejor experiencia ya sea que estés en tu computadora, tablet o móvil.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tips */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-950">
                <h2 className="text-2xl text-gray-800 dark:text-gray-200 mb-6"> Consejos para un mejor rendimiento</h2>

                <div className="space-y-4">
                    {[
                        'Mantén tu navegador actualizado a la última versión',
                        'Limpia el caché regularmente para evitar problemas de carga',
                        'Cierra pestañas innecesarias para liberar memoria',
                        'Usa una conexión Wi-Fi estable cuando sea posible',
                        'Habilita las notificaciones para recibir actualizaciones de tus pedidos'
                    ].map((tip, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="size-5 text-yellow-600 dark:text-yellow-500 mt-0.5 shrink-0" />
                            <p className="text-gray-700 dark:text-gray-300">{tip}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Button */}
            <div className="flex justify-end mt-12">
                <a
                    href="/acceso"
                    className="group bg-[#DE1E2F] dark:bg-[#DE1E2F] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
                >
                    <span>Acceso y Registro</span>
                    <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
        </div>
    );
}