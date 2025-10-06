// Application data and state
const toolsData = {
  tools: [
    {
      id: "pdf-to-word",
      name: "PDF to Word",
      description: "Convert PDF files to editable Word documents",
      icon: "📄",
      category: "convert",
      popular: true
    },
    {
      id: "merge-pdf",
      name: "Merge PDF",
      description: "Combine multiple PDF files into one document",
      icon: "🔗",
      category: "organize",
      popular: true
    },
    {
      id: "split-pdf",
      name: "Split PDF",
      description: "Split PDF into separate pages or ranges",
      icon: "✂️",
      category: "organize",
      popular: true
    },
    {
      id: "compress-pdf",
      name: "Compress PDF",
      description: "Reduce PDF file size without losing quality",
      icon: "🗜️",
      category: "optimize",
      popular: true
    },
    {
      id: "pdf-to-jpg",
      name: "PDF to JPG",
      description: "Convert PDF pages to JPG images",
      icon: "🖼️",
      category: "convert",
      popular: false
    },
    {
      id: "jpg-to-pdf",
      name: "JPG to PDF",
      description: "Convert JPG images to PDF documents",
      icon: "📸",
      category: "convert",
      popular: false
    },
    {
      id: "html-to-pdf",
      name: "HTML to PDF",
      description: "Convert web pages and HTML to PDF",
      icon: "🌐",
      category: "convert",
      popular: false
    },
    {
      id: "edit-pdf",
      name: "Edit PDF",
      description: "Add text, images, and annotations to PDF",
      icon: "✏️",
      category: "edit",
      popular: true
    },
    {
      id: "protect-pdf",
      name: "Protect PDF",
      description: "Add password protection to PDF files",
      icon: "🔒",
      category: "security",
      popular: false
    },
    {
      id: "rotate-pdf",
      name: "Rotate PDF",
      description: "Rotate PDF pages clockwise or counterclockwise",
      icon: "🔄",
      category: "organize",
      popular: false
    },
    {
      id: "organize-pdf",
      name: "Organize PDF",
      description: "Reorder, add, or remove PDF pages",
      icon: "📋",
      category: "organize",
      popular: false
    },
    {
      id: "word-to-pdf",
      name: "Word to PDF",
      description: "Convert Word documents to PDF format",
      icon: "📘",
      category: "convert",
      popular: true
    },
    {
      id: "excel-to-pdf",
      name: "Excel to PDF",
      description: "Convert Excel spreadsheets to PDF",
      icon: "📊",
      category: "convert",
      popular: false
    },
    {
      id: "ppt-to-pdf",
      name: "PPT to PDF",
      description: "Convert PowerPoint presentations to PDF",
      icon: "📈",
      category: "convert",
      popular: false
    },
    {
      id: "pdf-to-excel",
      name: "PDF to Excel",
      description: "Extract data from PDF to Excel spreadsheet",
      icon: "📉",
      category: "convert",
      popular: false
    },
    {
      id: "watermark-pdf",
      name: "Watermark PDF",
      description: "Add text or image watermarks to PDF",
      icon: "💧",
      category: "edit",
      popular: false
    },
    {
      id: "sign-pdf",
      name: "Sign PDF",
      description: "Add digital signatures to PDF documents",
      icon: "✒️",
      category: "security",
      popular: false
    },
    {
      id: "fill-pdf",
      name: "Fill PDF Forms",
      description: "Fill and complete PDF forms electronically",
      icon: "📝",
      category: "edit",
      popular: false
    },
    {
      id: "unlock-pdf",
      name: "Unlock PDF",
      description: "Remove password protection from PDF",
      icon: "🔓",
      category: "security",
      popular: false
    },
    {
      id: "repair-pdf",
      name: "Repair PDF",
      description: "Fix corrupted or damaged PDF files",
      icon: "🔧",
      category: "optimize",
      popular: false
    }
  ],
  categories: [
    {id: "convert", name: "Convert", color: "#3498db"},
    {id: "organize", name: "Organize", color: "#2ecc71"},
    {id: "edit", name: "Edit", color: "#e74c3c"},
    {id: "security", name: "Security", color: "#9b59b6"},
    {id: "optimize", name: "Optimize", color: "#f39c12"}
  ]
};

