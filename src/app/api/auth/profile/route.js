import CryptoJS from 'crypto-js';
import { cookies } from 'next/headers';
import { shiftNameBack } from '@/shared/handlers/helperFunctions';
import { fetchUserProfile } from '../../routeServer';

export async function GET(req) {
    try {
        const cookieStore = await cookies();
        let sessionToken = cookieStore.get(shiftNameBack('token'))?.value;

        if (!sessionToken) {
            return new Response(
                JSON.stringify({ message: "No session token found"}),
                { status: 401 }
            );
        } else {
            const bytes = CryptoJS.AES.decrypt(sessionToken, process.env.NEXT_PUBLIC_COOKIE_STRING);
            const originalvalue = bytes.toString(CryptoJS.enc.Utf8);
            const token = JSON.parse(originalvalue);
            const response = await fetchUserProfile(token);
            if (response.status == "success") {
                return new Response(JSON.stringify(response), { status: response.httpStatus || 200 });
            }
            else {
                return new Response(JSON.stringify({ status: "fail", message: "Login failed" }), { status: response.httpStatus || 200 });
            }
        }
    } catch (error) {
        return new Response(
            JSON.stringify({ message: "Login failed", error: error.message }),
            { status: error.status }
        );
    }
}
