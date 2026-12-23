import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Termo de Aceitação e Responsabilidade da Anunciante | Capital Sexy',
    description: 'Termo de Aceitação, Autorização de Uso de Mídia e Responsabilidade da Anunciante do CapitalSexy.',
};

export default function TermosDeAceitePage() {
    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6 sm:p-10 space-y-6">
                <div className="border-b border-gray-200 pb-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                        Capital Sexy — Termos de Aceite
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                        TERMO DE ACEITAÇÃO E RESPONSABILIDADE DA ANUNCIANTE
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Termo de Aceitação, Autorização de Uso de Mídia e Responsabilidade da Anunciante
                    </p>
                </div>

                <div className="space-y-5 text-sm sm:text-base text-gray-700 leading-relaxed">
                    <p>
                        Ao realizar seu cadastro no CapitalSexy, a anunciante declara estar ciente e concordar com as seguintes condições:
                    </p>

                    <section className="space-y-1.5">
                        <h2 className="font-bold text-gray-900">1. Responsabilidade pelo conteúdo</h2>
                        <p>
                            A anunciante é integralmente responsável pelas fotografias, vídeos e demais arquivos enviados à plataforma, declarando que possui os direitos e as autorizações necessárias para sua utilização e publicação.
                        </p>
                    </section>

                    <section className="space-y-1.5">
                        <h2 className="font-bold text-gray-900">2. Direito de imagem</h2>
                        <p>
                            A anunciante garante que todas as pessoas eventualmente retratadas nas mídias autorizaram expressamente o uso de sua imagem e voz, responsabilizando-se por eventuais reclamações ou violações de direitos de terceiros.
                        </p>
                    </section>

                    <section className="space-y-1.5">
                        <h2 className="font-bold text-gray-900">3. Maioridade e conteúdo permitido</h2>
                        <p>
                            A anunciante declara ser maior de 18 anos e garante que todas as pessoas retratadas nas mídias também são maiores de idade. É expressamente proibido o envio de conteúdo envolvendo menores de 18 anos, imagens íntimas de terceiros sem autorização ou qualquer material ilícito.
                        </p>
                    </section>

                    <section className="space-y-1.5">
                        <h2 className="font-bold text-gray-900">4. Autorização de publicação</h2>
                        <p>
                            A anunciante autoriza o CapitalSexy a receber, armazenar, processar e exibir as fotografias e vídeos enviados, exclusivamente para fins de publicação e divulgação de seu anúncio nos ambientes digitais da plataforma.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="font-bold text-gray-900">5. Responsabilidade e limites de atuação do CapitalSexy</h2>
                        <p>
                            A anunciante assume responsabilidade pela origem, autenticidade, legalidade e autorização de uso de todo material enviado, comprometendo-se a responder por eventuais danos ou reclamações decorrentes de conteúdos de sua responsabilidade.
                        </p>
                        <p>
                            O CapitalSexy não é autor nem titular dos materiais enviados pelas anunciantes e não assume responsabilidade originária por sua produção ou disponibilização, ressalvadas as obrigações e responsabilidades previstas na legislação vigente.
                        </p>
                    </section>

                    <section className="space-y-1.5">
                        <h2 className="font-bold text-gray-900">6. Remoção de conteúdo</h2>
                        <p>
                            O CapitalSexy poderá recusar, suspender ou remover qualquer conteúdo que apresente indícios de irregularidade, ilegalidade ou violação das regras da plataforma, bem como atender às solicitações legalmente cabíveis.
                        </p>
                    </section>

                    <section className="space-y-1.5">
                        <h2 className="font-bold text-gray-900">7. Aceitação</h2>
                        <p>
                            Ao marcar a opção de concordância e clicar em <strong className="text-gray-900">CADASTRAR</strong>, a anunciante confirma que leu, compreendeu e aceita integralmente este Termo, assumindo as responsabilidades nele estabelecidas.
                        </p>
                    </section>
                </div>

                <div className="border-t border-gray-200 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <p className="text-sm font-extrabold text-gray-900 tracking-wide">CAPITALSEXY</p>
                        <p className="text-xs text-gray-500">Última atualização: dezembro de 2026.</p>
                    </div>
                    <Link
                        href="/cadastrar"
                        className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                    >
                        Voltar para o Cadastro
                    </Link>
                </div>
            </div>
        </div>
    );
}
