type Certification = {
    id: string;
    title: string;
    issuer: string;
    code?: string;
    issuedOn: string;
    expiresOn?: string;
    thumbnailUrl?: string;
    pdfUrl?: string;
    verificationUrl?: string;
};

export const certifications: Certification[] = [
    {
        id: "ccar-f",
        title: "Claude Certified Architect – Foundations",
        issuer: "Anthropic",
        code: "CCAR-F",
        issuedOn: "2026-12-11",
        expiresOn: "2027-12-11",
        thumbnailUrl: "/files/certifications/ccar-f.webp",
        pdfUrl: "/files/certifications/ccar-f.pdf",
        verificationUrl: "https://www.credly.com/badges/b8cd76ba-e9cf-4f44-8c48-c47a4a33f574",
    },
];
