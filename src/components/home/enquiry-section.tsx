'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Send } from 'lucide-react';
import { toast } from 'sonner';
import { RevealSection } from '@/components/home/reveal-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { homeTradeCtaData } from '@/data/home';
import {
  enquirySchema,
  type EnquiryFormInput,
  type EnquiryFormValues,
} from '@/lib/schemas/enquiry';
import { submitEnquiryToWeb3Forms } from '@/lib/web3forms';

export function EnquirySection() {
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormInput, unknown, EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      city: '',
      role: 'Dealer',
      message: '',
    },
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setStatusMessage(null);
    const result = await submitEnquiryToWeb3Forms(values, 'Home Page Enquiry');

    if (result.success) {
      setStatusMessage({ type: 'success', text: result.message });
      toast.success(result.message);
      reset();
    } else {
      setStatusMessage({ type: 'error', text: result.message });
      toast.error(result.message);
    }
  };

  return (
    <RevealSection className="border-t border-light-outline-variant bg-light-surface py-section-lg">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-lg rounded-lg bg-light-inverse-surface p-gutter-xl text-light-inverse-on-surface lg:col-span-5">
            <p className="font-body text-label-md uppercase tracking-widest text-light-primary-container">
              {homeTradeCtaData.eyebrow}
            </p>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-inverse-on-surface lg:text-headline-lg">
              {homeTradeCtaData.headline}
            </h2>
            <p className="text-pretty font-body text-body-md text-light-inverse-on-surface/90">
              {homeTradeCtaData.description}
            </p>
            <div className="pt-gutter-sm">
              <Link
                href={homeTradeCtaData.ctaHref}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-accent px-6 py-3 font-body text-label-lg text-on-accent transition-colors duration-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-accent"
              >
                <span>{homeTradeCtaData.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-gutter-xl lg:col-span-7">
            <div className="mb-gutter-lg flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
                Send an Enquiry
              </h2>
              <p className="text-balance font-body text-body-md text-light-on-surface-variant">
                Share your project or dealership requirements and our team will respond within one
                business day.
              </p>
            </div>

            <form
              id="signova-enquiry-form"
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-gutter-lg"
            >
              <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
                <div className="flex flex-col gap-gutter-xs">
                  <Label htmlFor="enquiry-name">Full Name *</Label>
                  <Input
                    id="enquiry-name"
                    type="text"
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <p className="font-body text-label-sm text-accent">{errors.fullName.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <Label htmlFor="enquiry-phone">Phone Number *</Label>
                  <Input
                    id="enquiry-phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p className="font-body text-label-sm text-accent">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
                <div className="flex flex-col gap-gutter-xs">
                  <Label htmlFor="enquiry-city">City *</Label>
                  <Input
                    id="enquiry-city"
                    type="text"
                    placeholder="e.g., Ahmedabad, Mumbai, Dubai"
                    aria-invalid={Boolean(errors.city)}
                    {...register('city')}
                  />
                  {errors.city && (
                    <p className="font-body text-label-sm text-accent">{errors.city.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <Label htmlFor="enquiry-role">I am a: *</Label>
                  <Controller
                    control={control}
                    name="role"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger id="enquiry-role" aria-invalid={Boolean(errors.role)}>
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Dealer">Dealer / Distributor</SelectItem>
                          <SelectItem value="Architect">Architect / Interior Designer</SelectItem>
                          <SelectItem value="Homeowner">Homeowner</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.role && (
                    <p className="font-body text-label-sm text-accent">{errors.role.message}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <Label htmlFor="enquiry-message">Message</Label>
                <Textarea
                  id="enquiry-message"
                  rows={3}
                  placeholder="Tell us about your project, preferred tile collection, or dealership territory..."
                  aria-invalid={Boolean(errors.message)}
                  {...register('message')}
                />
                {errors.message && (
                  <p className="font-body text-label-sm text-accent">{errors.message.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <Button type="submit" variant="primary" size="xl" disabled={isSubmitting}>
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Button>

                {statusMessage && (
                  <p
                    id="enquiry-status"
                    role="status"
                    className={`font-body text-body-md font-medium ${
                      statusMessage.type === 'success' ? 'text-light-primary' : 'text-accent'
                    }`}
                  >
                    {statusMessage.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
