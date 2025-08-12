import { CookieOptions } from "express";

export const cookieOption: CookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 100
}