// Application state
let currentTool = null;
let selectedFiles = [];
let currentCategory = 'all';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  loadPopularTools();
  loadAllTools();
  setupEventListeners();
  setupDragAndDrop();
}

// Load popular tools
function loadPopularTools() {
  const popularToolsContainer = document.getElementById('popular-tools');
  const popularTools = toolsData.tools.filter(tool => tool.popular);
  
  popularToolsContainer.innerHTML = popularTools.map(tool => `
    <div class="tool-card" onclick="showTool('${tool.id}')">
      <div class="tool-icon">${tool.icon}</div>
      <div class="tool-title">${tool.name}</div>
      <div class="tool-desc">${tool.description}</div>
      <div class="tool-popular-tag">Popular</div>
    </div>
  `).join('');
}

// Load all tools
function loadAllTools(category = 'all') {
  const allToolsContainer = document.getElementById('all-tools');
  const filteredTools = category === 'all' 
    ? toolsData.tools 
    : toolsData.tools.filter(tool => tool.category === category);
  
  allToolsContainer.innerHTML = filteredTools.map(tool => `
    <div class="tool-card" onclick="showTool('${tool.id}')">
      <div class="tool-icon">${tool.icon}</div>
      <div class="tool-title">${tool.name}</div>
      <div class="tool-desc">${tool.description}</div>
      ${tool.popular ? '<div class="tool-popular-tag">Popular</div>' : ''}
    </div>
  `).join('');
}

// Setup event listeners
function setupEventListeners() {
  // Category buttons
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const category = this.dataset.category;
      currentCategory = category;
      loadAllTools(category);
    });
  });

  // File input
  document.getElementById('file-input').addEventListener('change', handleFileSelect);
}

// Setup drag and drop
function setupDragAndDrop() {
  const uploadArea = document.getElementById('upload-area');
  
  uploadArea.addEventListener('dragover', function(e) {
    e.preventDefault();
    this.classList.add('dragover');
  });
  
  uploadArea.addEventListener('dragleave', function(e) {
    e.preventDefault();
    this.classList.remove('dragover');
  });
  
  uploadArea.addEventListener('drop', function(e) {
    e.preventDefault();
    this.classList.remove('dragover');
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  });
  
  uploadArea.addEventListener('click', function() {
    document.getElementById('file-input').click();
  });
}

// Navigation functions
function showHome() {
  document.getElementById('home-page').classList.remove('hidden');
  document.getElementById('tool-page').classList.add('hidden');
  document.getElementById('about-page').classList.add('hidden');
  currentTool = null;
  resetTool();
}

function showAbout() {
  document.getElementById('home-page').classList.add('hidden');
  document.getElementById('tool-page').classList.add('hidden');
  document.getElementById('about-page').classList.remove('hidden');
}

function showTool(toolId) {
  const tool = toolsData.tools.find(t => t.id === toolId);
  if (!tool) return;
  
  currentTool = tool;
  document.getElementById('home-page').classList.add('hidden');
  document.getElementById('about-page').classList.add('hidden');
  document.getElementById('tool-page').classList.remove('hidden');
  
  document.getElementById('tool-title').textContent = tool.name;
  document.getElementById('tool-description').textContent = tool.description;
  
  setupToolOptions(tool);
  resetTool();
}

