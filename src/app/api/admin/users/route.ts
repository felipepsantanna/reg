import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import pool from '@/lib/db';
import { UserRow } from '@/types/db';
import { cookies } from 'next/headers';
import { createUser } from '@/lib/db-operations';
const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-key';

export async function GET(request: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('admin_token');

        if (!token) {
            return NextResponse.json({ error: 'Token não fornecido' }, { status: 401 });
        }

        const { payload } = await jwtVerify(token.value, new TextEncoder().encode(JWT_SECRET));

        if (payload.role !== 'admin') {
            return NextResponse.json({ error: 'Acesso não autorizado' }, { status: 403 });
        }

        const { searchParams } = new URL(request.url);
        const role = searchParams.get('role');

        if (role === 'admin') {
            const [admins] = await pool.execute(`
                SELECT 
                    id,
                    email,
                    role,
                    status as user_status,
                    created_at,
                    updated_at
                FROM users
                WHERE role = 'admin'
                ORDER BY created_at DESC;
            `);
            return NextResponse.json(admins);
        }

        let users: UserRow[];
        try {
            const [rows] = await pool.execute<UserRow[]>(`
                SELECT 
                    u.id,
                    u.email,
                    u.role,
                    u.status as user_status,
                    u.created_at,
                    u.updated_at,
                    u.user_updated_at,
                    COALESCE(u.user_updated_at, u.updated_at, u.created_at) as last_updated_at,
                    p.nome,
                    p.id_anuncio,
                    p.telefone,
                    p.local_atendimento,
                    p.sexo,
                    p.descricao,
                    p.status,
                    COUNT(DISTINCT CASE WHEN m.deleted_at IS NULL THEN m.id ELSE NULL END) as media_count,
                    SUM(CASE WHEN m.type = 'image' AND m.deleted_at IS NULL THEN 1 ELSE 0 END) as photo_count,
                    SUM(CASE WHEN m.type = 'video' AND m.deleted_at IS NULL THEN 1 ELSE 0 END) as video_count,
                    a.updates
                FROM users u
                LEFT JOIN user_profiles p ON u.id = p.user_id
                LEFT JOIN media m ON u.id = m.user_id
                LEFT JOIN (SELECT COUNT(*) updates, userid from audit_logs group by userid) a on a.userid = u.id
                where u.role = 'anunciante'
                GROUP BY u.id, p.id
                ORDER BY COALESCE(u.user_updated_at, u.updated_at, u.created_at) DESC;
            `);
            users = rows;
        } catch (err: any) {
            const errMsg = String(err?.message || '');
            if ((err?.code === 'ER_BAD_FIELD_ERROR' || err?.errno === 1054) && (errMsg.includes('user_updated_at') || errMsg.includes('id_anuncio'))) {
                const [rows] = await pool.execute<UserRow[]>(`
                    SELECT 
                        u.id,
                        u.email,
                        u.role,
                        u.status as user_status,
                        u.created_at,
                        u.updated_at,
                        u.updated_at as user_updated_at,
                        COALESCE(u.updated_at, u.created_at) as last_updated_at,
                        p.nome,
                        NULL as id_anuncio,
                        p.telefone,
                        p.local_atendimento,
                        p.sexo,
                        p.descricao,
                        p.status,
                        COUNT(DISTINCT CASE WHEN m.deleted_at IS NULL THEN m.id ELSE NULL END) as media_count,
                        SUM(CASE WHEN m.type = 'image' AND m.deleted_at IS NULL THEN 1 ELSE 0 END) as photo_count,
                        SUM(CASE WHEN m.type = 'video' AND m.deleted_at IS NULL THEN 1 ELSE 0 END) as video_count,
                        a.updates
                    FROM users u
                    LEFT JOIN user_profiles p ON u.id = p.user_id
                    LEFT JOIN media m ON u.id = m.user_id
                    LEFT JOIN (SELECT COUNT(*) updates, userid from audit_logs group by userid) a on a.userid = u.id
                    where u.role = 'anunciante'
                    GROUP BY u.id, p.id
                    ORDER BY COALESCE(u.updated_at, u.created_at) DESC;
                `);
                users = rows;
            } else {
                throw err;
            }
        }

        return NextResponse.json(users);
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        return NextResponse.json(
            { error: 'Erro ao buscar usuários' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('admin_token');

        if (!token) {
            return NextResponse.json({ error: 'Token não fornecido' }, { status: 401 });
        }

        const { payload } = await jwtVerify(token.value, new TextEncoder().encode(JWT_SECRET));

        if (payload.role !== 'admin') {
            return NextResponse.json({ error: 'Acesso não autorizado' }, { status: 403 });
        }

        const { email, password, role } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: 'E-mail e senha são obrigatórios' },
                { status: 400 }
            );
        }

        const validRole: 'admin' | 'anunciante' = role === 'admin' ? 'admin' : 'anunciante';

        const result = await createUser(email, password, validRole);

        return NextResponse.json({ success: true, data: result });
    }
    catch (error: any) {
        console.error('Erro ao cadastrar o usuário:', error);
        if (error?.code === 'ER_DUP_ENTRY') {
            return NextResponse.json(
                { error: 'Este e-mail já está cadastrado' },
                { status: 409 }
            );
        }
        return NextResponse.json(
            { error: error?.message || 'Erro ao cadastrar o usuário' },
            { status: 500 }
        );
    }
}