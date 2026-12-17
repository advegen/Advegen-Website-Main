import type { APIRoute } from 'astro';
import { z } from 'zod';
import { formMessages } from '../../content/forms';
import { handleFormRequest, methodNotAllowed } from '../../lib/forms';

export const prerender = false;

const error = formMessages.errors;

const contactSchema = z.object({
  name: z
    .string({ required_error: error.name, invalid_type_error: error.name })
    .trim()
    .min(2, error.name)
    .max(100, error.name),
  email: z
    .string({ required_error: error.email, invalid_type_error: error.email })
    .trim()
    .min(5, error.email)
    .email(error.email)
    .max(254, error.email),
  business: z
    .string({ required_error: error.business, invalid_type_error: error.business })
    .trim()
    .min(2, error.business)
    .max(120, error.business),
  website: z
    .string({ invalid_type_error: error.website })
    .trim()
    .max(300, error.website)
    .refine((value) => value === '' || /^https?:\/\/\S+$/i.test(value), {
      message: error.website,
    })
    .optional(),
  externalBriefUrl: z
    .string({ invalid_type_error: error.briefUrl })
    .trim()
    .max(500, error.briefUrl)
    .refine((value) => value === '' || /^https:\/\/\S+$/.test(value), {
      message: error.briefUrl,
    })
    .optional(),
  painPoints: z
    .string({ required_error: error.painPoints, invalid_type_error: error.painPoints })
    .trim()
    .min(10, error.painPoints)
    .max(2000, error.painPoints),
  deliverables: z
    .string({ required_error: error.deliverables, invalid_type_error: error.deliverables })
    .trim()
    .min(2, error.deliverables)
    .max(2000, error.deliverables),
  budget: z
    .string({ required_error: error.budget, invalid_type_error: error.budget })
    .trim()
    .min(1, error.budget)
    .max(120, error.budget),
  consent: z
    .string({ required_error: error.consent, invalid_type_error: error.consent })
    .refine((value) => value === 'yes', { message: error.consent }),
});

export const POST: APIRoute = ({ request }) =>
  handleFormRequest(request, {
    kind: 'contact',
    schema: contactSchema,
    successRedirect: '/thanks/',
    backHref: '/contact/#contact-form-heading',
  });

export const GET: APIRoute = () => methodNotAllowed();
export const HEAD: APIRoute = () => methodNotAllowed();
export const PUT: APIRoute = () => methodNotAllowed();
export const PATCH: APIRoute = () => methodNotAllowed();
export const DELETE: APIRoute = () => methodNotAllowed();
export const OPTIONS: APIRoute = () => methodNotAllowed();
