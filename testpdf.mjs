import PDFMerger from 'pdf-merger-js';

var merger = new PDFMerger();

(async () => {
  await merger.add('ID card.pdf');  //merge all pages. parameter is the path to file and filename.
  await merger.add('sem 7.pdf', 2); // merge only page 2
  //merge pages 3 to 5 (3,4,5)

  // Set metadata

  await merger.save('merged.pdf'); //save under given name and reset the internal document
  
  // Export the merged PDF as a nodejs Buffer
  // const mergedPdfBuffer = await merger.saveAsBuffer();
  // fs.writeSync('merged.pdf', mergedPdfBuffer);
})();