import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface OnboardingPayload {
  companyName: string;
  website: string;
  companySize: string;
  industry: string;
  fullName: string;
  workEmail: string;
  role: string;
  phone: string;
  primaryGoals: string[];
  expectedVolume: string;
  additionalInfo: string;
  termsAccepted: boolean;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const resendApiKey = Deno.env.get('RESEND_API_KEY')!;
    const adminEmail = Deno.env.get('ADMIN_EMAIL') || 'admin@example.com';

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Parse request body
    const payload: OnboardingPayload = await req.json();

    // Insert into database (using unique table name for Sprint Day 4)
    const { data: submission, error: dbError } = await supabase
      .from('onboarding_submissions_day4')
      .insert({
        payload: payload,
        status: 'received',
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      throw new Error('Failed to save submission');
    }

    // Send user email
    const userEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'Onboarding <onboarding@yourdomain.com>',
        to: [payload.workEmail],
        subject: 'Welcome — Next Steps',
        html: generateUserEmail(payload),
      }),
    });

    if (!userEmailResponse.ok) {
      console.error('User email error:', await userEmailResponse.text());
    }

    // Send admin email
    const adminEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'Onboarding System <system@yourdomain.com>',
        to: [adminEmail],
        subject: `[New Onboarding] ${payload.companyName}`,
        html: generateAdminEmail(payload),
      }),
    });

    if (!adminEmailResponse.ok) {
      console.error('Admin email error:', await adminEmailResponse.text());
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        submissionId: submission.id 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Internal server error' 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});

function generateUserEmail(payload: OnboardingPayload): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Our Platform</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #3b82f6 0%, #a855f7 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600;">Welcome, ${payload.fullName}!</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px; color: #333333; font-size: 16px; line-height: 1.6;">
                Thank you for completing your onboarding with <strong>${payload.companyName}</strong>. We're excited to help you achieve your goals!
              </p>
              
              <h2 style="margin: 30px 0 15px; color: #333333; font-size: 20px; font-weight: 600;">Your Submission Summary</h2>
              
              <table width="100%" cellpadding="8" cellspacing="0" style="border: 1px solid #e5e5e5; border-radius: 6px; margin-bottom: 30px;">
                <tr style="background-color: #f9f9f9;">
                  <td style="color: #666666; font-size: 14px; font-weight: 500;">Company:</td>
                  <td style="color: #333333; font-size: 14px;">${payload.companyName}</td>
                </tr>
                <tr>
                  <td style="color: #666666; font-size: 14px; font-weight: 500;">Industry:</td>
                  <td style="color: #333333; font-size: 14px;">${payload.industry}</td>
                </tr>
                <tr style="background-color: #f9f9f9;">
                  <td style="color: #666666; font-size: 14px; font-weight: 500;">Company Size:</td>
                  <td style="color: #333333; font-size: 14px;">${payload.companySize} employees</td>
                </tr>
                <tr>
                  <td style="color: #666666; font-size: 14px; font-weight: 500;">Primary Goals:</td>
                  <td style="color: #333333; font-size: 14px;">${payload.primaryGoals.join(', ')}</td>
                </tr>
              </table>
              
              <h2 style="margin: 30px 0 15px; color: #333333; font-size: 20px; font-weight: 600;">What's Next?</h2>
              
              <ul style="margin: 0 0 30px; padding-left: 20px; color: #666666; font-size: 15px; line-height: 1.8;">
                <li>Our team will review your information within 24-48 hours</li>
                <li>We'll reach out to schedule an onboarding call</li>
                <li>Get ready to transform your business!</li>
              </ul>
              
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="https://calendly.com/yourcompany" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #3b82f6 0%, #a855f7 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600;">Book a Call</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 30px; text-align: center; border-top: 1px solid #e5e5e5;">
              <p style="margin: 0; color: #999999; font-size: 14px;">
                Questions? Reply to this email or contact us at support@yourcompany.com
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

function generateAdminEmail(payload: OnboardingPayload): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Onboarding Submission</title>
</head>
<body style="margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; padding: 30px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
    <h1 style="margin: 0 0 20px; color: #333333; font-size: 24px;">New Onboarding Submission</h1>
    
    <h2 style="margin: 30px 0 15px; color: #333333; font-size: 18px;">Company Information</h2>
    <table width="100%" cellpadding="8" cellspacing="0" style="border: 1px solid #e5e5e5; border-radius: 6px; margin-bottom: 20px;">
      <tr><td style="color: #666; font-weight: 500;">Company Name:</td><td>${payload.companyName}</td></tr>
      <tr><td style="color: #666; font-weight: 500;">Website:</td><td><a href="${payload.website}">${payload.website}</a></td></tr>
      <tr><td style="color: #666; font-weight: 500;">Company Size:</td><td>${payload.companySize}</td></tr>
      <tr><td style="color: #666; font-weight: 500;">Industry:</td><td>${payload.industry}</td></tr>
    </table>
    
    <h2 style="margin: 30px 0 15px; color: #333333; font-size: 18px;">Contact Information</h2>
    <table width="100%" cellpadding="8" cellspacing="0" style="border: 1px solid #e5e5e5; border-radius: 6px; margin-bottom: 20px;">
      <tr><td style="color: #666; font-weight: 500;">Full Name:</td><td>${payload.fullName}</td></tr>
      <tr><td style="color: #666; font-weight: 500;">Email:</td><td><a href="mailto:${payload.workEmail}">${payload.workEmail}</a></td></tr>
      <tr><td style="color: #666; font-weight: 500;">Role:</td><td>${payload.role}</td></tr>
      <tr><td style="color: #666; font-weight: 500;">Phone:</td><td>${payload.phone}</td></tr>
    </table>
    
    <h2 style="margin: 30px 0 15px; color: #333333; font-size: 18px;">Use Case</h2>
    <table width="100%" cellpadding="8" cellspacing="0" style="border: 1px solid #e5e5e5; border-radius: 6px; margin-bottom: 20px;">
      <tr><td style="color: #666; font-weight: 500;">Primary Goals:</td><td>${payload.primaryGoals.join(', ')}</td></tr>
      <tr><td style="color: #666; font-weight: 500;">Expected Volume:</td><td>${payload.expectedVolume}</td></tr>
      ${payload.additionalInfo ? `<tr><td style="color: #666; font-weight: 500;">Additional Info:</td><td>${payload.additionalInfo}</td></tr>` : ''}
    </table>
    
    <h2 style="margin: 30px 0 15px; color: #333333; font-size: 18px;">Full Payload (JSON)</h2>
    <pre style="background-color: #f5f5f5; padding: 15px; border-radius: 6px; overflow-x: auto; font-size: 12px;">${JSON.stringify(payload, null, 2)}</pre>
  </div>
</body>
</html>
  `;
}
