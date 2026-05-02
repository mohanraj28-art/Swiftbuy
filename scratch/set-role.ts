import { PrismaClient } from '@prisma/client';
import { clerkClient } from '@clerk/nextjs/server';

const prisma = new PrismaClient();

// Usage: npx tsx scratch/set-role.ts <clerk_user_id> <role>
async function main() {
  const [userId, role] = process.argv.slice(2);

  if (!userId || !role) {
    console.error('Usage: npx tsx scratch/set-role.ts <clerk_user_id> <role>');
    process.exit(1);
  }

  const validRoles = ['admin', 'seller', 'delivery', 'customer'];
  if (!validRoles.includes(role)) {
    console.error(`Invalid role. Valid roles are: ${validRoles.join(', ')}`);
    process.exit(1);
  }

  console.log(`Setting role for user ${userId} to ${role}...`);

  try {
    // 1. Update Clerk Metadata
    const client = await clerkClient();
    await client.users.updateUserMetadata(userId, {
      publicMetadata: {
        role: role
      }
    });
    console.log('Successfully updated Clerk metadata.');

    // 2. Update Local Database
    await prisma.user.upsert({
      where: { clerkId: userId },
      update: { role: role },
      create: { 
        clerkId: userId,
        role: role,
        email: 'temp@temp.com', // This should be updated by webhook later
        name: 'Temporary User'
      }
    });
    console.log('Successfully updated local database.');

    console.log('Role update complete! Please log out and log back in to your app to refresh your session.');
  } catch (error) {
    console.error('Error updating role:', error);
    process.exit(1);
  }
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
