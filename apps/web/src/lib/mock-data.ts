import type { Listing, Notification } from "@pubshare/contracts";

const now = new Date().toISOString();

export const demoListings: Listing[] = [
  {
    id: "0f7b71b7-4a39-4aa5-9fe1-bf4255aaf101",
    posterId: "181e8d2f-39df-4ad7-9454-c470f69e2b95",
    title: "Systematic Review on AI Triage in Emergency Medicine",
    summary: "Remote-first project seeking a motivated medical student for screening and methods support.",
    description:
      "Join a supervisor-led review focused on AI triage tools in UK emergency departments. Ideal for students with strong literature review discipline.",
    specialty: "Emergency Medicine",
    projectType: "Systematic Review",
    authorRole: "Second author",
    locationMode: "remote",
    posterType: "doctor",
    status: "open",
    closesAt: null,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "77e80ea0-d14f-4e5d-b6d4-e8d915130102",
    posterId: "181e8d2f-39df-4ad7-9454-c470f69e2b95",
    title: "Case Series Collaboration in Paediatric Respiratory Medicine",
    summary: "On-site role for a collaborator to help with ethics-ready retrospective analysis and manuscript drafting.",
    description:
      "This project is suited to students interested in paediatrics who want supervised exposure to data extraction and manuscript preparation.",
    specialty: "Paediatrics",
    projectType: "Case Series",
    authorRole: "Joint first author",
    locationMode: "on-site",
    posterType: "doctor",
    status: "open",
    closesAt: null,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "b86944ca-bfa4-4897-9f0c-1cf2b1c10103",
    posterId: "0fe88d2f-39df-4ad7-9454-c470f69e2b95",
    title: "Cardiology Audit Transfer Opportunity",
    summary: "A time-sensitive takeover listing for a cardiology audit with existing supervisor engagement.",
    description:
      "Suitable for students looking to step into an active quality improvement project with a clearly defined role and deliverable timeline.",
    specialty: "Cardiology",
    projectType: "Audit",
    authorRole: "Third author",
    locationMode: "hybrid",
    posterType: "student",
    status: "open",
    closesAt: null,
    createdAt: now,
    updatedAt: now
  }
];

export const demoNotifications: Notification[] = [
  {
    id: "7d50ecbd-3cd3-49e2-81d5-40e9cba50100",
    userId: "181e8d2f-39df-4ad7-9454-c470f69e2b95",
    title: "New application received",
    body: "A new student applied to your emergency medicine review listing.",
    readAt: null,
    createdAt: now
  },
  {
    id: "7d50ecbd-3cd3-49e2-81d5-40e9cba50101",
    userId: "181e8d2f-39df-4ad7-9454-c470f69e2b95",
    title: "Listing closing soon",
    body: "Your cardiology audit transfer listing closes in 48 hours.",
    readAt: null,
    createdAt: now
  }
];

