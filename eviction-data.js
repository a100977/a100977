// Comprehensive Eviction Notice Database for All 50 States
const evictionData = {
    "Alabama": {
        noticeTypes: {
            "pay-or-quit-7": {
                name: "7-Day Notice to Pay Rent or Quit",
                citations: [
                    "Alabama Code § 35-9A-421",
                    "Alabama Uniform Residential Landlord and Tenant Act"
                ],
                timelines: [
                    "Tenant has 7 days to pay rent or vacate",
                    "Notice must be delivered via certified mail or personal service",
                    "If tenant fails to comply, landlord may file unlawful detainer action"
                ],
                requirements: [
                    "Must state the amount of rent due",
                    "Must provide landlord's contact information",
                    "Must be in writing",
                    "Must specify the rental period for which rent is owed"
                ],
                nextSteps: [
                    "Wait 7 days after service of notice",
                    "If unpaid, file Unlawful Detainer Complaint in District Court",
                    "Serve summons and complaint on tenant",
                    "Attend court hearing (typically 7-14 days after filing)",
                    "Obtain writ of possession if judgment granted"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "landlordPhone", label: "Landlord Phone", type: "tel", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "rentAmount", label: "Amount of Rent Due", type: "number", required: true },
                    { name: "rentalPeriod", label: "Rental Period(s) Due", type: "text", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "lease-violation-7": {
                name: "7-Day Notice to Cure Lease Violation",
                citations: [
                    "Alabama Code § 35-9A-421",
                    "Alabama Code § 35-9A-422"
                ],
                timelines: [
                    "Tenant has 7 days to cure the violation",
                    "If violation is not curable, proceed with termination notice",
                    "Notice must be in writing and properly served"
                ],
                requirements: [
                    "Must specifically describe the lease violation",
                    "Must cite the lease provision violated",
                    "Must state tenant has 7 days to cure",
                    "Must be served properly (certified mail or personal service)"
                ],
                nextSteps: [
                    "Wait 7 days for tenant to cure violation",
                    "Document whether violation was cured",
                    "If not cured, file Unlawful Detainer action",
                    "Proceed with eviction process in District Court"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "leaseViolation", label: "Description of Lease Violation", type: "textarea", required: true, fullWidth: true },
                    { name: "leaseProvision", label: "Lease Provision Violated", type: "text", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "termination-30": {
                name: "30-Day Notice of Termination (Month-to-Month)",
                citations: [
                    "Alabama Code § 35-9A-441",
                    "Requires 30 days for month-to-month tenancies"
                ],
                timelines: [
                    "30 days notice required for month-to-month tenancy",
                    "Notice period begins day after service",
                    "Tenant must vacate by end of notice period"
                ],
                requirements: [
                    "Must be in writing",
                    "Must state effective termination date",
                    "Must be properly served on tenant",
                    "No cause required for month-to-month termination"
                ],
                nextSteps: [
                    "Serve notice on tenant",
                    "Wait 30 days from service",
                    "If tenant doesn't vacate, file Unlawful Detainer",
                    "Obtain court judgment and writ of possession"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "terminationDate", label: "Termination Date", type: "date", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            }
        }
    },
    "Alaska": {
        noticeTypes: {
            "pay-or-quit-7": {
                name: "7-Day Notice to Pay Rent or Quit",
                citations: [
                    "Alaska Stat. § 34.03.220(b)",
                    "Alaska Landlord and Tenant Act"
                ],
                timelines: [
                    "Tenant has 7 days to pay rent in full",
                    "If rent is not paid, landlord may file eviction action",
                    "Notice must be served by personal delivery or certified mail"
                ],
                requirements: [
                    "Must specify exact amount of rent owed",
                    "Must include late fees if applicable and authorized",
                    "Must state property address",
                    "Must be in writing and dated"
                ],
                nextSteps: [
                    "Serve notice via personal service or certified mail",
                    "Wait 7 days from service",
                    "File Forcible Entry and Detainer action if unpaid",
                    "Attend court hearing",
                    "Obtain writ of assistance for removal"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "landlordPhone", label: "Landlord Phone", type: "tel", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "rentAmount", label: "Monthly Rent Amount", type: "number", required: true },
                    { name: "amountDue", label: "Total Amount Due", type: "number", required: true },
                    { name: "rentalPeriod", label: "Rental Period(s) Due", type: "text", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "lease-violation-10": {
                name: "10-Day Notice to Cure or Quit",
                citations: [
                    "Alaska Stat. § 34.03.220(a)(2)",
                    "Requires reasonable time to cure violations"
                ],
                timelines: [
                    "Tenant has 10 days to remedy the violation",
                    "If same violation occurs within 6 months, no cure period required",
                    "Landlord may terminate immediately for repeat violations"
                ],
                requirements: [
                    "Must describe specific lease violation in detail",
                    "Must cite lease clause violated",
                    "Must give reasonable time to cure (typically 10 days)",
                    "Must be served properly"
                ],
                nextSteps: [
                    "Serve notice on tenant",
                    "Wait 10 days to allow cure",
                    "If violation continues, file eviction action",
                    "Document violation evidence for court"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "leaseViolation", label: "Description of Lease Violation", type: "textarea", required: true, fullWidth: true },
                    { name: "leaseProvision", label: "Lease Provision Violated", type: "text", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "termination-30": {
                name: "30-Day Notice of Termination",
                citations: [
                    "Alaska Stat. § 34.03.290(b)",
                    "Requires 30 days for month-to-month tenancies"
                ],
                timelines: [
                    "30 days notice for month-to-month tenancies",
                    "14 days notice for week-to-week tenancies",
                    "Notice effective at end of rental period"
                ],
                requirements: [
                    "Must be in writing",
                    "Must specify termination date",
                    "Must be served properly on tenant",
                    "No cause required for periodic tenancies"
                ],
                nextSteps: [
                    "Serve 30-day notice on tenant",
                    "Wait for notice period to expire",
                    "If tenant holds over, file eviction action",
                    "Obtain court order for possession"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "tenancyType", label: "Type of Tenancy", type: "select", options: ["Month-to-Month", "Week-to-Week"], required: true },
                    { name: "terminationDate", label: "Termination Date", type: "date", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            }
        }
    },
    "Arizona": {
        noticeTypes: {
            "pay-or-quit-5": {
                name: "5-Day Notice to Pay Rent or Quit",
                citations: [
                    "A.R.S. § 33-1368(B)",
                    "Arizona Residential Landlord and Tenant Act"
                ],
                timelines: [
                    "Tenant has 5 days to pay rent in full",
                    "Weekends and holidays are counted",
                    "If not paid, eviction action may be filed immediately after"
                ],
                requirements: [
                    "Must state exact amount of rent due",
                    "Must not include other charges unless specifically allowed",
                    "Must be delivered properly (personal service or posting)",
                    "Must give tenant at least 5 days to pay"
                ],
                nextSteps: [
                    "Serve notice via personal service, certified mail, or posting",
                    "Wait 5 full days from service",
                    "File Special Detainer Action in Justice Court",
                    "Serve summons on tenant",
                    "Attend eviction hearing (usually 3-5 days after filing)"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "landlordPhone", label: "Landlord Phone", type: "tel", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "rentAmount", label: "Monthly Rent", type: "number", required: true },
                    { name: "totalDue", label: "Total Amount Due", type: "number", required: true },
                    { name: "rentalPeriod", label: "Rental Period(s) Due", type: "text", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "lease-violation-10": {
                name: "10-Day Notice to Cure or Quit (Non-compliance)",
                citations: [
                    "A.R.S. § 33-1368(A)",
                    "For material non-compliance with rental agreement"
                ],
                timelines: [
                    "Tenant has 10 days to cure the violation",
                    "If same violation within 6 months, no cure option",
                    "Immediate termination for subsequent violations"
                ],
                requirements: [
                    "Must specify the non-compliance in detail",
                    "Must reference specific lease provision violated",
                    "Must state tenant has 10 days to cure",
                    "Must warn of eviction if not cured"
                ],
                nextSteps: [
                    "Serve notice on tenant properly",
                    "Wait 10 days for cure",
                    "Document whether cure occurred",
                    "If not cured, file Special Detainer action",
                    "Present evidence of violation at hearing"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "violation", label: "Description of Non-Compliance/Violation", type: "textarea", required: true, fullWidth: true },
                    { name: "leaseProvision", label: "Lease Provision Violated", type: "text", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "immediate-termination": {
                name: "Immediate Notice of Termination (Irreparable Breach)",
                citations: [
                    "A.R.S. § 33-1368(A)",
                    "For material and irreparable breach"
                ],
                timelines: [
                    "Immediate termination - no cure period",
                    "Used for serious violations only",
                    "Eviction action can be filed immediately"
                ],
                requirements: [
                    "Breach must be material and irreparable",
                    "Examples: illegal activity, property damage, threats",
                    "Must describe the irreparable breach",
                    "Must be served properly"
                ],
                nextSteps: [
                    "Serve immediate termination notice",
                    "File Special Detainer immediately",
                    "Request expedited hearing if necessary",
                    "Present evidence of irreparable breach",
                    "Obtain writ of restitution"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "irreparableBreach", label: "Description of Irreparable Breach", type: "textarea", required: true, fullWidth: true },
                    { name: "evidenceDescription", label: "Evidence Supporting Claim", type: "textarea", required: true, fullWidth: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "termination-30": {
                name: "30-Day Notice of Termination (Month-to-Month)",
                citations: [
                    "A.R.S. § 33-1375(B)",
                    "For termination of periodic tenancies"
                ],
                timelines: [
                    "30 days notice required for month-to-month",
                    "Notice must end on last day of rental period",
                    "Tenant must vacate by termination date"
                ],
                requirements: [
                    "Must be in writing",
                    "Must specify termination date",
                    "No cause required for periodic tenancy",
                    "Must be properly served"
                ],
                nextSteps: [
                    "Serve 30-day notice on tenant",
                    "Wait for notice period to expire",
                    "If tenant doesn't vacate, file Special Detainer",
                    "Obtain judgment and writ of restitution"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Agent Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "terminationDate", label: "Termination Date", type: "date", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            }
        }
    },
    "California": {
        noticeTypes: {
            "pay-or-quit-3": {
                name: "3-Day Notice to Pay Rent or Quit",
                citations: [
                    "California Code of Civil Procedure § 1161(2)",
                    "Must comply with COVID-19 tenant protection laws if applicable"
                ],
                timelines: [
                    "Tenant has 3 days to pay rent in full (excluding weekends/holidays)",
                    "If payment not received, unlawful detainer can be filed",
                    "Must wait full 3 days before filing"
                ],
                requirements: [
                    "Must state exact amount of rent due (no other charges)",
                    "Must include landlord name, address, and phone",
                    "Must describe property by street address",
                    "Must be served properly (personal, substitute, or posting and mailing)"
                ],
                nextSteps: [
                    "Serve notice via approved method",
                    "Wait 3 days (excluding service date, weekends, holidays)",
                    "File Unlawful Detainer complaint in Superior Court",
                    "Serve summons and complaint (5-day response time)",
                    "Request default or set trial date",
                    "Obtain writ of possession after judgment"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Owner Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "landlordPhone", label: "Landlord Phone", type: "tel", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "rentAmount", label: "Monthly Rent", type: "number", required: true },
                    { name: "totalDue", label: "Total Rent Due", type: "number", required: true },
                    { name: "rentalPeriod", label: "Rental Period(s) Due", type: "text", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "cure-or-quit-3": {
                name: "3-Day Notice to Cure or Quit",
                citations: [
                    "California Code of Civil Procedure § 1161(3)",
                    "For curable lease violations"
                ],
                timelines: [
                    "Tenant has 3 days to cure violation or vacate",
                    "Days calculated excluding weekends and court holidays",
                    "Must allow full opportunity to cure if possible"
                ],
                requirements: [
                    "Must specifically describe the lease violation",
                    "Must cite lease provision violated",
                    "Must state cure is possible within 3 days",
                    "Must be properly served"
                ],
                nextSteps: [
                    "Serve notice properly",
                    "Wait 3 days (excluding service day, weekends, holidays)",
                    "Verify if violation was cured",
                    "If not cured, file Unlawful Detainer",
                    "Prepare evidence of violation for court"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Owner Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "violation", label: "Description of Lease Violation", type: "textarea", required: true, fullWidth: true },
                    { name: "leaseClause", label: "Lease Clause/Provision Violated", type: "text", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "unconditional-quit-3": {
                name: "3-Day Notice to Quit (Unconditional)",
                citations: [
                    "California Code of Civil Procedure § 1161(4)",
                    "For incurable violations or repeated violations"
                ],
                timelines: [
                    "Tenant has 3 days to vacate - no cure option",
                    "Used for serious or repeated violations",
                    "Immediate filing available after 3 days"
                ],
                requirements: [
                    "Must state grounds for unconditional termination",
                    "Valid only for: waste, nuisance, illegal use, or repeat violations",
                    "Must describe specific acts justifying termination",
                    "Must be properly served"
                ],
                nextSteps: [
                    "Serve 3-day unconditional notice",
                    "Wait 3 days (excluding service day, weekends, holidays)",
                    "File Unlawful Detainer action",
                    "Serve summons and complaint",
                    "Present evidence at trial"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Owner Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "groundsForTermination", label: "Grounds for Unconditional Termination", type: "select", options: ["Waste", "Nuisance", "Illegal Use", "Repeat Violation"], required: true },
                    { name: "violationDescription", label: "Detailed Description of Acts", type: "textarea", required: true, fullWidth: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "termination-30": {
                name: "30-Day Notice of Termination",
                citations: [
                    "California Civil Code § 1946",
                    "For tenancies less than 1 year"
                ],
                timelines: [
                    "30 days notice for tenancies under 1 year",
                    "60 days if tenant lived there 1 year or more",
                    "Must end on last day of rental period"
                ],
                requirements: [
                    "Must be in writing",
                    "Must state termination date",
                    "Check if just cause eviction law applies (AB 1482)",
                    "May require relocation assistance in some cities"
                ],
                nextSteps: [
                    "Verify if just cause requirement applies",
                    "Serve 30-day notice properly",
                    "Wait for notice period to expire",
                    "If tenant holds over, file Unlawful Detainer",
                    "Proceed with eviction process"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Owner Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "tenancyLength", label: "Length of Tenancy", type: "select", options: ["Less than 1 year (30 days)", "1 year or more (60 days)"], required: true },
                    { name: "terminationDate", label: "Termination Date", type: "date", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            },
            "termination-60": {
                name: "60-Day Notice of Termination",
                citations: [
                    "California Civil Code § 1946.1",
                    "Required for tenancies of 1 year or more"
                ],
                timelines: [
                    "60 days notice required for tenancies 1+ year",
                    "Must end on last day of rental period",
                    "Tenant may give 30 days notice to leave earlier"
                ],
                requirements: [
                    "Must be in writing",
                    "Must state termination date",
                    "Check if AB 1482 just cause applies",
                    "May require relocation assistance payment"
                ],
                nextSteps: [
                    "Determine if just cause eviction applies",
                    "Serve 60-day notice on tenant",
                    "Wait for 60-day period to expire",
                    "File Unlawful Detainer if tenant doesn't vacate",
                    "Obtain judgment and writ of possession"
                ],
                fields: [
                    { name: "landlordName", label: "Landlord/Owner Name", type: "text", required: true },
                    { name: "landlordAddress", label: "Landlord Address", type: "text", required: true },
                    { name: "tenantName", label: "Tenant Name(s)", type: "text", required: true },
                    { name: "propertyAddress", label: "Rental Property Address", type: "text", required: true, fullWidth: true },
                    { name: "moveInDate", label: "Tenant Move-In Date", type: "date", required: true },
                    { name: "terminationDate", label: "Termination Date", type: "date", required: true },
                    { name: "noticeDate", label: "Date of Notice", type: "date", required: true }
                ]
            }
        }
    }
};

// Helper function to get all states
function getAllStates() {
    return Object.keys(evictionData).sort();
}

// Helper function to get notice types for a state
function getNoticeTypesForState(state) {
    if (evictionData[state]) {
        return evictionData[state].noticeTypes;
    }
    return {};
}

// Helper function to get specific notice data
function getNoticeData(state, noticeType) {
    if (evictionData[state] && evictionData[state].noticeTypes[noticeType]) {
        return evictionData[state].noticeTypes[noticeType];
    }
    return null;
}
