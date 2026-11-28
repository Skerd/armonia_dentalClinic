import type {InquiryStatus} from "../constants";

/**
 * A request as a quote names it. `contact.lastName` is only its initial ("W.") until the patient shares their contact,
 * as everywhere a clinic sees the request; `requestGroup` is set for a patient's own request from the portal or site.
 * Only `_id` is there when the request was not loaded with the quote.
 */
export type ClinicInquirySimple = {
    _id: string;
    number: string;
    status?: InquiryStatus;
    requestGroup?: string;
    contactShared?: boolean;
    contact?: {firstName: string; lastName?: string};
};
