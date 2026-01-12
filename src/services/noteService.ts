import axios from 'axios';
import type { Note } from '../types/note';

// 1. Описуємо інтерфейси відповідей
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
  
}

export interface CreateNotePayload {
  title: string;
  content: string;
  tag: Note['tag']; 
}

// 2. Створюємо інстанс axios (спочатку налаштовуємо базу)
const TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN;


const noteService = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

// 3. Функція отримання нотаток (GET)
export const fetchNotes = async (page: number = 1, search: string = ''): Promise<FetchNotesResponse> => {
  const { data } = await noteService.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      search,
      perPage: 12,
    },
  });
  return data;
};

// 4. Функція створення нотатки (POST)
export const createNote = async (noteData: CreateNotePayload): Promise<Note> => {

  const { data } = await noteService.post<Note>('/notes', noteData);
  return data;
};

// 5. Функція видалення нотатки (DELETE)
export const deleteNote = async (id: string): Promise<Note> => {
  const { data } = await noteService.delete<Note>(`/notes/${id}`);
  return data;
};

export default noteService;