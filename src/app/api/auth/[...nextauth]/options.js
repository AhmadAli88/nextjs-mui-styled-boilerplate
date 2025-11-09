import axios from "axios";
import CredentialsProvider from "next-auth/providers/credentials";

export const options = {
  providers: [
    CredentialsProvider({
      name: "Sign in",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "example@example.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        console.log("credentials", credentials);

        // Handle direct login from your app
        if (credentials?.userData) {
          try {
            const userData = JSON.parse(credentials.userData);
            return {
              id: userData._id,
              email: userData.email,
              name: `${userData.firstName} ${userData.lastName}`,
              role: userData.role,
              roleId: userData.role,
              ...userData
            };
          } catch (error) {
            console.error("Error parsing user data:", error);
            return null;
          }
        }

        // Original OTP verification flow
        try {
          const response = await fetch(
            `YOUR_BACKEND_URL/api/registration/verifyOTPCode?email=${credentials?.email}&code=${credentials?.otpCode}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: null,
            }
          );

          const user = await response.json();
          console.log("API Response:", user);
          if (user) {
            const customResponse = {
              success: true,
              message: "Authentication successful",
              user: {
                ...user?.data,
              },
            };

            console.log("customResponse", customResponse);

            return customResponse;
          } else return null;
          return null;
        } catch (error) {
          console.error("API Error:", error);
        }

       
      },
    }),
  ],
  
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (trigger === "update") {
        return { ...token, ...session?.data };
      }
      return { ...token, ...user };
    },
    async session({ session, token, user }) {
      // Send properties to the client, like an access_token from a provider.
      console.log("session:::>>>>>>>", session);
      session.user = token;

      return session;
    },
  },
  pages: {
    signIn: "/",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

// module.exports = { options };
