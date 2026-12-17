'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { getWhatsAppNotificationUrl } from '@/components/RegistrationSuccess';

interface MobileActionBarProps {
    onSave: () => void;
    saveLoading: boolean;
    userName: string;
    userEmail?: string;
}

export const MobileActionBar = ({
    onSave,
    saveLoading,
    userName,
    userEmail,
}: MobileActionBarProps) => {
    const whatsappUrl = getWhatsAppNotificationUrl(userName, userEmail);

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
                <button
                    type="button"
                    onClick={onSave}
                    disabled={saveLoading}
                    className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black text-xs uppercase tracking-tight py-3.5 px-3 rounded-xl shadow-sm active:scale-[0.98] transition-all text-center leading-tight"
                >
                    {saveLoading ? 'SALVANDO...' : 'SALVAR ALTERAÇÕES'}
                </button>

                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-black text-xs uppercase tracking-tight py-3.5 px-3 rounded-xl shadow-sm active:scale-[0.98] transition-all text-center leading-tight"
                >
                    <FaWhatsapp size={18} className="shrink-0" />
                    <span>AVISAR NO WHATSAPP</span>
                </a>
            </div>
        </div>
    );
};
