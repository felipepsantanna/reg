import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Mídias Geradas por IA | Capital Sexy',
    description: 'Informações sobre mídias geradas por IA no Capital Sexy.',
};

export default function MidiasGeradasPorIaPage() {
    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6 sm:p-10 space-y-6">
                <div className="border-b border-gray-200 pb-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                        Capital Sexy
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                        MÍDIAS GERADAS POR IA
                    </h1>
                </div>

                <div className="min-h-[200px] text-sm sm:text-base text-gray-700 leading-relaxed" />

                <div className="border-t border-gray-200 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-sm font-extrabold text-gray-900 tracking-wide">CAPITALSEXY</p>
                    <Link
                        href="/dashboard"
                        className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                    >
                        Voltar para o Painel
                    </Link>
                </div>
            </div>
        </div>
    );
}