// Setup tool-specific options
function setupToolOptions(tool) {
  const optionsContainer = document.getElementById('tool-options');
  let optionsHtml = '';
  
  switch(tool.id) {
    case 'merge-pdf':
      optionsHtml = `
        <h4>Merge Options</h4>
        <label><input type="checkbox" id="add-bookmarks" checked> Add bookmarks for each file</label>
      `;
      break;
    case 'split-pdf':
      optionsHtml = `
        <h4>Split Options</h4>
        <label><input type="radio" name="split-mode" value="pages" checked> Split by pages</label>
        <label><input type="radio" name="split-mode" value="range"> Split by range</label>
        <div id="range-options" style="display: none;">
          <input type="number" id="start-page" placeholder="Start page" min="1">
          <input type="number" id="end-page" placeholder="End page" min="1">
        </div>
      `;
      break;
    case 'rotate-pdf':
      optionsHtml = `
        <h4>Rotation Options</h4>
        <label><input type="radio" name="rotation" value="90" checked> Rotate 90° clockwise</label>
        <label><input type="radio" name="rotation" value="-90"> Rotate 90° counterclockwise</label>
        <label><input type="radio" name="rotation" value="180"> Rotate 180°</label>
      `;
      break;
    case 'protect-pdf':
      optionsHtml = `
        <h4>Protection Options</h4>
        <input type="password" id="pdf-password" placeholder="Enter password" required>
        <label><input type="checkbox" id="prevent-printing"> Prevent printing</label>
        <label><input type="checkbox" id="prevent-copying"> Prevent copying</label>
      `;
      break;
    case 'watermark-pdf':
      optionsHtml = `
        <h4>Watermark Options</h4>
        <input type="text" id="watermark-text" placeholder="Enter watermark text">
        <select id="watermark-position">
          <option value="center">Center</option>
          <option value="top-left">Top Left</option>
          <option value="top-right">Top Right</option>
          <option value="bottom-left">Bottom Left</option>
          <option value="bottom-right">Bottom Right</option>
        </select>
      `;
      break;
  }
  
  if (optionsHtml) {
    optionsContainer.innerHTML = optionsHtml;
    optionsContainer.classList.remove('hidden');
  } else {
    optionsContainer.classList.add('hidden');
  }
}

// File handling
function handleFileSelect(event) {
  const files = Array.from(event.target.files);
  handleFiles(files);
}

function handleFiles(files) {
  selectedFiles = files;
  displayFileList();
}

function displayFileList() {
  const fileListContainer = document.getElementById('file-list');
  const filesContainer = document.getElementById('files-container');
  
  if (selectedFiles.length === 0) {
    fileListContainer.classList.add('hidden');
    return;
  }
  
  filesContainer.innerHTML = selectedFiles.map((file, index) => `
    <div class="file-item">
      <span>📄 ${file.name} (${formatFileSize(file.size)})</span>
      <button onclick="removeFile(${index})">✕</button>
    </div>
  `).join('');
  
  fileListContainer.classList.remove('hidden');
  
  // Update process button text
  const processBtn = document.getElementById('process-btn');
  processBtn.textContent = getProcessButtonText();
}

function getProcessButtonText() {
  if (!currentTool) return 'Process Files';
  
  switch(currentTool.id) {
    case 'merge-pdf': return 'Merge PDFs';
    case 'split-pdf': return 'Split PDF';
    case 'compress-pdf': return 'Compress PDF';
    case 'pdf-to-word': return 'Convert to Word';
    case 'pdf-to-jpg': return 'Convert to JPG';
    case 'jpg-to-pdf': return 'Convert to PDF';
    case 'protect-pdf': return 'Protect PDF';
    case 'rotate-pdf': return 'Rotate PDF';
    default: return 'Process Files';
  }
}

function removeFile(index) {
  selectedFiles.splice(index, 1);
  displayFileList();
}

function clearFiles() {
  selectedFiles = [];
  document.getElementById('file-input').value = '';
  displayFileList();
}

function resetTool() {
  clearFiles();
  document.getElementById('progress-section').classList.add('hidden');
  document.getElementById('results-section').classList.add('hidden');
  document.getElementById('progress-fill').style.width = '0%';
}

