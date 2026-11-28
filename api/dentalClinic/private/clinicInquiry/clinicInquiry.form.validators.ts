import {buildCreateZodSchema} from "../../../../../core/helpers/schemaDefBuilder";
import {isEnumZod} from "../../../../../core/helpers/zodBuilder";
import {withTableFormValidator} from "../../../../../core/utilities/zod/shared.validator";
import {INQUIRY_INBOX_TAB_KEYS} from "../../../../constants";
import {AssignInquiryFormDef, ClinicInquirySchemaDef, CloseInquiryFormDef, RequestInquiryInfoFormDef} from "./clinicInquiry.schema-def";

export function createClinicInquiryFormSchema(languageCode: string, form: any = null) {
    return buildCreateZodSchema(ClinicInquirySchemaDef, languageCode, form);
}

export function requestInquiryInfoFormSchema(languageCode: string, form: any = null) {
    return buildCreateZodSchema(RequestInquiryInfoFormDef, languageCode, form);
}

export function closeInquiryFormSchema(languageCode: string, form: any = null) {
    return buildCreateZodSchema(CloseInquiryFormDef, languageCode, form);
}

export function assignInquiryFormSchema(languageCode: string, form: any = null) {
    return buildCreateZodSchema(AssignInquiryFormDef, languageCode, form);
}

/** The request list: the table params plus the inbox tab (LV-07). */
export function clinicInquiryListFormSchema(languageCode: string, form: any = null) {
    return withTableFormValidator(languageCode, form, {
        tab: isEnumZod(form?.["tabLabel"] ?? "tab", INQUIRY_INBOX_TAB_KEYS, INQUIRY_INBOX_TAB_KEYS.join(", "), languageCode).optional(),
    });
}
