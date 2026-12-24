export interface CertificateDraft {
  title: string;
  issuer: string;
  issueDate: string;
  category: string;
  credentialId: string;
  paperTitle?: string;
  subtitle?: string;
  description: string;
}

const datePattern = /\b(?:\d{1,2}[./-]\d{1,2}[./-]\d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}(?:st|nd|rd|th)?(?:\s*[–-]\s*\d{1,2}(?:st|nd|rd|th)?)?\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4})\b/i;

function afterLabel(lines: string[], label: RegExp): string {
  for (let i=0;i<lines.length;i++) {
    if (!label.test(lines[i])) continue;
    const remainder = lines[i].replace(label,"").replace(/^\s*[:–-]\s*/,"").trim();
    if (remainder) return remainder;
    if (lines[i+1]) return lines[i+1].trim();
  }
  return "";
}

export function deriveCertificateDraft(text: string, filename: string): CertificateDraft {
  const lines = text.split(/\r?\n/).map(x=>x.replace(/\s+/g," ").trim()).filter(Boolean);
  const joined = lines.join("\n");
  const research = /(?:conference|oral presentation|research paper|paper\s*id)/i.test(joined);
  const openSource = /(?:open.source|girl\s*script|gs\s*soc)/i.test(joined);
  const category = research ? "Research Conference" : openSource ? "Open Source" : /hackathon/i.test(joined) ? "Hackathon" : /assessment|course|certification|specialization|training/i.test(joined) ? "Professional Certification" : "Other";
  const fileTitle = filename.replace(/\.pdf$/i,"").replace(/[_-]+/g," ").trim() || "New certificate";
  const course = afterLabel(lines,/^(?:Assessment\s*\/\s*Course Name|Course Name|Assessment Name|Certification Name|Program Name|Programme Name)\b/i);
  const cleared = joined.match(/(?:successfully\s+(?:cleared|completed)\s+(?:the\s+)?(?:assessment|course|training)(?:\s+on|\s+in)?[^\n]*\n)([^\n]+)/i)?.[1];
  const conference = joined.match(/(?:\d+(?:st|nd|rd|th)\s+)?International\s+Conference\s+on\s+[^\n]*(?:\n[^\n]*(?:\([A-Z]{2,}\b[^)]*\)|\b20\d\d\b))?/i)?.[0]?.replace(/\n/g," ");
  const paperTitle = joined.match(/(?:research paper\s+entitled|paper\s+entitled|paper title\s*:)\s*[“"']([^”"']+)[”"']/i)?.[1]?.replace(/\n/g," ");
  const title = (research && conference ? conference : course || cleared || fileTitle).slice(0,220).trim();
  let issuer = afterLabel(lines,/^(?:Issued by|Issuer|Awarded by|Organized by|Organised by)\b/i);
  if (/Future\s*Skills\s*Prime|\bFSP\/\d{4}\//i.test(joined)) issuer = "FutureSkills Prime · nasscom";
  else if (/Girl\s*Script\s*Summer\s*of\s*Code|\bGSSoC\b/i.test(joined)) issuer = "GirlScript Foundation";
  else if (/MANIT|Maulana Azad National Institute of Technology/i.test(joined) && research) issuer = "MANIT Bhopal";
  const labelDate=afterLabel(lines,/^(?:Date of Issue|Issue Date|Issued on|Date Issued)\b/i);
  const issueDate = (labelDate.match(datePattern)?.[0] || joined.match(datePattern)?.[0] || "").trim();
  const idLabel=afterLabel(lines,/^(?:Certification ID|Certificate ID|Credential ID|Paper ID)\b/i);
  const idMatch=joined.match(/\b(?:Certification ID|Certificate ID|Credential ID|Paper ID)\s*[:#]?\s*([A-Za-z0-9][A-Za-z0-9/_.-]{1,80})\b/i)?.[1];
  const credentialId = (idMatch || idLabel.match(/^[A-Za-z0-9][A-Za-z0-9/_.-]{1,80}/)?.[0] || "").trim();
  const level = joined.match(/(?:^|\n)Category\s*[:]?\s*(Gold|Silver|Bronze)\b/i)?.[1] || "";
  const score = joined.match(/\bTotal\s+100\s+(\d{1,3}(?:\.\d+)?)\s+(\d{1,3}(?:\.\d+)?)\b/i)?.[2];
  const subtitle = [level ? `${level} Certification` : "",score && Number(score)<=100 ? `${Number(score)}% Assessment Score` : ""].filter(Boolean).join(" · ");
  const description = research ? (paperTitle ? `Presented “${paperTitle}”.` : "") : (course || cleared ? `Completed the ${title} assessment or course as recorded on the certificate.` : "");
  return {title,issuer:issuer.slice(0,160),issueDate,category,credentialId,paperTitle,subtitle,description:[description,subtitle].filter(Boolean).join(" ")};
}
