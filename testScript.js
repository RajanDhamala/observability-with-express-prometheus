import axios from "axios";

const successfulUsers = [];

function generateEmail() {
  const randomNum = Math.floor(Math.random() * 100000);
  return `testuser${randomNum}@example.com`;
}

function generatePassword() {
  return `Pass${Math.floor(Math.random() * 100000)}!`;
}

async function createUser() {
  const email = generateEmail();
  const password = generatePassword();

  try {
    const res = await axios.post("http://localhost:8000/test/create", {
      email,
      password,
    });

    if (res.status === 201 || res.status === 200) {
      console.log(` Created user: ${email}`);
      successfulUsers.push({ email, password });
    } else {
      console.log(` Failed to create user: ${email}`, res.data);
    }
  } catch (err) {
    console.log(` Error creating user: ${email}`, err.message);
  }
}

// Call the /usrData endpoint (GET) for all created users
async function getUserData() {
  for (const user of successfulUsers) {
    try {
      const res = await axios.get("http://localhost:8000/test/usrData", {
        params: { email: user.email },
      });
      console.log(` Data for ${user.email}:`, res.data);
    } catch (err) {
      console.log(` Error fetching data for ${user.email}`, err.message);
    }
  }
}

async function runTest(totalUsers = 10) {
  for (let i = 0; i < totalUsers; i++) {
    await createUser();
  }

  await getUserData();
  console.log("\nAll successful users:");
  console.log(successfulUsers);
}

runTest(20);
