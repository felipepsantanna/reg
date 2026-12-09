import { MediaItem } from './MediaItem'; // Caminho relativo para o arquivo acima
export interface UserProfileData {
    nome: string;
    telefone: string;
    sexo: string;
    id_anuncio?: string | null;
    classe_especial?: 'sim' | 'nao' | string;
    idade?: string;
    descricao: string;
    email?: string;
    created_at?: string | null;
    updated_at?: string | null;
    user_updated_at?: string | null;
    photos: MediaItem[];
    videos: MediaItem[];
}