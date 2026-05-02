import prisma from '../src/lib/prisma.ts';

// EDIT THESE VALUES
const USER_EMAIL = 'your-email@example.com'; // Put your Clerk email here
const NEW_ROLE = 'admin'; // options: 'admin', 'seller', 'delivery', 'customer'
const CLERK_ID = 'user_...'; // You can find this in your Clerk Dashboard

async function main() {
  console.log(`Updating user ${USER_EMAIL} to role ${NEW_ROLE}...`);

  const user = await prisma.user.upsert({
    where: { email: USER_EMAIL },
    update: { role: NEW_ROLE },
    create: {
      email: USER_EMAIL,
      role: NEW_ROLE,
      clerkId: CLERK_ID,
      name: 'Local Admin',
    },
  });

  console.log('Success! User updated in local database:');
  console.log(user);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
