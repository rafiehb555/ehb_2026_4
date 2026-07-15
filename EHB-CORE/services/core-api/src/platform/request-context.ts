import { Request } from 'express';
import { EhbContext } from '@ehb/contracts';

/** Express Request augmented with the EHB gateway context. */
export interface EhbRequest extends Request {
  ehb?: EhbContext;
}

/** Read the EHB context off a request (always returns an object). */
export function getContext(req: EhbRequest): EhbContext {
  return req.ehb ?? {};
}
