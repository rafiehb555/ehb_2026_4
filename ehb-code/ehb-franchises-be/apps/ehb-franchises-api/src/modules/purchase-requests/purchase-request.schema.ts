import { PurchaseRequest as PrismaPurchaseRequest } from '@prisma/client';

export type PurchaseRequestStatus = 'pending' | 'approved' | 'rejected';
export type PurchaseRequest = PrismaPurchaseRequest;
export type PurchaseRequestDocument = PrismaPurchaseRequest;
