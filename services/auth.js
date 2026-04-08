import { account, ID } from "../lib/appwrite";

// ✅ REGISTER USER
export async function registerUser(email, password, name) {
  try {
    console.log("Registering user:", email);

    const user = await account.create(
      ID.unique(),
      email,
      password,
      name
    );

    console.log("User created successfully:", user);

    // auto login after register
    await loginUser(email, password);

    return { success: true, userId: user.$id };

  } catch (error) {
    console.error("Error registering user:", error);
    return {
      success: false,
      error: error.message
    };
  }
}


// ✅ LOGIN USER
export async function loginUser(email, password) {
  try {
    console.log("Logging in user:", email);

    const session = await account.createEmailPasswordSession(
      email,
      password
    );

    console.log("Session created:", session.$id);

    const user = await account.get();

    console.log("Logged in as:", user.name, user.email);

    return {
      success: true,
      user: {
        id: user.$id,
        email: user.email,
        name: user.name
      }
    };

  } catch (error) {
    console.log("Login error:", error);

    return {
      success: false,
      error: error.message || "Login failed. Check email or password."
    };
  }
}


// ✅ LOGOUT USER
export async function logoutUser() {
  try {
    await account.deleteSession("current");

    console.log("User logged out successfully");

    return { success: true };

  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}


// ✅ GET CURRENT USER
export async function getCurrentUser() {
  try {
    const user = await account.get();

    console.log("Current user:", user.email);

    return {
      success: true,
      user: {
        id: user.$id,
        email: user.email,
        name: user.name
      }
    };

  } catch (error) {
    console.log("No user logged in");

    return {
      success: false,
      error: "No user logged in"
    };
  }
}


// ✅ CHECK LOGIN STATUS
export async function checkAuthStatus() {
  try {
    await account.get();
    return true;
  } catch (error) {
    return false;
  }
}