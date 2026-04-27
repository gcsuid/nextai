import VerificationEmail from "@/emails/verificationEmail";
import { resend } from "@/src/lib/resend";

import type { ApiResponse } from "@/src/types/apiresponse";

export async function sendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string
): Promise<ApiResponse> {
  try {
    await resend.emails.send({
      from: "onboarding@resend.com",
      to: email,
      subject: "Verification code",
      react: VerificationEmail({ username, otp: verifyCode }),
    });

    return {
      success: true,
      message: "verification email sent successfully",
    };
  } catch (emailError) {
    console.error("error in sending mail", emailError);

    return {
      success: false,
      message: "failed to send verification email",
    };
  }
}
