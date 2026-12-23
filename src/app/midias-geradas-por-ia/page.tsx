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
                        Capital Sexy — Mídias Geradas por IA
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                        AVISO IMPORTANTE – USO DE INTELIGÊNCIA ARTIFICIAL (IA) NAS FOTOS DOS ANÚNCIOS
                    </h1>
                </div>

                <div className="space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
                    <div className="space-y-3">
                        <p>
                            Estamos identificando um aumento no envio de fotografias editadas ou modificadas por ferramentas de Inteligência Artificial (IA).
                        </p>
                        <p>
                            É importante esclarecer que diversos editores de imagens já possuem recursos de IA integrados, e algumas alterações aparentemente simples podem modificar características da fotografia e comprometer sua aprovação ou publicação em nosso site.
                        </p>
                        <p>
                            Utilizamos o{' '}
                            <a
                                href="https://sightengine.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-indigo-600 hover:text-indigo-700 underline"
                            >
                                Sightengine
                            </a>
                            , uma tecnologia de análise e detecção de imagens geradas ou modificadas por inteligência artificial. Por isso, recomendamos atenção ao editar e enviar suas fotografias.
                        </p>
                    </div>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">O que AINDA é permitido e tolerado?</h2>
                        <ul className="list-disc pl-5 space-y-1.5">
                            <li>Alterações de fundos, cenários e ambientes.</li>
                            <li>Melhorias de iluminação, cores, nitidez e qualidade da imagem.</li>
                            <li>Retoques discretos que não modifiquem significativamente as características físicas da anunciante.</li>
                            <li>Imagens com IA preferencialmente de rosto, busto para cima ou com a anunciante vestida.</li>
                        </ul>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">E quanto às imagens de corpo inteiro geradas por IA?</h2>
                        <p>
                            Poderão ser analisadas excepcionalmente, desde que a anunciante encaminhe previamente um vídeo mostrando seu rosto e corpo, para que nossa equipe possa verificar se a imagem apresentada no anúncio corresponde, de maneira razoável, à sua aparência real.
                        </p>
                        <p>
                            Nosso objetivo é garantir uma boa experiência ao usuário, evitando que o cliente encontre, no momento da contratação, uma pessoa com características físicas muito diferentes daquelas apresentadas nas fotografias.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">O que NÃO será permitido?</h2>
                        <ul className="list-disc pl-5 space-y-1.5">
                            <li>Corpos inteiramente criados ou reconstruídos por IA sem possibilidade de verificação da aparência real da anunciante.</li>
                            <li>Imagens de nudez, seminudez ou conteúdo sexual explícito geradas artificialmente.</li>
                            <li>Modificações que alterem significativamente o rosto, o corpo ou as características físicas da anunciante, criando uma aparência incompatível com a realidade.</li>
                        </ul>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">NOSSA RECOMENDAÇÃO</h2>
                        <p>
                            Dê preferência a fotografias reais, especialmente imagens vestidas, sem exposição excessiva do corpo. Fotos naturais, que representem sua aparência verdadeira, transmitem mais credibilidade e proporcionam maior confiança aos clientes.
                        </p>
                    </section>

                    <div className="space-y-3">
                        <p>
                            <strong className="text-gray-900">Atenção:</strong> fotografias identificadas como geradas ou excessivamente modificadas por IA poderão ser recusadas, encaminhadas para análise ou ter sua publicação suspensa até a devida verificação.
                        </p>
                        <p>
                            Contamos com a colaboração de todas para manter a qualidade, a credibilidade e a confiança dos anúncios.
                        </p>
                    </div>
                </div>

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
