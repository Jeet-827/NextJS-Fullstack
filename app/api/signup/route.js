import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(request) {

  try {

    const { username, email, password } = await request.json();
    console.log("Signup Request Received:", { username, email });

    if (!email || !password || !username) {

      return NextResponse.json(
        {
          message: "Email and Password required"
        },
        {
          status: 400
        }
      );
    }

    await dbConnect();

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {

      return NextResponse.json(
        {
          error: 'User already exists'
        },
        {
          status: 400
        }
      );
    }

    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);


    const newUser = await User.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      username,
    });


    return NextResponse.json(
      {
        message: 'User created successfully',
        user: newUser
      },
      {
        status: 201
      }
    );

  } catch (error) {

    console.error('Signup error:', error);

    return NextResponse.json(
      {
        error: 'Internal Server Error'
      },
      {
        status: 500
      }
    );
  }
}