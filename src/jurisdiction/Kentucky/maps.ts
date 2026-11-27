/*!
 * @licstart The following is the entire license notice for the JavaScript code in this file.
 * Copyright (C) 2023-2026 Sasha Lišková and Stephanie Beckon
 *
 * This file is part of Transpapers.
 *
 * Transpapers is free software: you can redistribute it and/or modify it under
 * the terms of the GNU General Public License as published by the Free Software
 * Foundation, either version 3 of the License, or (at your option) any later
 * version.
 *
 * Transpapers is distributed in the hope that it will be useful, but WITHOUT
 * ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
 * FOR A PARTICULAR PURPOSE. See the GNU General Public License for more
 * details.
 *
 * You should have received a copy of the GNU General Public License along with
 * Transpapers. If not, see <https://www.gnu.org/licenses/>.
 * @licend The above is the entire license notice for the JavaScript code in this file.
 */

import {
  formatDate,
  fullName,
  isMinor,
  representativeName,
  ContactFormat as cf,
  formatContactInfo,
  abbreviateJurisdiction,
  yearNoLeadDigit,
  phoneAreaCode,
  phoneStart,
  phoneEnd,
} from "../../lib/util";

import { /*GenderMarker,*/ DateFormatPart as DATE } from "../../types/types";
import { Formfill } from "../../types/formfill";

// Maps appear in the order they will be collated.
// State forms come first, in the order they should be filed;
// then county specific forms which are listed in alphabetical order based on county name
// then state documents (which need no map information);

/*!
 * Cover Sheet for Filing Civil Actions (Virginia form CC-1416) (All)
 * Updated 10/2026.
 * @type {Formfill[]}
 */
export const KYCoverSheetMap: Formfill[] = [
  (applicant) => ({
    fieldName: "3",
    value: applicant.residentLocalityName,
  }),
  (applicant) => ({
    text: fullName(applicant.legalName),
    fieldName: "5",
  }),
  (applicant) => ({
    fieldName: "6",
    choice: (() => {
      switch (isMinor(applicant)) {
        case true:
          return applicant.parentsAreOkay ? "1" : undefined;
        case false:
          return "4";
      }
    })(),
  }),
  (applicant) => ({
    text: isMinor(applicant) && applicant.parentsAreOkay 
      ? fullName(representativeName(applicant)) : "",
    fieldName: "7",
  }),
  (applicant) => ({
    text: fullName(applicant.legalName),
    fieldName: "11",
  }),
  (applicant) => ({
    text: fullName(applicant.chosenName),
    fieldName: "12",
  }),
  (applicant) => ({
    text: formatDate(applicant.birthdate, {
      format: [DATE.MONTH, DATE.DAY, DATE.YEAR],
      separator: "/",
    }),
    fieldName: "13",
  }),
  (applicant) => ({
    text: `${applicant.birthCity ?? ""}, ${applicant.birthCounty ?? ""} county, ${abbreviateJurisdiction(applicant.birthJurisdictionName ?? "") ?? ""}`,
    fieldName: "14",
  }),
  (applicant) => ({
    text: formatContactInfo(applicant, cf.ResidentFullAddress),
    fieldName: "15",
  }),
  (applicant) => ({
    text: applicant.reasonForNameChange,
    fieldName: "16",
  }),
  () => ({
    text: formatDate(new Date().toLocaleDateString(), {
      format: [DATE.MONTH, DATE.DAY],
      separator: "/",
    }),
    fieldName: "22",
  }),
  () => ({
    text: yearNoLeadDigit(),
    fieldName: "23",
  }),
  (applicant) => ({
    text: isMinor(applicant) ? "" : phoneAreaCode(applicant.phone),
    fieldName: "11",
  }),
  (applicant) => ({
    text: isMinor(applicant) ? "" : `${phoneStart(applicant.phone)}-${phoneEnd(applicant.phone)}`,
    fieldName: "25",
  }),
];