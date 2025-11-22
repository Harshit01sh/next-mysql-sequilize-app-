import { NextResponse } from "next/server";
import { User } from "../../../../lib/models";
import { hashPassword } from "../../../../utils/hash";

export async function POST(req: Request) {
  const body = await req.json();

  const { name, email, password } = body;

  const exists = await User.findOne({ where: { email } });
  if (exists) {
    return NextResponse.json({ message: "User already exists" }, { status: 400 });
  }

  await User.create({
    name,
    email,
    passwordHash: hashPassword(password),
    type: "user",
  });

  return NextResponse.json({ message: "Registered Successfully" });
}
