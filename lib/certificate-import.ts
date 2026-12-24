"use client";
import { deriveCertificateDraft } from "./certificate-draft";

const MAX_PAGES = 10;
const MAX_BYTES = 4 * 1024 * 1024;

function toJpeg(canvas: HTMLCanvasElement, name: string): Promise<File> {
  return new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>blob?resolve(new File([blob],name,{type:"image/jpeg"})):reject(new Error("Could not render certificate page.")),"image/jpeg",0.88);
  });
}

/** PDF and OCR leave the browser only as the owner's chosen upload; processing is local. */
export async function prepareCertificate(file: File, progress: (message:string)=>void) {
  if (file.size > MAX_BYTES) throw new Error("Maximum PDF size is 4 MB. Compress the PDF first.");
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  const task=pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false});
  const document=await task.promise;
  const files:File[]=[]; const texts:string[]=[]; const warnings:string[]=[];
  const limit=Math.min(document.numPages,MAX_PAGES);
  let ocrWorker: Awaited<ReturnType<typeof import("tesseract.js").createWorker>> | undefined;
  try {
    for (let n=1;n<=limit;n++) {
      progress(`Reading page ${n} of ${limit}…`);
      const page=await document.getPage(n);
      const original=page.getViewport({scale:1});
      const viewport=page.getViewport({scale:Math.min(2.5,1800/Math.max(original.width,original.height))});
      const canvas=window.document.createElement("canvas");
      canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
      const context=canvas.getContext("2d");
      if(!context)throw new Error("Cannot create a preview in this browser.");
      await page.render({canvasContext:context,viewport}).promise;
      const textContent=await page.getTextContent();
      let text="";let prevY: number|undefined;
      for(const item of textContent.items){
        if(!("str" in item))continue;
        const y=item.transform[5];
        if(prevY!==undefined && Math.abs(prevY-y)>3)text+="\n";
        text+=item.str+(item.hasEOL?"\n":" ");prevY=y;
      }
      if(text.replace(/\W/g,"").length<45){
        progress(`Reading scanned certificate page ${n} using OCR…`);
        try {
          const {createWorker}=await import("tesseract.js");
          ocrWorker ||= await createWorker("eng");
          const result=await ocrWorker.recognize(canvas);
          text=result.data.text;
        } catch {
          warnings.push(`Page ${n} could not be read automatically. Enter missing details in the form.`);
        }
      }
      texts.push(text);
      files.push(await toJpeg(canvas,`certificate-page-${n}.jpg`));
      canvas.width=0;canvas.height=0;page.cleanup();
    }
    if(document.numPages>limit) warnings.push(`The first ${limit} pages are prepared for public preview. All pages remain in the private PDF.`);
    if(!texts.join("").trim())warnings.push("No text could be extracted; please fill in the title and details manually.");
    return { ...deriveCertificateDraft(texts.join("\n"),file.name), previews:files, warnings };
  } finally {
    if(ocrWorker) await ocrWorker.terminate().catch(()=>{});
    await document.destroy();
  }
}
