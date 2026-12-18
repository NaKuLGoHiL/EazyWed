import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";
import { asDate, asDateTime, exportXlsxEndpoint } from "../endpoints/exportXlsx";
import { CANDIDATE_STATUS, DIET, EDUCATION, GENDERS, MARITAL, labelOf } from "./candidateOptions";

/**
 * Client profiles for matchmaking. Admin-only: holds sensitive personal data.
 */
export const Candidates: CollectionConfig = {
  slug: "candidates",
  labels: { singular: "Candidate", plural: "Candidates" },
  admin: {
    useAsTitle: "fullName",
    defaultColumns: ["fullName", "gender", "dateOfBirth", "community", "city", "status"],
    group: "Matchmaking",
    description: "Profiles of clients looking for a match. Use the Match finder to shortlist suitable partners.",
    listSearchableFields: ["fullName", "community", "city", "occupation"],
    hidden: ({ user }) => (user as { role?: string } | null)?.role !== "admin",
    components: { beforeListTable: [{ path: "/payload/components/ExportButton", clientProps: { collectionSlug: "candidates" } }] },
  },
  defaultSort: "-createdAt",
  endpoints: [
    exportXlsxEndpoint("candidates", "Candidates", [
      { header: "Added", value: (d) => asDateTime(d.createdAt) },
      { header: "Name", width: 24, value: (d) => d.fullName },
      { header: "Status", value: (d) => labelOf(CANDIDATE_STATUS, d.status as string) },
      { header: "Gender", value: (d) => labelOf(GENDERS, d.gender as string) },
      { header: "Date of birth", value: (d) => asDate(d.dateOfBirth) },
      { header: "Marital status", value: (d) => labelOf(MARITAL, d.maritalStatus as string) },
      { header: "Height", value: (d) => d.height },
      { header: "Religion", value: (d) => d.religion },
      { header: "Community", width: 22, value: (d) => d.community },
      { header: "Mother tongue", value: (d) => d.motherTongue },
      { header: "City", value: (d) => d.city },
      { header: "Country", value: (d) => d.country },
      { header: "Education level", value: (d) => labelOf(EDUCATION, d.educationLevel as string) },
      { header: "Education", width: 22, value: (d) => d.education },
      { header: "Occupation", width: 22, value: (d) => d.occupation },
      { header: "Annual income", value: (d) => d.income },
      { header: "Diet", value: (d) => labelOf(DIET, d.diet as string) },
      { header: "Phone", value: (d) => d.phone },
      { header: "Family contact", width: 22, value: (d) => d.contactName },
      { header: "Family contact phone", value: (d) => d.contactPhone },
      { header: "Notes", width: 40, value: (d) => d.notes },
    ]),
  ],
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        const first = data.firstName ?? originalDoc?.firstName;
        const last = data.lastName ?? originalDoc?.lastName;
        return { ...data, fullName: [first, last].filter(Boolean).join(" ") };
      },
    ],
  },
  fields: [
    { name: "fullName", type: "text", admin: { hidden: true } },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "active",
      options: CANDIDATE_STATUS,
      admin: { position: "sidebar", components: { Cell: "/payload/components/StatusCell" } },
    },
    {
      name: "contactActions",
      type: "ui",
      admin: { position: "sidebar", components: { Field: "/payload/components/LeadContactActions" } },
    },
    {
      name: "findMatches",
      type: "ui",
      admin: { position: "sidebar", components: { Field: "/payload/components/FindMatchesButton" } },
    },
    {
      name: "registration",
      type: "relationship",
      relationTo: "registrations",
      admin: { position: "sidebar", description: "The website registration this profile came from, if any." },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Profile",
          fields: [
            {
              type: "row",
              fields: [
                { name: "firstName", type: "text", required: true },
                { name: "lastName", type: "text", required: true },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "gender", type: "select", required: true, options: GENDERS },
                {
                  name: "dateOfBirth",
                  type: "date",
                  required: true,
                  admin: { date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } },
                },
                { name: "maritalStatus", type: "select", required: true, options: MARITAL },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "height", type: "text", admin: { description: "e.g. 5 ft 4 in" } },
                { name: "diet", type: "select", options: DIET },
                { name: "motherTongue", type: "text" },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "religion", type: "text" },
                { name: "community", type: "text", admin: { description: "Caste / community, e.g. Gujarati Jain" } },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "city", type: "text" },
                { name: "country", type: "text", defaultValue: "India" },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "educationLevel", type: "select", options: EDUCATION },
                { name: "education", label: "Education details", type: "text" },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "occupation", type: "text" },
                { name: "income", label: "Annual income", type: "text", admin: { description: "As told by the family." } },
              ],
            },
            { name: "about", type: "textarea" },
            {
              type: "row",
              fields: [
                { name: "phone", type: "text" },
                { name: "contactName", label: "Family contact", type: "text" },
                { name: "contactPhone", label: "Family contact phone", type: "text" },
              ],
            },
            { name: "photos", type: "upload", relationTo: "candidate-files", hasMany: true },
            { name: "biodata", label: "Biodata (PDF or image)", type: "upload", relationTo: "candidate-files" },
          ],
        },
        {
          label: "Partner preferences",
          description: "Used by the Match finder to pre-fill its filters and score suggestions.",
          fields: [
            {
              name: "prefs",
              label: false,
              type: "group",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "ageMin", label: "Age from", type: "number", min: 18, max: 80 },
                    { name: "ageMax", label: "Age to", type: "number", min: 18, max: 80 },
                  ],
                },
                { name: "maritalStatus", label: "Marital status (any of)", type: "select", hasMany: true, options: MARITAL },
                {
                  type: "row",
                  fields: [
                    {
                      name: "communities",
                      type: "text",
                      admin: { description: "Comma-separated, e.g. Jain, Gujarati. Leave empty for any." },
                    },
                    { name: "cities", type: "text", admin: { description: "Comma-separated. Leave empty for any." } },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    { name: "minEducation", label: "Education at least", type: "select", options: EDUCATION },
                    { name: "diet", label: "Diet (any of)", type: "select", hasMany: true, options: DIET },
                  ],
                },
                { name: "notes", label: "Other wishes", type: "textarea" },
              ],
            },
          ],
        },
        {
          label: "Shortlist & notes",
          fields: [
            {
              name: "shortlist",
              type: "relationship",
              relationTo: "candidates",
              hasMany: true,
              admin: { description: "Partners shortlisted for this candidate (add them from the Match finder)." },
            },
            { name: "notes", type: "textarea", admin: { description: "Internal notes — never shown to the client." } },
          ],
        },
      ],
    },
  ],
};
