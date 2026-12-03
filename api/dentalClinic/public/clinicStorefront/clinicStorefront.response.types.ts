import type {CurrencySimple} from "../../../../../core/dto/currency.dto";
import type {WeeklyHoursSlot} from "../../../../../core/helpers/weeklyHours.schema-def";
import type {ClinicServicePriceType} from "../../private/clinicService/clinicService.schema-def";
import type {PractitionerRole} from "../../private/practitioner/practitioner.schema-def";
import type {AppointmentPatient} from "../../private/appointment/appointment.dto";
import type {AppointmentStatus} from "../../private/appointment/appointment.constants";
import type {ClinicAccreditation} from "../../private/clinicConfig/clinicConfig.dto";
import type {TreatmentCategory} from "../../../../constants";

/** The clinic's tourism profile, its texts in the visitor's language (else the first one written). */
export type ClinicStorefrontProfile = {
    headline?: string;
    description?: string;
    warrantyPolicy?: string;
    travelInfo?: string;
    languagesSpoken: string[];
    implantBrands: string[];
    nearestAirport?: string;
    accreditations: ClinicAccreditation[];
    gallery: string[];
    galleryVideos: string[];
};

export type ClinicStorefrontLocation = {
    _id: string;
    name: string;
    address?: string;
    phone?: string;
    email?: string;
    timezone: string;
    openingHours: WeeklyHoursSlot[];
};

export type ClinicStorefrontService = {
    _id: string;
    name: string;
    slug: string;
    category: TreatmentCategory;
    description?: string;
    images: string[];
    videos: string[];
    durationMinutes: number;
    priceType: ClinicServicePriceType;
    price?: number;
    /** The price is for one tooth: an implant at €650 is €650 a tooth. */
    perTooth: boolean;
};

export type ClinicStorefrontPractitioner = {
    _id: string;
    displayName: string;
    title?: string;
    role: PractitionerRole;
    bio?: string;
    photo?: string;
    languages: string[];
    /** Ids of the services and locations this person can be booked for. */
    services: string[];
    locations: string[];
};

/** Everything the public site needs before the first availability search. */
export type ClinicStorefrontConfigResponse = {
    data: {
        company: {_id: string; name: string; logo?: string; email?: string; phoneNumber?: string; website?: string};
        currency: CurrencySimple;
        /** Online booking is on; a clinic may take only estimate requests. */
        publicBookingEnabled: boolean;
        inquiriesEnabled: boolean;
        profile: ClinicStorefrontProfile;
        guestBookingAllowed: boolean;
        requireStaffConfirmation: boolean;
        patientNoteEnabled: boolean;
        minNoticeHours: number;
        maxAdvanceDays: number;
        cancellationDeadlineHours: number;
        rescheduleDeadlineHours: number;
        privacyNoticeVersion?: string;
        privacyNoticeText?: string;
        locations: ClinicStorefrontLocation[];
        services: ClinicStorefrontService[];
        practitioners: ClinicStorefrontPractitioner[];
    };
};

export type ClinicSlot = {
    /** Local start time at the location, `HH:mm`. */
    time: string;
    startAt: string;
    /** Who is free at that time (several when booking "anyone"). */
    practitioners: string[];
};

export type ClinicSlotsResponse = {
    data: {
        timezone: string;
        /** `closed`: nobody who does the treatment works that day; a day without slots that is not closed is full. */
        days: {date: string; closed: boolean; slots: ClinicSlot[]}[];
    };
};

/** What a patient (signed in or holding the link) may see of their appointment. */
export type PublicAppointment = {
    _id: string;
    number: string;
    status: AppointmentStatus;
    serviceId: string;
    locationId: string;
    practitionerId: string;
    serviceName: string;
    durationMinutes: number;
    priceType: ClinicServicePriceType;
    price?: number;
    currency?: CurrencySimple;
    practitionerName: string;
    locationName: string;
    locationAddress?: string;
    timezone: string;
    startAt: string;
    endAt: string;
    patient: AppointmentPatient;
    cancelUntil: string;
    rescheduleUntil: string;
    canCancel: boolean;
    canReschedule: boolean;
    /** The location's phone, for "call the clinic" (DS-25). */
    locationPhone?: string;
};

/** A portal account's appointments across clinics, each with its clinic and manage link token. */
export type MyAppointmentsResponse = {
    data: {
        appointment: PublicAppointment;
        company: {
            name: string;
            slug: string
        };
        manageToken: string
    }[];
};

export type AppointmentBookingResponse = {
    data: {
        appointment: PublicAppointment;
        /** Guest link token for the "manage your appointment" page. */
        manageToken: string;
    };
};

export type PublicAppointmentResponse = {data: PublicAppointment};
/** The guest page's appointment, and whether the patient may still write their one review (completed, none yet; D178). */
export type ManagedAppointmentResponse = {data: PublicAppointment; canReview: boolean};
/** After a reschedule the old link stops working; the page continues with this one. */
export type RescheduledAppointmentResponse = {data: {appointment: PublicAppointment; manageToken: string}};
export type PublicAppointmentsResponse = {data: PublicAppointment[]};

/** One published review of the clinic (D178): the rating, the comment and the name it is shown under. */
export type ClinicPublishedReview = {
    /** The review's id, for reporting it to the platform (D191). */
    _id: string;
    rating: number;
    comment?: string;
    authorName: string;
    createdAt: string;
};

/** The clinic's published reviews: the average out of 5, how many, and the latest ones. */
export type ClinicReviewsResponse = {
    data: {average: number; count: number; reviews: ClinicPublishedReview[]};
};

/** Who the emailed questionnaire link is for (TD-B295): their first name and the clinic, never earlier answers. */
export type HistoryLinkResponse = {data: {firstName: string; clinicName: string}};
export type HistoryLinkSavedResponse = {data: {saved: true}};
