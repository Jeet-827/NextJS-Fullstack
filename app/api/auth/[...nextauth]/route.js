import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"

import dbConnect from "@/lib/mongodb"
import User from "@/models/User"

const handler = NextAuth({
    secret: process.env.NEXTAUTH_SECRET,
    providers: [

        GoogleProvider({

            clientId: process.env.GOOGLE_ID,

            clientSecret: process.env.GOOGLE_SECRET

        }),
    ],

    callbacks: {

        async signIn({ user }) {

            try {

                await dbConnect()

                const existuser = await User.findOne({

                    email: user.email

                })

                if (!existuser) {

                    await User.create({

                        username: user.name,

                        email: user.email,

                        image: user.image

                    })

                    console.log("User Created")
                }

                console.log("User Login")

                return true

            } catch (error) {

                console.log(error)

                return false
            }
        }
    }
})

export { handler as GET, handler as POST }