'use server';

import { requireAdmin } from '@/lib/auth/require-admin.server';
import { buildCatalog } from '@/lib/google-business/catalog.server';
import { checkGoogle, GoogleError } from '@/lib/google-business/google.server';
import { createStore } from '@/lib/google-business/store.server';
import { operate, type Edit, type Response } from '@/lib/google-business/workflow.server';

export async function updatePublication(input: Edit): Promise<Response> {
  let admin;
  try { admin = await requireAdmin(); } catch { return { error: true, message: 'Se requiere acceso de administración.' }; }
  try {
    return await operate(input, buildCatalog(), createStore(admin.id));
  } catch {
    return { error: true, message: 'La cola de publicaciones no está disponible. Actualiza la página.' };
  }
}

export async function testConnection(): Promise<Response> {
  try { await requireAdmin(); } catch { return { error: true, message: 'Se requiere acceso de administración.' }; }
  try {
    await checkGoogle();
    return { message: 'Ficha de WeLearn verificada. Google permite consultar las publicaciones. No se enviaron cambios.' };
  } catch (cause) {
    return { error: true, message: cause instanceof GoogleError ? cause.message : 'No se pudo comprobar la conexión con Google.' };
  }
}
