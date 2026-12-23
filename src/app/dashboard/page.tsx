'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProfileTab } from '@/components/dashboard/ProfileTab';
import { PhotosTab } from '@/components/dashboard/PhotosTab';
import { VideosTab } from '@/components/dashboard/VideosTab';
import { SecurityTab } from '@/components/dashboard/SecurityTab';
import { MobileActionBar } from '@/components/dashboard/MobileActionBar';
import { RegistrationSuccess } from '@/components/RegistrationSuccess';
import { UserProfileData } from '@/types/UserProfileData';
import { MediaItem } from '@/types/MediaItem';
import { FaSignOutAlt, FaGem, FaArrowLeft, FaExclamationTriangle } from 'react-icons/fa';
import { toast, Toaster } from 'sonner';

function DashboardContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const viewAs = searchParams.get('viewAs');
    const query = viewAs ? `?viewAs=${encodeURIComponent(viewAs)}` : '';

    const [activeTab, setActiveTab] = useState<'profile' | 'photos' | 'videos' | 'security'>('profile');
    const [userData, setUserData] = useState<UserProfileData>({
        nome: '', sexo: '', id_anuncio: '', classe_especial: 'nao', idade: '', telefone: '', descricao: '', email: '',
        photos: [], videos: []
    });
    const [loading, setLoading] = useState(true);
    const [saveLoading, setSaveLoading] = useState(false);
    const [logoutLoading, setLogoutLoading] = useState(false);
    const [photosSelectionMode, setPhotosSelectionMode] = useState(false);
    const [videosSelectionMode, setVideosSelectionMode] = useState(false);

    useEffect(() => {
        async function fetchDashboardData() {
            try {
                const [profileRes, mediaRes] = await Promise.all([
                    fetch(`/api/user/profile${query}`),
                    fetch(`/api/user/media${query}`)
                ]);
                const profileJson = await profileRes.json();
                const mediaJson = await mediaRes.json();
                const allMedia: MediaItem[] = mediaJson.media || [];

                setUserData({
                    ...(profileJson.data || { nome: '', sexo: '', id_anuncio: '', classe_especial: 'nao', idade: '' }),
                    id_anuncio: profileJson.data?.id_anuncio || '',
                    classe_especial: profileJson.data?.classe_especial || 'nao',
                    photos: allMedia.filter(m => m.type === 'image').sort((a, b) => (Number(a.position) || 0) - (Number(b.position) || 0)),
                    videos: allMedia.filter(m => m.type === 'video').sort((a, b) => (Number(a.position) || 0) - (Number(b.position) || 0))
                });
            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchDashboardData();
    }, [query]);

    const handleLogout = async () => {
        if (viewAs) {
            router.push('/admin');
            return;
        }
        const toastId = toast.loading('Saindo do painel...');
        setLogoutLoading(true);
        try {
            const res = await fetch('/api/auth/logout', { method: 'POST' });
            if (res.ok) {
                toast.success('Desconectado com sucesso', { id: toastId });
                router.push('/login');
                router.refresh();
            } else {
                toast.error('Erro ao encerrar sessão', { id: toastId });
            }
        } catch (error) {
            console.error('Falha ao deslogar:', error);
            toast.error('Erro ao encerrar sessão', { id: toastId });
        } finally {
            setLogoutLoading(false);
        }
    };

    const handleSaveProfile = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!userData.nome?.trim() || !userData.sexo) {
            setActiveTab('profile');
            toast.error('Preencha Nome de Anúncio e Gênero na aba Perfil antes de salvar.');
            return;
        }
        setSaveLoading(true);
        const toastId = toast.loading('Salvando alterações...');
        try {
            const res = await fetch(`/api/user/profile${query}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: userData.nome,
                    idade: userData.idade || '',
                    sexo: userData.sexo,
                    id_anuncio: userData.id_anuncio || '',
                    classe_especial: userData.classe_especial || 'nao',
                    telefone: userData.telefone,
                    descricao: userData.descricao,
                    viewAs: viewAs || undefined
                }),
            });
            const data = await res.json();
            if (res.ok) {
                setUserData(prev => ({
                    ...prev,
                    created_at: data.created_at ?? prev.created_at,
                    user_updated_at: data.user_updated_at !== undefined ? data.user_updated_at : prev.user_updated_at,
                }));
                toast.success('Perfil atualizado com sucesso!', { id: toastId });
            } else {
                toast.error(data.message || 'Erro ao atualizar perfil', { id: toastId });
            }
        } catch (error) {
            console.error('Erro ao salvar perfil:', error);
            toast.error('Erro ao atualizar perfil', { id: toastId });
        } finally {
            setSaveLoading(false);
        }
    };

    if (loading) return (
        <div className="flex h-screen items-center justify-center bg-[#F8FAFC]">
            <div className="text-indigo-600 font-bold animate-pulse text-xl">Carregando painel...</div>
        </div>
    );

    const isMediaSelectionActive =
        (activeTab === 'photos' && photosSelectionMode) ||
        (activeTab === 'videos' && videosSelectionMode);
    const showMobileActionBar = activeTab !== 'security' && !isMediaSelectionActive;

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
            <Toaster position="bottom-center" richColors mobileOffset={{ bottom: showMobileActionBar ? 84 : 16 }} />
            {viewAs && (
                <div className="bg-indigo-900 text-white text-xs py-2 px-4 fixed top-0 left-0 right-0 z-[60] shadow-sm">
                    <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 font-medium">
                            <span className="bg-indigo-600 text-white font-black px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">
                                Modo Admin
                            </span>
                            <span>
                                Visualizando dashboard do usuário <strong>#{viewAs}</strong>
                            </span>
                        </div>
                        <button
                            onClick={() => router.push('/admin')}
                            className="bg-white/10 hover:bg-white/20 text-white font-bold px-3 py-1 rounded-lg transition-all text-xs flex items-center gap-1.5"
                        >
                            <FaArrowLeft size={10} />
                            Voltar ao Painel Admin
                        </button>
                    </div>
                </div>
            )}

            <header className={`fixed ${viewAs ? 'top-8' : 'top-0'} left-0 right-0 h-20 bg-white border-b border-gray-100 z-50 px-2.5 sm:px-4 md:px-8 shadow-sm transition-all`}>
                <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-1.5 sm:gap-4">
                    <div className="flex items-center gap-2 shrink-0">
                        <div className="bg-indigo-600 p-1.5 sm:p-2 rounded-lg text-white">
                            <FaGem size={18} />
                        </div>
                        <h1 className="text-lg font-black text-gray-800 tracking-tighter uppercase hidden sm:block">
                            Capital <span className="text-indigo-600">Sexy</span>
                        </h1>
                    </div>

                    <nav className="flex items-center gap-0.5 sm:gap-1 bg-gray-100/80 p-0.5 sm:p-1 rounded-xl sm:rounded-2xl min-w-0 overflow-x-auto">
                        <TabButton label="Perfil" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
                        <TabButton label="Fotos" active={activeTab === 'photos'} onClick={() => setActiveTab('photos')} />
                        <TabButton label="Vídeos" active={activeTab === 'videos'} onClick={() => setActiveTab('videos')} />
                        <TabButton label="Segurança" active={activeTab === 'security'} onClick={() => setActiveTab('security')} />
                    </nav>

                    <button
                        onClick={handleLogout}
                        disabled={logoutLoading}
                        className="flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-xl text-gray-500 hover:text-red-600 bg-gray-100 hover:bg-red-50 border border-transparent hover:border-red-100 font-bold text-sm transition-all shrink-0 disabled:opacity-50"
                        title={viewAs ? 'Voltar ao painel administrativo' : 'Sair da conta'}
                    >
                        {viewAs ? <FaArrowLeft size={14} /> : <FaSignOutAlt size={14} />}
                        <span className="hidden sm:inline">{viewAs ? 'Voltar' : 'Sair'}</span>
                    </button>
                </div>
            </header>

            <main className={`flex-1 ${viewAs ? 'pt-[120px]' : 'pt-[88px]'} ${showMobileActionBar ? 'pb-28 lg:pb-12' : 'pb-12'} px-4 md:px-8`}>
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className={activeTab === 'profile' ? 'block space-y-3' : 'hidden'}>
                            <div className="bg-red-50/90 px-3 py-2.5 rounded-xl shadow-sm border border-red-200 text-sm text-red-900 leading-snug">
                                <h3 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-red-700 mb-0.5">
                                    <FaExclamationTriangle className="text-red-600 shrink-0" size={13} />
                                    ALERTA DE GOLPE
                                </h3>
                                <p>
                                    <strong className="text-red-800">Não caiam no GOLPE DA DENÚNCIA DE PERFIL!!!</strong>{' '}
                                    <strong>NÃO SOLICITAMOS</strong> vídeo ou prints de mensagens de clientes. Não envie a ninguém. Trata-se de golpe - bloqueiem imediatamente.
                                </p>
                            </div>

                            <ProfileTab
                                data={userData}
                                onChange={(e) => setUserData({ ...userData, [e.target.name]: e.target.value })}
                                onSave={handleSaveProfile}
                                loading={saveLoading}
                                viewAs={viewAs}
                            />
                        </div>
                        <div className={activeTab === 'photos' ? 'block space-y-3' : 'hidden'}>
                            <div className="bg-amber-50/80 px-3 py-2.5 rounded-xl shadow-sm border border-amber-200/80 text-sm text-gray-700 leading-snug">
                                <p className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-700 mb-1">
                                    <FaExclamationTriangle className="text-amber-500 shrink-0" size={13} />
                                    Mensagem da Administração
                                </p>
                                <p>
                                    <strong className="text-gray-800">Importante:</strong> ao fazer qualquer modificação (adicionar, excluir, alterar a posição da foto/vídeo), clique em{' '}
                                    <strong className="text-gray-800">SALVAR ALTERAÇÕES</strong> e em seguida clique no{' '}
                                    <strong className="text-gray-800">BOTÃO DO WHATSAPP</strong> para avisar ao Suporte.
                                </p>
                                <p className="mt-1">
                                    <strong className="text-gray-800">Atenção:</strong> É facultado a administração do site excluir sem prévio aviso fotos / vídeos que estejam em desacordo com a{' '}
                                    <Link
                                        href="/politica-de-anuncios"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-indigo-600 hover:text-indigo-700 underline"
                                    >
                                        Política de Anúncios
                                    </Link>.
                                </p>
                                <p className="mt-1">
                                    <strong className="text-gray-800">Fotos e Vídeos gerados por IA:</strong> em fase de tolerância.{' '}
                                    <Link
                                        href="/midias-geradas-por-ia"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-indigo-600 hover:text-indigo-700 underline"
                                    >
                                        CLIQUE AQUI
                                    </Link>{' '}
                                    e saiba o que ainda é permitido.
                                </p>
                            </div>

                            <PhotosTab
                                initialPhotos={userData.photos}
                                viewAs={viewAs}
                                onSelectionModeChange={setPhotosSelectionMode}
                            />
                        </div>
                        <div className={activeTab === 'videos' ? 'block' : 'hidden'}>
                            <VideosTab
                                initialVideos={userData.videos}
                                viewAs={viewAs}
                                onSelectionModeChange={setVideosSelectionMode}
                            />
                        </div>
                        <div className={activeTab === 'security' ? 'block' : 'hidden'}>
                            <SecurityTab viewAs={viewAs} />
                        </div>
                    </div>

                    <aside className="hidden lg:block lg:col-span-1">
                        <div className="sticky top-24">
                            <RegistrationSuccess
                                userName={userData.nome || 'Anunciante'}
                                userEmail={userData.email}
                            />
                        </div>
                    </aside>
                </div>
            </main>

            {showMobileActionBar && (
                <MobileActionBar
                    onSave={() => handleSaveProfile()}
                    saveLoading={saveLoading}
                    userName={userData.nome || 'Anunciante'}
                    userEmail={userData.email}
                />
            )}
        </div>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={
            <div className="flex h-screen items-center justify-center bg-[#F8FAFC]">
                <div className="text-indigo-600 font-bold animate-pulse text-xl">Carregando painel...</div>
            </div>
        }>
            <DashboardContent />
        </Suspense>
    );
}

function TabButton({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`px-2.5 py-2 sm:px-5 sm:py-2.5 rounded-lg sm:rounded-xl font-bold transition-all text-xs sm:text-sm whitespace-nowrap shrink-0 ${active ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
        >
            {label}
        </button>
    );
}