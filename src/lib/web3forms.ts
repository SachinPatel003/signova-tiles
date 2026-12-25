import { publicEnv } from '@/lib/env';
import type { EnquiryFormValues } from '@/lib/schemas/enquiry';

export interface Web3FormsResponse {
  success: boolean;
  message: string;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export async function submitEnquiryToWeb3Forms(
  values: EnquiryFormValues,
  source: string = 'Signova Home Enquiry'
): Promise<Web3FormsResponse> {
  const accessKey = publicEnv.NEXT_PUBLIC_WEB3FORMS_KEY.trim();

  if (!accessKey) {
    return {
      success: false,
      message:
        'Enquiry service key is not configured yet (NEXT_PUBLIC_WEB3FORMS_KEY). Please call +91 6358097600 or email info@signovatiles.com.',
    };
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `[Signova Tiles] ${source} — ${values.role} (${values.city})`,
        from_name: values.fullName,
        name: values.fullName,
        phone: values.phone,
        city: values.city,
        role: values.role,
        message: values.message || 'No additional message provided.',
        botcheck: '',
      }),
    });

    const data = (await response.json()) as { success?: boolean; message?: string };

    if (!response.ok || !data.success) {
      return {
        success: false,
        message: data.message ?? 'Unable to send enquiry right now. Please try again.',
      };
    }

    return {
      success: true,
      message: 'Thank you. Your enquiry has been received by Signova Tiles.',
    };
  } catch {
    return {
      success: false,
      message: 'Network error while sending enquiry. Please try again or contact us on WhatsApp.',
    };
  }
}
