import { clerkClient } from '@clerk/nextjs/server';

async function testClerk() {
  try {
    const client = await clerkClient();
    console.log('Clerk client initialized');
    
    // List some users to see if it works
    const response = await client.users.getUserList({ limit: 1 });
    console.log('Successfully fetched users from Clerk');
    console.log('User count:', response.totalCount);
  } catch (error) {
    console.error('Clerk client error:', error);
  }
}

testClerk();
