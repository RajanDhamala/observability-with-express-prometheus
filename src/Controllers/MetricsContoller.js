import prisma from "../Utils/PrismaProvider.js";
import asyncHandler from "../Utils/AsyncHandler.js";
const createUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  //we are not validating data rn
  //no hashing also plain password for test
  const NewUser = await prisma.user.create({
    data: {
      email: email,
      password: password
    }
  })
  if (!NewUser) {
    throw new Error("failed to create user")
  }
  return res.status(200).json({
    message: "user created succesfully",
    data: NewUser
  })
})

const getUser = asyncHandler(async (req, res) => {
  const { email } = req.params
  //we are not validating params rn
  const existingUser = await prisma.user.findFirst({
    where: {
      email: email
    }
  })
  if (!email) {
    throw new Error("user not found")
  }
  return res.status(200).json({
    message: "succesfully fetched user data",
    data: existingUser
  })

})

export { createUser, getUser }
