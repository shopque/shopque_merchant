import { Login } from "@/app/api/routeServer";
import { encryptCookie, shiftNameBack } from "@/shared/handlers/helperFunctions";
import { cookies } from "next/headers";

export async function POST(req) {
  try {
    const { phone, password } = await req.json();
    const response = await Login({ phone, password });
    const { token, ...rest } = response.data;
    await cookies().set({
      name: shiftNameBack("token"),
      value: encryptCookie(token),
      secure: true,
      sameSite: "strict",
    });
    return new Response(JSON.stringify(rest), { status: response.httpStatus || 200 });
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Login failed", error: error.message }),
      { status: error.status }
    );
  }
}
