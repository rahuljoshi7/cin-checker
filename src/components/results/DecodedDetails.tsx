
import {
  Building2,
  MapPin,
  CalendarDays,
  Hash,
  BriefcaseBusiness,
  ListChecks,
} from "lucide-react";

import type { CINDecodedData } from "../../types/decoding.types";

interface DecodedDetailsProps {
  data: CINDecodedData;
}

function DecodedDetails({ data }: DecodedDetailsProps) {
  const details = [
    {
      label: "Industry Code",
      value: data.industryCode,
      description: "Five-digit NIC code",
      icon: Hash,
    },
    {
      label: "State Code",
      value: data.stateCode,
      description: "Registered ROC jurisdiction code",
      icon: MapPin,
    },
    {
      label: "Incorporation Year",
      value: data.incorporationYear.toString(),
      description: "Year of incorporation",
      icon: CalendarDays,
    },
    {
      label: "Company Type",
      value: data.companyTypeCode,
      description: "Company classification code",
      icon: BriefcaseBusiness,
    },
    {
      label: "Registration Number",
      value: data.registrationNumber,
      description: "ROC registration sequence",
      icon: Building2,
    },
  ];

  return (
    <section className="mt-5 border-t border-slate-100 pt-5">
      <div className="mb-4 flex items-center gap-2">
        <ListChecks size={19} className="text-blue-600" />

        <h5 className="text-sm font-bold text-slate-900">
          Decoded CIN Details
        </h5>
      </div>

      {/* Listing Status */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 p-4">
        <div>
          <p className="text-xs font-medium text-blue-700">
            Listing Indicator
          </p>

          <p className="mt-1 text-sm font-semibold text-slate-900">
            {data.listingIndicator}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
            data.listingStatus === "LISTED"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-slate-200 text-slate-700"
          }`}
        >
          {data.listingStatus}
        </span>
      </div>

      {/* Decoded Fields */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {details.map((detail) => {
          const Icon = detail.icon;

          return (
            <div
              key={detail.label}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center gap-2">
                <Icon size={16} className="text-slate-400" />

                <p className="text-xs font-medium text-slate-500">
                  {detail.label}
                </p>
              </div>

              <p className="mt-2 break-all text-lg font-bold text-slate-900">
                {detail.value}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {detail.description}
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        Decoded values are extracted from the CIN structure.
        They do not independently confirm the company's current
        MCA registration or reference-code allocation.
      </p>
    </section>
  );
}

export default DecodedDetails;
