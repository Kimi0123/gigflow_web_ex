import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { loginUserDto, registerUserDto } from "../dtos/user.dto";
import { HttpError } from "../errors/http-error";
import { IUserDocument, UserModel } from "../models/user.model";

const SALT_ROUNDS = 10;

export type SafeUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  role: "freelancer" | "client" | "admin";
};

const toSafeUser = (user: IUserDocument): SafeUser => ({
  id: user._id.toString(),
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  phoneNumber: user.phoneNumber,
  role: user.role,
});

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing in environment variables");
  }

  return secret;
};

export const registerUser = async (input: unknown): Promise<SafeUser> => {
  const data = registerUserDto.parse(input);

  const existingUser = await UserModel.findOne({
    $or: [{ email: data.email }, { phoneNumber: data.phoneNumber }],
  });

  if (existingUser) {
    if (existingUser.email === data.email) {
      throw new HttpError(409, "Email is already registered");
    }

    throw new HttpError(409, "Phone number is already registered");
  }

  const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

  const user = await UserModel.create({
    ...data,
    password: hashedPassword,
  });

  return toSafeUser(user);
};

export const loginUser = async (
  input: unknown,
): Promise<{ token: string; user: SafeUser }> => {
  const data = loginUserDto.parse(input);

  const user = await UserModel.findOne({ email: data.email }).select(
    "+password",
  );

  if (!user) {
    throw new HttpError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(data.password, user.password);

  if (!isPasswordValid) {
    throw new HttpError(401, "Invalid email or password");
  }

  const token = jwt.sign(
    { sub: user._id.toString(), role: user.role },
    getJwtSecret(),
    { expiresIn: "7d" },
  );

  return {
    token,
    user: toSafeUser(user),
  };
};
