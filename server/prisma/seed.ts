import { PrismaClient } from "../src/generated/prisma/client";
import 'dotenv/config'

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.createMany({
    data: [
      { name: 'Ravi Kumar',  email: 'ravi@occupai.com',
          password: 'hashed_pass_1',
           role: 'OWNER' },
      { name: 'Priya Singh',
         email: 'priya@occupai.com', 
         password: 'hashed_pass_2',
          role: 'OWNER' },
      { name: 'Arun Das', 
           email: 'arun@occupai.com', 
            password: 'hashed_pass_3',
             role: 'TENANT' },
      { name: 'Meena Raj',  
         email: 'meena@occupai.com',
          password: 'hashed_pass_4', role: 'TENANT' },
      { name: 'Admin User',
          email: 'admin@occupai.com',
           password: 'hashed_pass_5', 
           role: 'ADMIN' },
    ],
  })
  console.log(`Created ${users.count} users`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
