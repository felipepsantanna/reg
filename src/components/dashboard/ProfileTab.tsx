// @/components/dashboard/ProfileTab.tsx
import { UserProfileData } from '@/types/UserProfileData';

function formatDateTime(value?: string | null): string {
    if (!value) return '-';
    const date = new Date(value);
    if (isNaN(date.getTime())) return '-';
    return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

interface ProfileTabProps {
    data: UserProfileData;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onSave: (e: React.FormEvent) => void;
    loading: boolean;
    viewAs?: string | null;
}

export const ProfileTab = ({ data, onChange, onSave, loading, viewAs }: ProfileTabProps) => (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <h2 className="text-2xl font-black mb-6 text-gray-800">Informações Básicas</h2>

        <form onSubmit={onSave} className="space-y-6">
            <div>
                <label className="text-xs font-black uppercase tracking-wider text-gray-400 ml-1">Nome de Anúncio</label>
                <input
                    name="nome"
                    placeholder="Como você quer ser chamada?"
                    value={data.nome || ''}
                    onChange={onChange}
                    required
                    className="w-full p-4 bg-gray-50 rounded-2xl mt-1 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium"
                />
            </div>

            {data.idade ? (
                <input type="hidden" name="idade" value={data.idade} />
            ) : null}

            <div>
                <label className="text-xs font-black uppercase tracking-wider text-gray-400 ml-1">Gênero</label>
                <select
                    name="sexo"
                    value={data.sexo || ''}
                    onChange={onChange}
                    required
                    className="w-full p-4 bg-gray-50 rounded-2xl mt-1 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium appearance-none cursor-pointer"
                >
                    <option value="">Selecione</option>
                    <option value="feminino">Feminino</option>
                    <option value="masculino">Masculino</option>
                    <option value="trans">Trans</option>
                </select>
            </div>

            <div>
                <label className="text-xs font-black uppercase tracking-wider text-gray-400 ml-1 block">ID de Anúncio</label>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500 ml-1 mt-0.5 mb-1">
                    Somente administração do site
                </p>
                <input
                    name="id_anuncio"
                    placeholder={viewAs ? 'Informe o ID de anúncio' : 'Editável somente pela administração'}
                    value={data.id_anuncio || ''}
                    onChange={onChange}
                    disabled={!viewAs}
                    className={`w-full p-4 bg-gray-50 rounded-2xl mt-1 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium ${!viewAs ? 'opacity-70 cursor-not-allowed text-gray-500' : ''}`}
                />
            </div>

            <div>
                <label className="text-xs font-black uppercase tracking-wider text-gray-400 ml-1 block">Classe Especial</label>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500 ml-1 mt-0.5 mb-2">
                    Terapeutas e outras categorias (somente administração do site - não marcar)
                </p>
                <div className={`inline-flex items-center gap-6 px-5 py-4 bg-gray-50 rounded-2xl border border-transparent ${!viewAs ? 'opacity-70 cursor-not-allowed' : ''}`}>
                    <label className={`inline-flex items-center gap-2 ${viewAs ? 'cursor-pointer' : 'cursor-not-allowed'}`}>
                        <input
                            type="radio"
                            name="classe_especial"
                            value="sim"
                            disabled={!viewAs}
                            checked={(data.classe_especial || 'nao') === 'sim'}
                            onChange={onChange}
                            className={`w-4 h-4 accent-gray-700 ${viewAs ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                        />
                        <span className="text-xs font-black uppercase tracking-wider text-gray-700">Sim</span>
                    </label>
                    <label className={`inline-flex items-center gap-2 ${viewAs ? 'cursor-pointer' : 'cursor-not-allowed'}`}>
                        <input
                            type="radio"
                            name="classe_especial"
                            value="nao"
                            disabled={!viewAs}
                            checked={(data.classe_especial || 'nao') === 'nao'}
                            onChange={onChange}
                            className={`w-4 h-4 accent-gray-700 ${viewAs ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                        />
                        <span className="text-xs font-black uppercase tracking-wider text-gray-700">Não</span>
                    </label>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="text-xs font-black uppercase tracking-wider text-gray-400 ml-1">Criado em</label>
                    <input
                        type="text"
                        value={formatDateTime(data.created_at)}
                        readOnly
                        disabled
                        className="w-full p-4 bg-gray-50 rounded-2xl mt-1 border border-transparent outline-none font-medium opacity-70 cursor-not-allowed text-gray-500"
                    />
                </div>
                <div>
                    <label className="text-xs font-black uppercase tracking-wider text-gray-400 ml-1">Atualizado em</label>
                    <input
                        type="text"
                        value={formatDateTime(data.user_updated_at)}
                        readOnly
                        disabled
                        className="w-full p-4 bg-gray-50 rounded-2xl mt-1 border border-transparent outline-none font-medium opacity-70 cursor-not-allowed text-gray-500"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-xl shadow-indigo-100 active:scale-[0.98]"
            >
                {loading ? 'SALVANDO...' : 'SALVAR ALTERAÇÕES'}
            </button>
        </form>
    </div>
);