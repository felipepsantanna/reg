'use client';
import { FaWhatsapp, FaRocket } from 'react-icons/fa';

interface RegistrationSuccessProps {
    userName: string;
    userEmail?: string;
}

//const WHATSAPP_PHONE = "556183049971"; // Recomendo usar env: process.env.NEXT_PUBLIC_WHATSAPP
const WHATSAPP_PHONE = "5561983180029"; // Recomendo usar env: process.env.NEXT_PUBLIC_WHATSAPP

export function getWhatsAppNotificationUrl(userName: string, userEmail?: string): string {
    const emailInfo = userEmail ? ` | Email: ${userEmail}` : '';
    const message = `Olá! Estou finalizando meu cadastro agora e gostaria de agilizar minha aprovação. User: ${userName}${emailInfo}`;
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const RegistrationSuccess = ({ userName, userEmail }: RegistrationSuccessProps) => {
    const whatsappUrl = getWhatsAppNotificationUrl(userName, userEmail);

    return (
        <div className="w-full max-w-sm p-6 bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 text-amber-500 mb-3">
                <FaRocket size={18} />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Dica de Agilidade
                </span>
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-2">
                ACELERE SUA ATUALIZAÇÃO ⚡
            </h3>

            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                Após enviar / excluir / reorganizar suas fotos e vídeos - clique em{' '}
                <span className="font-semibold text-gray-800">SALVAR ALTERAÇÕES</span> e em seguida clique no Botão{' '}
                <span className="font-semibold text-gray-800">AVISAR NO WHATSAPP</span>.
            </p>

            <div className="space-y-4">
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 px-4 rounded-xl transition-all hover:scale-[1.02] shadow-md group"
                >
                    <FaWhatsapp size={22} className="group-hover:rotate-12 transition-transform" />
                    AVISAR NO WHATSAPP
                </a>

            </div>

        </div>
    );
};
