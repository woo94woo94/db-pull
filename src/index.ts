import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // db pull 후 생성된 모델을 여기서 사용할 수 있습니다.
  // 예시:
  // const users = await prisma.user.findMany()
  // console.log(users)

  console.log('Prisma Client가 성공적으로 초기화되었습니다.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
