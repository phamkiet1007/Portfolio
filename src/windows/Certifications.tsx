import { WindowControls } from "#components";
import { certifications } from "#constants/certifications";
import WindowWrapper from "#hoc/WindowWrapper";
import { ArrowUpRight, Award } from "lucide-react";

const dateFormat = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
});

const newestFirst = [...certifications].sort((a, b) => b.issuedOn.localeCompare(a.issuedOn));

const Certifications = () => (
    <>
        <div id="window-header">
            <WindowControls target="certifications" />
            <h2 className="flex-1 text-center text-sm font-bold">Certifications</h2>
        </div>

        <ul className="grid max-h-[68dvh] grid-cols-1 gap-4 overflow-y-auto p-5 sm:grid-cols-2">
            {newestFirst.map((certificate) => {
                const primaryUrl = certificate.pdfUrl ?? certificate.verificationUrl;

                return (
                    <li key={certificate.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                        <a
                            href={primaryUrl}
                            target={primaryUrl ? "_blank" : undefined}
                            rel={primaryUrl ? "noopener noreferrer" : undefined}
                            className="block [&:any-link:hover]:bg-gray-50"
                        >
                            <div className="grid aspect-4/3 place-items-center overflow-hidden border-b border-gray-200 bg-gray-50">
                                {certificate.thumbnailUrl ? (
                                    <img src={certificate.thumbnailUrl} alt="" className="block size-full object-contain" />
                                ) : (
                                    <Award className="size-10 text-gray-400" aria-hidden="true" />
                                )}
                            </div>

                            <div className="space-y-2 p-4">
                                <p className="text-xs font-medium text-gray-600">
                                    {certificate.issuer}{certificate.code && ` · ${certificate.code}`}
                                </p>
                                <h3 className="text-base font-semibold leading-snug">{certificate.title}</h3>
                                <p className="text-xs leading-relaxed text-gray-600">
                                    Issued <time dateTime={certificate.issuedOn}>{dateFormat.format(new Date(certificate.issuedOn))}</time>
                                    {certificate.expiresOn && (
                                        <> · Expires <time dateTime={certificate.expiresOn}>{dateFormat.format(new Date(certificate.expiresOn))}</time></>
                                    )}
                                </p>
                                {primaryUrl && (
                                    <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 underline">
                                        {certificate.pdfUrl ? "View certificate" : "Verify credential"}
                                        <ArrowUpRight size={15} aria-hidden="true" />
                                    </span>
                                )}
                            </div>
                        </a>

                        {certificate.pdfUrl && certificate.verificationUrl && (
                            <a
                                href={certificate.verificationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 border-t border-gray-200 px-4 py-3 text-sm font-medium text-blue-700 underline hover:bg-gray-50"
                            >
                                Verify credential <ArrowUpRight size={15} aria-hidden="true" />
                            </a>
                        )}
                    </li>
                );
            })}
        </ul>
    </>
);

export default WindowWrapper(Certifications, "certifications");
