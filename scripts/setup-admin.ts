import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import * as readline from 'readline'

const prisma = new PrismaClient()

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

function question(query: string): Promise<string> {
  return new Promise(resolve => {
    rl.question(query, resolve)
  })
}

async function main() {
  console.log('=================================')
  console.log('Admin User Setup')
  console.log('=================================\n')

  // Check if admin already exists
  const existingAdmin = await prisma.user.findFirst({
    where: { role: 'ADMIN' },
  })

  if (existingAdmin) {
    const confirm = await question(
      'An admin user already exists. Do you want to create another? (yes/no): '
    )
    if (confirm.toLowerCase() !== 'yes') {
      console.log('Setup cancelled.')
      rl.close()
      process.exit(0)
    }
  }

  // Get admin details
  const email = await question('Enter admin email: ')
  const name = await question('Enter admin name: ')
  const password = await question('Enter admin password (min 8 characters): ')

  // Validate input
  if (!email || !email.includes('@')) {
    console.error('Error: Invalid email address')
    rl.close()
    process.exit(1)
  }

  if (!name || name.length < 2) {
    console.error('Error: Name must be at least 2 characters')
    rl.close()
    process.exit(1)
  }

  if (!password || password.length < 8) {
    console.error('Error: Password must be at least 8 characters')
    rl.close()
    process.exit(1)
  }

  // Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  })

  if (existingUser) {
    console.error('Error: A user with this email already exists')
    rl.close()
    process.exit(1)
  }

  // Hash password
  console.log('\nCreating admin user...')
  const hashedPassword = await bcrypt.hash(password, 12)

  // Create admin user
  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('\n=================================')
  console.log('Admin user created successfully!')
  console.log('=================================')
  console.log(`ID: ${user.id}`)
  console.log(`Email: ${user.email}`)
  console.log(`Name: ${user.name}`)
  console.log(`Role: ${user.role}`)
  console.log('\nYou can now login to the admin dashboard.')

  rl.close()
}

main()
  .catch(error => {
    console.error('Error:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
