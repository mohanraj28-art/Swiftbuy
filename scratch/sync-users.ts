import { PrismaClient } from '@prisma/client';
import { clerkClient } from '@clerk/nextjs/server';

const prisma = new PrismaClient();

async function main() {
  console.log('🔄 Starting manual sync from Clerk to Database...');
  
  try {
    const client = await clerkClient();
    const clerkUsers = await client.users.getUserList();
    
    console.log(`Found ${clerkUsers.data.length} users in Clerk.`);

    for (const user of clerkUsers.data) {
      const email = user.emailAddresses[0]?.emailAddress;
      const id = user.id;
      const name = `${user.firstName || ''} ${user.lastName || ''}`.trim();
      
      // Get role from metadata or default to 'customer'
      let role = (user.publicMetadata as { role?: string })?.role;
      
      if (!role) {
        console.log(`User ${email} has no role. Assigning 'customer'...`);
        role = 'customer';
        // Update Clerk Metadata so it shows up in the Dashboard
        await client.users.updateUserMetadata(id, {
          publicMetadata: { role: 'customer' }
        });
      }

      // Upsert into our local database
      await prisma.user.upsert({
        where: { clerkId: id },
        update: {
          email: email,
          name: name,
          role: role
        },
        create: {
          clerkId: id,
          email: email,
          name: name,
          role: role
        }
      });
      
      console.log(`✅ Synced: ${email} (Role: ${role})`);
    }

    console.log('\n✨ Sync complete! All Clerk users are now in your database.');
  } catch (error) {
    console.error('❌ Error during sync:', error);
    process.exit(1);
  }
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
