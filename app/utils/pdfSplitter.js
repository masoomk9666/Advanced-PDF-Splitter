import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export class PDFSplitter {
  static async getPageCount(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async function() {
        try {
          const pdfDoc = await PDFDocument.load(reader.result);
          resolve(pdfDoc.getPageCount());
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  }

  static async splitPDF(file, settings, onProgress) {
    try {
      const { splitRanges, outputPrefix } = settings;
      
      // Read the PDF
      const arrayBuffer = await this.readFileAsArrayBuffer(file);
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      
      const results = [];
      
      // Process each split range
      for (let i = 0; i < splitRanges.length; i++) {
        const [from, to] = splitRanges[i];
        
        // Update progress
        if (onProgress) {
          onProgress(Math.round(((i) / splitRanges.length) * 100));
        }
        
        // Create new PDF for this range
        const newPdf = await PDFDocument.create();
        
        // Copy pages
        const pageIndices = Array.from({ length: to - from + 1 }, (_, j) => from - 1 + j);
        const copiedPages = await newPdf.copyPages(pdfDoc, pageIndices);
        copiedPages.forEach(page => newPdf.addPage(page));
        
        // Save the new PDF
        const newPdfBytes = await newPdf.save();
        
        // Generate filename
        let filename;
        if (splitRanges.length === 1) {
          filename = `${outputPrefix}.pdf`;
        } else if (from === to) {
          filename = `${outputPrefix}-${from}.pdf`;
        } else {
          filename = `${outputPrefix}-${from}-${to}.pdf`;
        }
        
        // Create blob and save
        const blob = new Blob([newPdfBytes], { type: 'application/pdf' });
        saveAs(blob, filename);
        
        results.push({
          filename,
          pages: `${from}-${to}`,
          size: blob.size
        });
      }
      
      // Final progress
      if (onProgress) {
        onProgress(100);
      }
      
      return results;
    } catch (error) {
      console.error('Error splitting PDF:', error);
      throw error;
    }
  }

  static readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  }

  static formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}