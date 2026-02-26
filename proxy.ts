import { clerkClient, clerkMiddleware } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export default clerkMiddleware(async (auth)=>{
  console.log("Middleware triggered");
  const {userId, orgId} = await auth();
  console.log("Auth data:", userId, orgId);
  if(userId && !orgId) {
    try {
      const client = await clerkClient();
      
      //check if user has any organizations
      const {data: organizations} = 
      await client.users.getOrganizationMembershipList({userId: userId});

      if(organizations && organizations.length > 0) {
        //user co organizations
        return NextResponse.next();
        
      }

      //neu user khong co organization, 
      //tao organization moi va add user vao organization do
      const user = await client.users.getUser(userId);
      const orgName = user.fullName 
      ? `${user.fullName}'s Organization`
      : user.firstName
      ? `${user.firstName}'s Organization`
      : user.username
      ? `${user.username}'s Organization`
      : user.primaryEmailAddress?.emailAddress
      ? `${user.primaryEmailAddress.emailAddress}'s Organization`
      : 'My Organization'; 

      await client.organizations.createOrganization({
        name: orgName,
        createdBy: userId,
      });

      console.log('auto-created organization for user:', orgName);
      
    } catch (error) {
      console.error('Error creating organization for user', error);
    }
   }
   //neu user da log in va co organization
   //thuc hien request tiep theo binh thuong
   //ko la zo infinite loop
   return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};