import { z } from 'zod';

const unlockDateSchema = z.string().refine((value) => {
  const date = new Date(value);
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 5);
  return !Number.isNaN(date.getTime()) && date.getTime() >= minDate.getTime();
}, {
  message: 'Unlock date must be at least 5 days in the future.'
});

export const capsuleInputSchema = z.object({
  title: z.string().min(3).max(120),
  content: z.string().min(10).max(5000),
  unlockAt: unlockDateSchema
});
