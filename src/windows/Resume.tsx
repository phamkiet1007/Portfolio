import { useState } from "react";
import { WindowControls } from "#components";
import { resumeFile } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import { Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
).toString();

const Resume = () => {
    const [pageCount, setPageCount] = useState(0);

    return (
        <>
            <div id="window-header">
                <WindowControls target="resume" />
                <h2>{resumeFile.name}</h2>
                <a href={resumeFile.url} download={resumeFile.name} aria-label="Download resume">
                    <Download className="icon" />
                </a>
            </div>

            <div className="max-h-[72vh] overflow-auto bg-gray-100">
                <Document
                    file={resumeFile.url}
                    onLoadSuccess={({ numPages }) => setPageCount(numPages)}
                    className="space-y-2 p-2"
                >
                    {Array.from({ length: pageCount }, (_, index) => (
                        <Page key={index + 1} pageNumber={index + 1} width={500} />
                    ))}
                </Document>
            </div>
        </>
    );
};

export default WindowWrapper(Resume, "resume");
