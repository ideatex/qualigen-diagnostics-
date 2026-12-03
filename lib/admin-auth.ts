import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

/**
 * Returns the signed-in admin, or null. A valid session cookie is not enough:
 * the account must still exist, so deleting a user revokes access immediately
 * even though sessions are stateless JWTs.
 */
export async function getAdmin() {
  const session = await getServerSession(authOptions);
  const id = (session?.user as { id?: string } | undefined)?.id;
  if (!id) return null;
  return prisma.user.findUnique({ where: { id }, select: { id: true, email: true, name: true } });
}

/** For server actions (public HTTP endpoints): throws if not signed in. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) throw new Error('Unauthorized');
  return admin;
}

/** For admin pages: redirects to the login page if not signed in. */
export async function requireAdminPage() {
  const admin = await getAdmin();
  if (!admin) redirect('/admin/login');
  return admin;
}
