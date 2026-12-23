import { NextRequest, NextResponse } from 'next/server';
import { saveUserProfile, getUserProfile, updateUserProfile, saveAuditLogs, getUserById, touchUserUpdatedAt } from '@/lib/db-operations';
import { getUpdatedFields } from '@/lib/getUpdatedFields';
import { getAuthenticatedUser } from '@/lib/auth-user';

export async function POST(request: NextRequest) {
    try {
        const profileData = await request.json();
        const session = await getAuthenticatedUser(request, profileData.viewAs);

        if (!session) {
            return NextResponse.json({ message: 'Não autorizado' }, { status: 401 });
        }

        const userId = session.userId;
        // 1. Validar novos campos obrigatórios simplificados (idade não é mais obrigatório)
        const requiredFields = ['nome', 'sexo'];
        for (const field of requiredFields) {
            if (!profileData[field]) {
                return NextResponse.json(
                    { message: `Campo ${field} é obrigatório` },
                    { status: 400 }
                );
            }
        }

        // 2. Verificar se o perfil já existe
        const existingProfile = await getUserProfile(userId);

        // Se idade não foi fornecida, preserva a idade existente ou usa vazio
        const idadeToSave = (profileData.idade !== undefined && profileData.idade !== null && profileData.idade !== '')
            ? String(profileData.idade)
            : (existingProfile?.idade ? String(existingProfile.idade) : '');

        // Somente administradores (via viewAs / sessão admin) podem atualizar classe_especial e id_anuncio.
        // Anunciantes comuns mantêm o valor já existente no banco (ou o padrão no primeiro cadastro).
        const classeEspecialToSave: 'sim' | 'nao' = session.isAdmin
            ? (profileData.classe_especial === 'sim' ? 'sim' : 'nao')
            : (existingProfile?.classe_especial === 'sim' ? 'sim' : 'nao');

        const idAnuncioToSave: string | null = session.isAdmin
            ? (profileData.id_anuncio !== undefined && profileData.id_anuncio !== null && String(profileData.id_anuncio).trim() !== ''
                ? String(profileData.id_anuncio).trim()
                : null)
            : (existingProfile?.id_anuncio ?? null);

        let result;
        if (existingProfile) {
            // Log de auditoria (opcional, mas recomendado manter)
            const changes = await getUpdatedFields(existingProfile, {
                ...profileData,
                idade: idadeToSave,
                id_anuncio: idAnuncioToSave,
                classe_especial: classeEspecialToSave
            });
            if (changes && changes.length > 0) {
                await saveAuditLogs(userId, changes);
            }

            // Atualizar perfil existente
            result = await updateUserProfile(userId, {
                nome: profileData.nome,
                sexo: profileData.sexo,
                id_anuncio: idAnuncioToSave,
                classe_especial: classeEspecialToSave,
                idade: idadeToSave
            });

            // Se o perfil já estiver aprovado, avisamos o sistema de exportação (opcional)
            if (existingProfile.status === 'approved') {
                try {
                    await fetch(`${process.env.URL_BASE}/api/admin/exportiframe`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ userId: userId })
                    });
                } catch (e) {
                    console.error("Erro ao exportar iframe pós-update:", e);
                }
            }
        } else {
            // Criar novo perfil
            result = await saveUserProfile(userId, {
                nome: profileData.nome,
                sexo: profileData.sexo,
                id_anuncio: idAnuncioToSave,
                classe_especial: classeEspecialToSave,
                idade: idadeToSave,
                status: 'pending' // Novo perfil nasce pendente
            });
        }

        // Atualiza user_updated_at somente quando o próprio usuário altera seu cadastro (não altera quando admin edita)
        if (!session.isAdmin) {
            await touchUserUpdatedAt(userId);
        }

        const updatedUser = await getUserById(userId);

        return NextResponse.json({
            success: true,
            data: result,
            created_at: updatedUser?.created_at ?? null,
            user_updated_at: updatedUser?.user_updated_at ?? null
        });
    } catch (error) {
        console.error('Erro ao salvar perfil:', error);
        return NextResponse.json(
            { message: 'Erro interno do servidor' },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    try {
        const session = await getAuthenticatedUser(request);
        console.log('[DEBUG GET /api/user/profile] Session:', session);

        if (!session) {
            console.log('[DEBUG GET /api/user/profile] Sem sessão - 401');
            return NextResponse.json({ message: 'Não autorizado' }, { status: 401 });
        }

        const userId = session.userId;
        const [profile, user] = await Promise.all([
            getUserProfile(userId),
            getUserById(userId)
        ]);
        console.log(`[DEBUG GET /api/user/profile] userId: ${userId}, profile:`, profile ? profile.nome : 'null');

        const profileData = profile
            ? {
                ...profile,
                email: user?.email,
                created_at: user?.created_at ?? profile.created_at ?? null,
                user_updated_at: user?.user_updated_at ?? null
            }
            : (user ? {
                email: user.email,
                created_at: user.created_at ?? null,
                user_updated_at: user.user_updated_at ?? null
            } : null);

        // Retorna o perfil com email de cadastro
        return NextResponse.json({ data: profileData });
    } catch (error) {
        console.error('[DEBUG GET /api/user/profile] Erro ao buscar perfil:', error);
        return NextResponse.json(
            { message: 'Erro interno do servidor' },
            { status: 500 }
        );
    }
}