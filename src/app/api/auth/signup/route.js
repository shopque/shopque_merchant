import { SignUp } from "@/app/api/routeServer";

export async function POST(req) {

  try {
    const { email, phone, password } = await req.json();
    const response = await SignUp({ email, phone, password }); // Call your server function
    return new Response(JSON.stringify(response.data), { status: response.httpStatus || 200 });
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Sign-up failed", error: error.message }),
      { status: error.status }
    );
  }
}
