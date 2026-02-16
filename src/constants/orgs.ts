import type { OrganizationName } from "@/types";

export const ORG_NAMES: OrganizationName[] = [
  'perawallet',
  'algorandfoundation',
  'algorand',
];

export const ORG_LABELS: Record<OrganizationName | 'All', string> = {
  All: 'All',
  perawallet: 'Pera Wallet',
  algorandfoundation: 'Foundation',
  algorand: 'Algorand',
};
