import type { APIRoute } from 'astro';
import { z } from 'zod';
import { formMessages } from '../../content/forms';
import { handleFormRequest, methodNotAllowed } from '../../lib/forms';

export const prerender = false;

const error = formMessages.errors;

const waitlistSchema = z.object({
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
  consent: z
    .string({ required_error: error.consent, invalid_type_error: error.consent })
    .refine((value) => value === 'yes', { message: error.consent }),
});

export const POST: APIRoute = ({ request }) =>
  handleFormRequest(request, {
    kind: 'waitlist',
    schema: waitlistSchema,
    successRedirect: '/thanks/',
    backHref: '/waitlist/#waitlist-form-heading',
  });

export const GET: APIRoute = () => methodNotAllowed();
export const HEAD: APIRoute = () => methodNotAllowed();
export const PUT: APIRoute = () => methodNotAllowed();
export const PATCH: APIRoute = () => methodNotAllowed();
export const DELETE: APIRoute = () => methodNotAllowed();
export const OPTIONS: APIRoute = () => methodNotAllowed();
