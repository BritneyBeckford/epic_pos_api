export const resetPasswordTemplate = {
    subject: "Reset your EpicPOS password",
    body: `
<div style="font-family: Arial, sans-serif; color: #1f2937; max-width: 560px; margin: 0 auto; padding: 24px;">
  <h1 style="font-size: 24px;">Reset your EpicPOS password</h1>
  <p>We received a request to reset the password for your EpicPOS account.</p>
  <p>Click the button below to choose a new password.</p>
  <p style="margin: 28px 0;">
    <a href="{APP_URL}/_/#/auth/confirm-password-reset/{TOKEN}" style="background-color: #2563eb; color: #ffffff; padding: 12px 20px; border-radius: 6px; text-decoration: none; display: inline-block;">Reset password</a>
  </p>
  <p>If the button doesn't work, copy and paste this link into your browser:</p>
  <p><a href="{APP_URL}/_/#/auth/confirm-password-reset/{TOKEN}">{APP_URL}/_/#/auth/confirm-password-reset/{TOKEN}</a></p>
  <p>If you didn't request a password reset, you can ignore this email.</p>
  <p>Thanks,<br>The EpicPOS team</p>
</div>`,
};