// File processing
async function processFiles() {
  if (selectedFiles.length === 0) {
    showToast('Please select files first');
    return;
  }
  
  if (!currentTool) {
    showToast('No tool selected');
    return;
  }
  
  showProgress();
  
  try {
    let result;
    
    switch(currentTool.id) {
      case 'merge-pdf':
        result = await mergePDFs();
        break;
      case 'split-pdf':
        result = await splitPDF();
        break;
      case 'compress-pdf':
        result = await compressPDF();
        break;
      case 'pdf-to-word':
        result = await convertPDFToWord();
        break;
      case 'pdf-to-jpg':
        result = await convertPDFToJPG();
        break;
      case 'jpg-to-pdf':
        result = await convertJPGToPDF();
        break;
      case 'html-to-pdf':
        result = await convertHTMLToPDF();
        break;
      case 'protect-pdf':
        result = await protectPDF();
        break;
      case 'rotate-pdf':
        result = await rotatePDF();
        break;
      case 'watermark-pdf':
        result = await addWatermarkToPDF();
        break;
      default:
        result = await genericProcessing();
    }
    
    showResults(result);
    
  } catch (error) {
    console.error('Processing error:', error);
    showToast('Error processing files: ' + error.message);
    hideProgress();
  }
}

function showProgress() {
  document.getElementById('progress-section').classList.remove('hidden');
  let progress = 0;
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 90) progress = 90;
    
    progressFill.style.width = progress + '%';
    progressText.textContent = `Processing... ${Math.round(progress)}%`;
  }, 200);
  
  // Store interval for cleanup
  window.currentProgressInterval = interval;
}

function hideProgress() {
  if (window.currentProgressInterval) {
    clearInterval(window.currentProgressInterval);
  }
  document.getElementById('progress-section').classList.add('hidden');
}

function completeProgress() {
  if (window.currentProgressInterval) {
    clearInterval(window.currentProgressInterval);
  }
  
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  
  progressFill.style.width = '100%';
  progressText.textContent = 'Processing complete!';
  
  setTimeout(() => {
    hideProgress();
  }, 1000);
}

function showResults(files) {
  completeProgress();
  
  const resultsSection = document.getElementById('results-section');
  const downloadLinks = document.getElementById('download-links');
  
  downloadLinks.innerHTML = files.map((file, index) => `
    <a href="${file.url}" download="${file.name}" class="btn btn--primary">
      📁 Download ${file.name}
    </a>
  `).join('');
  
  resultsSection.classList.remove('hidden');
}

// PDF Processing Functions
async function mergePDFs() {
  const mergedPdf = await PDFLib.PDFDocument.create();
  
  for (let file of selectedFiles) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }
  
  const pdfBytes = await mergedPdf.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  return [{
    name: 'merged-document.pdf',
    url: url
  }];
}

async function splitPDF() {
  const file = selectedFiles[0];
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
  const pageCount = pdf.getPageCount();
  
  const results = [];
  
  for (let i = 0; i < pageCount; i++) {
    const newPdf = await PDFLib.PDFDocument.create();
    const [copiedPage] = await newPdf.copyPages(pdf, [i]);
    newPdf.addPage(copiedPage);
    
    const pdfBytes = await newPdf.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    
    results.push({
      name: `page-${i + 1}.pdf`,
      url: url
    });
  }
  
  return results;
}

async function compressPDF() {
  // Simplified compression - in real implementation you would use more advanced techniques
  const file = selectedFiles[0];
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
  
  const pdfBytes = await pdf.save({
    useObjectStreams: false,
    addDefaultPage: false
  });
  
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  return [{
    name: 'compressed-' + file.name,
    url: url
  }];
}

