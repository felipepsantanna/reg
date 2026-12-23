import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Política de Anúncios | Capital Sexy',
    description: 'Diretrizes e Política de Anúncios do Capital Sexy.',
};

export default function PoliticaDeAnunciosPage() {
    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6 sm:p-10 space-y-6">
                <div className="border-b border-gray-200 pb-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                        Capital Sexy
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                        POLÍTICA DE ANÚNCIOS
                    </h1>
                </div>

                <div className="space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
                    <p>
                        Visando preservar a qualidade do conteúdo oferecido aos visitantes do site, adotamos algumas diretrizes em relação aos anúncios fornecido pelas anunciantes, a saber:
                    </p>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">A) DO VETO</h2>
                        <p>Não será publicado anúncios que contenham:</p>
                        <ul className="list-disc pl-5 space-y-1.5">
                            <li>Fotos essencialmente geradas / manipuladas por Inteligência Artificial;</li>
                            <li>Fotos com roupas e/ou acessórios com cores que explicitem a bandeira pátria;</li>
                            <li>Fotos com roupas e/ou acessórios com cores que explicitem culturas nacionais, indígenas ou Forças Armadas;</li>
                            <li>Fotos com roupas e/ou acessórios religiosos;</li>
                            <li>Fotos ambientadas em locais postais, militares, políticos e sagrados (incluindo templos religiosos e cemitérios);</li>
                            <li>Fotos com a presença de animais serão previamente analisadas. Favor evitar;</li>
                            <li>Fotos com temas infantis bem como presença de brinquedos e bonecos de pelúcia. Neste caso, sugerimos inserir um link para o blog pessoal do anunciante, neste caso sendo o mesmo o único responsável pelas fotos divulgadas em seu blog.</li>
                            <li>Fotos com clientes mostrando rosto ou características que o possam identificar não serão publicadas;</li>
                            <li>Ensaio com mais de 50% das fotos caseiras ou sem resolução adequada.</li>
                            <li>Ensaios que estejam publicados em sites de perfis extremamente populares.</li>
                        </ul>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">B) DA QUANTIDADE DE FOTOS</h2>
                        <p>O máximo de fotos permitidas no site são de 20 fotos.</p>
                        <p>Acima de 20 fotos o valor do anúncio será diferenciado.</p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">C) DA PERIODICIDADE</h2>
                        <p>Anúncios femininos - planos semanal, mensal ou quinzenal.</p>
                        <p>Anúncio travestis - preço diferenciado, planos quinzenais ou semanais somente após os 30 primeiros dias anunciado.</p>
                        <p>Anúncio masculino - preço diferenciado, apenas plano mensal.</p>
                        <p>- Consulte os valores e periodicidades diretamente por email ou por telefone.</p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">D) DA ARBITRARIEDADE</h2>
                        <p>
                            Nos limitamos a NÃO PUBLICAR ou NÃO RENOVAR anúncios que ao nosso entendimento não represente interesse comercial ou prejudique a integridade do site.
                        </p>
                        <p>
                            Anúncios que contenham fotos sem autorização ou manipuladas serão desativados sem prévia comunicação.
                        </p>
                        <p>
                            Anúncios de CD (Crossdresser) são publicados EXCLUSIVAMENTE na Sessão Masculina com ensaio sujeito a avaliação.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">E) DO PAGAMENTO</h2>
                        <p>
                            O pagamento do anúncio é feito por PIX, depósito bancário ou transferência. Após publicado o anúncio, os valores não são reembolsáveis.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">
                            ATENÇÃO: NOSSA POLÍTICA DE IMAGENS ESTÁ EM EVOLUÇÃO
                        </h2>
                        <p>
                            Estamos aprimorando continuamente nossos critérios de análise e autenticidade das fotografias.
                        </p>
                        <p>
                            A tendência é tornar nossas regras cada vez mais rigorosas em relação às imagens produzidas ou modificadas por Inteligência Artificial.
                        </p>
                        <p>
                            Nosso objetivo é valorizar fotografias reais, preservar a identidade das anunciantes e garantir que as imagens dos anúncios representem, com fidelidade, a pessoa que o cliente encontrará ao contratar o serviço.
                        </p>
                        <p>
                            Por isso, recomendamos que todas priorizem fotografias originais e evitem depender de edições ou recursos de IA na produção de suas imagens.
                        </p>
                        <p>
                            <strong className="text-gray-900">
                                Prepare-se para as futuras atualizações de nossa política de publicação de fotos.
                            </strong>
                        </p>
                    </section>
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
