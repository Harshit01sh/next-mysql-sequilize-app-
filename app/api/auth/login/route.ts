import { NextResponse } from "next/server";
import { User, Login } from "../../../../lib/models";
import jwt from "jsonwebtoken";
import { comparePassword } from "../../../../utils/hash";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const user = await User.findOne({ where: { email } });
    console.log("USER FROM DB:", user?.toJSON());

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // FIX: ensure user.passwordHash exists
    if (!user.passwordHash) {
      console.log("User Record:", user.toJSON());
      throw new Error("passwordHash is undefined. Check User model and DB.");
    }

    const isMatch = await comparePassword(password, user.passwordHash);

    if (!isMatch) {
      return NextResponse.json({ message: "Invalid password" }, { status: 400 });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET missing in environment variables");
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    await Login.create({
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    return NextResponse.json({
      message: "Login successful",
      token,
    });

  } catch (err: any) {
    console.error("LOGIN ERROR:", err);
    return NextResponse.json(
      { message: "Server error", error: err.message },
      { status: 500 }
    );
  }
}