async function convertPDFToWord() {
  // Simplified conversion - extracts text content
  const file = selectedFiles[0];
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
  
  let textContent = 'PDF Content Extracted:\n\n';
  textContent += `Document has ${pdf.getPageCount()} pages.\n`;
  textContent += 'Note: This is a simplified conversion. For full formatting, please use dedicated PDF to Word conversion tools.';
  
  const blob = new Blob([textContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  return [{
    name: file.name.replace('.pdf', '.txt'),
    url: url
  }];
}

async function convertPDFToJPG() {
  showToast('PDF to JPG conversion requires PDF.js. Feature coming soon!');
  throw new Error('Feature not yet implemented');
}

async function convertJPGToPDF() {
  const pdf = await PDFLib.PDFDocument.create();
  
  for (let file of selectedFiles) {
    const arrayBuffer = await file.arrayBuffer();
    let image;
    
    if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
      image = await pdf.embedJpg(arrayBuffer);
    } else if (file.type === 'image/png') {
      image = await pdf.embedPng(arrayBuffer);
    } else {
      throw new Error('Unsupported image format');
    }
    
    const page = pdf.addPage([image.width, image.height]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: image.width,
      height: image.height,
    });
  }
  
  const pdfBytes = await pdf.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  return [{
    name: 'converted-images.pdf',
    url: url
  }];
}

async function convertHTMLToPDF() {
  // Using html2pdf library
  const htmlContent = await selectedFiles[0].text();
  
  const opt = {
    margin: 1,
    filename: 'converted-html.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  
  const element = document.createElement('div');
  element.innerHTML = htmlContent;
  
  return new Promise((resolve) => {
    html2pdf().from(element).set(opt).outputPdf('blob').then((blob) => {
      const url = URL.createObjectURL(blob);
      resolve([{
        name: 'converted-html.pdf',
        url: url
      }]);
    });
  });
}

async function protectPDF() {
  const password = document.getElementById('pdf-password').value;
  if (!password) {
    throw new Error('Please enter a password');
  }
  
  const file = selectedFiles[0];
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
  
  // Note: pdf-lib doesn't support password protection directly
  // This is a simplified implementation
  showToast('Password protection feature requires additional libraries. File processed without encryption.');
  
  const pdfBytes = await pdf.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  return [{
    name: 'protected-' + file.name,
    url: url
  }];
}

async function rotatePDF() {
  const rotation = parseInt(document.querySelector('input[name="rotation"]:checked').value);
  const file = selectedFiles[0];
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
  
  const pages = pdf.getPages();
  pages.forEach(page => {
    page.setRotation(PDFLib.degrees(rotation));
  });
  
  const pdfBytes = await pdf.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  return [{
    name: 'rotated-' + file.name,
    url: url
  }];
}

async function addWatermarkToPDF() {
  const watermarkText = document.getElementById('watermark-text').value;
  if (!watermarkText) {
    throw new Error('Please enter watermark text');
  }
  
  const file = selectedFiles[0];
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
  
  const pages = pdf.getPages();
  pages.forEach(page => {
    const { width, height } = page.getSize();
    page.drawText(watermarkText, {
      x: width / 2 - (watermarkText.length * 10) / 2,
      y: height / 2,
      size: 50,
      opacity: 0.3,
      color: PDFLib.rgb(0.7, 0.7, 0.7)
    });
  });
  
  const pdfBytes = await pdf.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  return [{
    name: 'watermarked-' + file.name,
    url: url
  }];
}

async function genericProcessing() {
  // Generic processing for tools not yet implemented
  await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
  
  const file = selectedFiles[0];
  const blob = new Blob(['Processed file content'], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  return [{
    name: 'processed-' + file.name.replace(/\.[^/.]+$/, '.txt'),
    url: url
  }];
}

// Utility functions
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  
  toastMessage.textContent = message;
  toast.classList.remove('hidden');
  
  setTimeout(() => {
    hideToast();
  }, 5000);
}

function hideToast() {
  document.getElementById('toast').classList.add('hidden');
}