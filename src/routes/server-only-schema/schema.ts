import { z } from 'zod/v3';

export const schema = z.object({
	name: z.string().default('Hello world!'),
	'cf-turnstile-response': z.string().nonempty('Please complete turnstile'),
});
