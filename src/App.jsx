import React, { useState, useEffect, useRef } from 'react';
import { Aperture, UploadCloud, Image as ImageIcon, Sliders, Layers, Trash2, Download, Eye, X, Loader, ChevronsRight, Info, HelpCircle } from 'lucide-react';
import JSZip from 'jszip';
import ComparisonSlider from './components/ComparisonSlider';
import { toolDescriptions } from './descriptions';

// Read jsPDF from global window context loaded via CDN
const getJsPDF = () => {
  if (window.jspdf && window.jspdf.jsPDF) {
    return window.jspdf.jsPDF;
  }
  return null;
};

// Helper: Format Bytes
function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// Helper: Get File Extension
function getFileExtension(filename) {
  return filename.slice((filename.lastIndexOf(".") - 1 >>> 0) + 2).toLowerCase();
}

// Helper: Get Filename Without Extension
function getFilenameWithoutExt(filename) {
  const index = filename.lastIndexOf(".");
  return index === -1 ? filename : filename.substring(0, index);
}

// SEO Route Configuration Mapping for all 11 pages
const seoRoutes = {
  '': {
    title: 'OptiPic | Free Client-Side Image Compressor & Format Converter',
    description: 'Compress, resize, and convert JPG, PNG, and WebP images locally in your browser with absolute privacy. No uploads to servers.',
    h1: 'Free Client-Side Image Compressor & Converter',
    accept: 'image/jpeg, image/png, image/webp',
    defaultFormat: 'webp',
    seoText: {
      title: 'Secure Client-Side Image Processing',
      p1: 'OptiPic is an offline-first image optimization toolkit running entirely in your browser. Because we process your files locally using standard browser Canvas APIs, your images never leave your computer, guaranteeing 100% security and privacy.',
      faqs: [
        { q: 'Is my data secure?', a: 'Absolutely. No image files are ever uploaded to any web servers.' },
        { q: 'What formats are supported?', a: 'OptiPic supports compressing and converting between JPEG, PNG, and WebP formats.' }
      ]
    }
  },
  'compress-image': {
    title: 'Compress Image Online Free | OptiPic',
    description: 'Compress JPG, PNG, and WebP images locally in your browser. Reduce file size by up to 80% without losing quality.',
    h1: 'Image Compressor',
    accept: 'image/jpeg, image/png, image/webp',
    defaultFormat: 'webp',
    seoText: {
      title: 'Why Compress Images?',
      p1: 'Images make up the majority of web traffic page weight. Compressing your images makes your websites load significantly faster, saving bandwidth and improving user retention and SEO ranking.',
      faqs: [
        { q: 'Is it free?', a: 'Yes, our local image compressor is 100% free and has no usage limits.' },
        { q: 'Does quality decrease?', a: 'You can adjust the quality slider to find the perfect balance between compression and visual fidelity.' }
      ]
    }
  },
  'png-to-jpg': {
    title: 'PNG to JPG Converter Online Free | OptiPic',
    description: 'Convert PNG images to JPG instantly. Free online PNG to JPG converter with no signup required.',
    h1: 'PNG to JPG Converter',
    accept: 'image/png',
    defaultFormat: 'jpeg',
    seoText: {
      title: 'How PNG to JPG Works',
      p1: 'PNG is a lossless format great for graphics, but sizes can be large. Converting to JPG helps shrink file sizes. Please note that background transparency in PNG is converted to solid white since JPG does not support alpha transparency.',
      faqs: [
        { q: 'Are transparent areas saved?', a: 'Transparent backgrounds will be filled with white color in the output JPG.' },
        { q: 'Is there a limit on conversions?', a: 'No. Since processing happens inside your browser, you can convert as many files as you like.' }
      ]
    }
  },
  'jpg-to-png': {
    title: 'JPG to PNG Converter Online Free | OptiPic',
    description: 'Convert JPG images to PNG format instantly. Lossless conversion in your browser without signup.',
    h1: 'JPG to PNG Converter',
    accept: 'image/jpeg, image/jpg',
    defaultFormat: 'png',
    seoText: {
      title: 'Lossless JPEG to PNG Conversion',
      p1: 'Convert your JPEG files to PNG format to prepare them for detailed editing iterations without losing quality from repeated saving cycles, or to allow transparent graphic layers.',
      faqs: [
        { q: 'Will the file size increase?', a: 'Yes. PNG is a lossless format and usually has larger sizes than JPEGs.' },
        { q: 'Is it safe?', a: 'Yes. The files are processed locally on your device.' }
      ]
    }
  },
  'jpg-to-webp': {
    title: 'JPG to WebP Converter Online Free | OptiPic',
    description: 'Convert JPG to WebP locally in your browser. Get modern web images that are 30% smaller than JPEGs.',
    h1: 'JPG to WebP Converter',
    accept: 'image/jpeg, image/jpg',
    defaultFormat: 'webp',
    seoText: {
      title: 'Optimize Web Assets with WebP',
      p1: 'WebP provides superior lossy compression compared to JPEG. Converting JPG to WebP helps websites load much faster by reducing asset sizes by 30% or more without noticeable quality degradation.',
      faqs: [
        { q: 'Are all web browsers compatible with WebP?', a: 'Yes, WebP is now natively supported by all modern web browsers.' },
        { q: 'Can I choose output quality?', a: 'Yes. Tweak the quality slider to change output file size and details.' }
      ]
    }
  },
  'png-to-webp': {
    title: 'PNG to WebP Converter Online Free | OptiPic',
    description: 'Convert PNG to WebP format. Shrink image files significantly while maintaining high quality and transparency.',
    h1: 'PNG to WebP Converter',
    accept: 'image/png',
    defaultFormat: 'webp',
    seoText: {
      title: 'Decrease PNG sizes by 80%',
      p1: 'Converting transparent PNG files to WebP yields enormous file size reductions, making WebP the ideal choice for web graphics, logos, and UI assets.',
      faqs: [
        { q: 'Is transparency preserved?', a: 'Yes, WebP supports full transparency just like PNG.' },
        { q: 'Can I batch convert files?', a: 'Absolutely, drop multiple PNGs to compress and package them.' }
      ]
    }
  },
  'webp-to-jpg': {
    title: 'WebP to JPG Converter Online Free | OptiPic',
    description: 'Convert WebP to JPG format in your browser. Fast, local format conversion without uploading files.',
    h1: 'WebP to JPG Converter',
    accept: 'image/webp',
    defaultFormat: 'jpeg',
    seoText: {
      title: 'Convert Modern WebP to Classic JPG',
      p1: 'Convert your WebP assets back to JPG files for maximum compatibility with older software, image viewers, and document editors that do not support modern WebP format.',
      faqs: [
        { q: 'Why convert to JPG?', a: 'Mainly for maximum system compatibility.' },
        { q: 'Does transparent background stay transparent?', a: 'Transparency is filled with white color in the output JPEG.' }
      ]
    }
  },
  'webp-to-png': {
    title: 'WebP to PNG Converter Online Free | OptiPic',
    description: 'Convert WebP to PNG locally. Keep full alpha transparency and lossless rendering in your browser.',
    h1: 'WebP to PNG Converter',
    accept: 'image/webp',
    defaultFormat: 'png',
    seoText: {
      title: 'Lossless WebP to PNG Conversion',
      p1: 'Convert WebP graphics to PNG format. Excellent for extracting images with transparent backgrounds to edit them in tools like Photoshop or Illustrator.',
      faqs: [
        { q: 'Is quality preserved?', a: 'Yes. PNG conversion from WebP is fully lossless.' },
        { q: 'Are my images secure?', a: 'Yes, all processing runs in your browser.' }
      ]
    }
  },
  'resize-image': {
    title: 'Resize Image Online Free | OptiPic',
    description: 'Resize images locally. Scale by percentage, set target width/height dimensions, and preserve aspect ratios.',
    h1: 'Image Resizer',
    accept: 'image/jpeg, image/png, image/webp',
    defaultFormat: 'webp',
    seoText: {
      title: 'How to Resize Images',
      p1: 'Adjust image dimensions to match standard social media, blogging, or web templates. Shrinking resolutions is one of the most effective ways to lower file size.',
      faqs: [
        { q: 'Can I lock aspect ratio?', a: 'Yes. Toggle "Keep aspect ratio" to prevent distortion.' },
        { q: 'What resizing modes exist?', a: 'We support resizing by target width, height, percentage, or custom dimensions.' }
      ]
    }
  },
  'crop-image': {
    title: 'Crop Image Online Free | OptiPic',
    description: 'Crop images client-side. Preset aspect ratios (1:1, 16:9, 4:3) or custom free selection using local canvas.',
    h1: 'Image Cropper',
    accept: 'image/jpeg, image/png, image/webp',
    defaultFormat: 'webp',
    seoText: {
      title: 'Interactive Image Cropper',
      p1: 'Remove unwanted outer edges from your images to adjust composition or fit them into specific frames like profiles or header graphics. Choose popular ratio presets or adjust freely.',
      faqs: [
        { q: 'How does it crop?', a: 'Select the image and pick a crop region preset (Center, Top-Left, etc.) or set custom offset ratios.' },
        { q: 'Does it affect original files?', a: 'No, all operations create a copy inside your browser.' }
      ]
    }
  },
  'image-to-pdf': {
    title: 'Convert Image to PDF Online Free | OptiPic',
    description: 'Convert JPG, PNG, and WebP images into a single PDF document locally. Fast and completely secure.',
    h1: 'Image to PDF Converter',
    accept: 'image/jpeg, image/png, image/webp',
    defaultFormat: 'pdf',
    seoText: {
      title: 'Package Images as PDF',
      p1: 'Bundle photos, scanned papers, or mockups into a single, easily shareable PDF document. Runs completely client-side utilizing the jsPDF package.',
      faqs: [
        { q: 'Is there a page limit?', a: 'No. You can compile as many images as your browser memory permits.' },
        { q: 'Can I download pages separately?', a: 'This tool packages all images into a single multi-page PDF document.' }
      ]
    }
  },
  'pdf-to-image': {
    title: 'Convert PDF to Image Online Free | OptiPic',
    description: 'Extract PDF pages as JPG or PNG images locally in your browser. Fast page-by-page PDF converter.',
    h1: 'PDF to Image Converter',
    accept: 'application/pdf',
    defaultFormat: 'png',
    seoText: {
      title: 'Render PDF Pages as Images',
      p1: 'Extract pages of any PDF document as individual PNG or JPG images. Uses PDF.js rendering engine to draw document pages onto canvas containers and export them.',
      faqs: [
        { q: 'Are all pages converted?', a: 'Yes. Every page is extracted and added to the download queue.' },
        { q: 'Is it private?', a: 'Yes. PDF parsing and rendering is done entirely client-side.' }
      ]
    }
  },
  
  // Programmatic SEO Pages (pSEO)
  'convert-jpg-to-png': {
    title: 'Convert JPG to PNG Online Free | OptiPic',
    description: 'Convert JPG images to PNG format instantly. Free online JPG to PNG converter with no signup required.',
    h1: 'JPG to PNG Converter',
    accept: 'image/jpeg, image/jpg',
    defaultFormat: 'png',
    seoText: {
      title: 'How to Convert JPG to PNG Online',
      p1: 'Convert your JPEG files to PNG format to prepare them for detailed editing iterations without losing quality from repeated saving cycles, or to allow transparent graphic layers.',
      faqs: [
        { q: 'Is JPG to PNG free?', a: 'Yes! OptiPic is 100% free with no signups.' },
        { q: 'Does this tool reduce image quality?', a: 'No, PNG is a lossless format so conversion preserves all original image quality.' },
        { q: 'Is my image stored on your server?', a: 'No. No images are uploaded to any server. Everything is processed locally.' },
        { q: 'Can I convert multiple images?', a: 'Yes, you can drop and convert multiple files in batch.' }
      ]
    }
  },
  'convert-jpg-to-webp': {
    title: 'Convert JPG to WebP Online Free | OptiPic',
    description: 'Convert JPG to WebP locally in your browser. Get modern web images that are 30% smaller than JPEGs.',
    h1: 'JPG to WebP Converter',
    accept: 'image/jpeg, image/jpg',
    defaultFormat: 'webp',
    seoText: {
      title: 'JPG to WebP Converter Online',
      p1: 'WebP provides superior lossy compression compared to JPEG. Converting JPG to WebP helps websites load much faster by reducing asset sizes by 30% or more without noticeable quality degradation.',
      faqs: [
        { q: 'Is JPG to WebP free?', a: 'Yes, this converter is completely free.' },
        { q: 'Does WebP support transparency?', a: 'Yes, WebP supports full transparency layer parameters.' },
        { q: 'Is my image stored on your server?', a: 'No. No files are ever sent to any web servers.' },
        { q: 'Can I convert multiple images?', a: 'Yes. You can drag and drop multiple JPG images to convert them in batch.' }
      ]
    }
  },
  'convert-png-to-jpg': {
    title: 'Convert PNG to JPG Online Free | OptiPic',
    description: 'Convert PNG images to JPG instantly. Free online PNG to JPG converter with no signup required.',
    h1: 'PNG to JPG Converter',
    accept: 'image/png',
    defaultFormat: 'jpeg',
    seoText: {
      title: 'Convert PNG to JPG Locally',
      p1: 'PNG is a lossless format great for graphics, but sizes can be large. Converting to JPG helps shrink file sizes. Please note that background transparency in PNG is converted to solid white since JPG does not support alpha transparency.',
      faqs: [
        { q: 'Is PNG to JPG free?', a: 'Yes, OptiPic is 100% free and client-side.' },
        { q: 'Will my PNG transparency be kept?', a: 'Transparent backgrounds will be filled with white color in the output JPG.' },
        { q: 'Is my image stored on your server?', a: 'No, no uploads are required.' },
        { q: 'Can I convert multiple images?', a: 'Yes, you can upload files in batch.' }
      ]
    }
  },
  'convert-png-to-webp': {
    title: 'Convert PNG to WebP Online Free | OptiPic',
    description: 'Convert PNG to WebP format. Shrink image files significantly while maintaining high quality and transparency.',
    h1: 'PNG to WebP Converter',
    accept: 'image/png',
    defaultFormat: 'webp',
    seoText: {
      title: 'PNG to WebP Compression',
      p1: 'Converting transparent PNG files to WebP yields enormous file size reductions, making WebP the ideal choice for web graphics, logos, and UI assets.',
      faqs: [
        { q: 'Is PNG to WebP free?', a: 'Yes, it is completely free and secure.' },
        { q: 'Does WebP support transparency?', a: 'Yes, WebP supports full alpha-channel transparency just like PNG.' },
        { q: 'Is my image stored on your server?', a: 'No, no files are ever sent to servers.' },
        { q: 'Can I convert multiple images?', a: 'Yes, you can batch convert transparent graphics.' }
      ]
    }
  },
  'convert-webp-to-jpg': {
    title: 'Convert WebP to JPG Online Free | OptiPic',
    description: 'Convert WebP to JPG format in your browser. Fast, local format conversion without uploading files.',
    h1: 'WebP to JPG Converter',
    accept: 'image/webp',
    defaultFormat: 'jpeg',
    seoText: {
      title: 'WebP to JPG Web Conversion',
      p1: 'Convert your WebP assets back to JPG files for maximum compatibility with older software, image viewers, and document editors that do not support modern WebP format.',
      faqs: [
        { q: 'Is WebP to JPG free?', a: 'Yes, OptiPic is fully free.' },
        { q: 'Will transparency stay?', a: 'Transparency is replaced with solid white background.' },
        { q: 'Is my image stored on your server?', a: 'No. No server storage is used.' },
        { q: 'Can I convert multiple images?', a: 'Yes. Drop multiple WebPs and download them.' }
      ]
    }
  },

  // Blog Routes
  'blog': {
    title: 'OptiPic Blog | Web Image Optimization & Performance Articles',
    description: 'Read the latest guides and articles about WebP, JPG, PNG formats, Core Web Vitals, and image compression techniques.',
    h1: 'Web Performance & Image Optimization Blog',
    accept: '',
    defaultFormat: 'webp',
    seoText: {
      title: 'Learn Image Optimization Best Practices',
      p1: 'Articles and manuals written by OptiPic web engineers to help you speed up your pages and rank higher on Google Search.',
      faqs: [
        { q: 'How often is the blog updated?', a: 'We publish new articles weekly on modern web graphics standards.' },
        { q: 'Are all tools free to use?', a: 'Yes, all conversion and resizing utilities on our site are completely free.' }
      ]
    }
  },
  'blog/best-image-format-for-websites': {
    title: 'Best Image Format for Websites in 2026 | OptiPic Blog',
    description: 'Learn which image format (WebP, JPG, PNG) is best for your website to optimize loading speeds and user retention.',
    h1: 'Best Image Format for Websites',
    accept: '',
    defaultFormat: 'webp',
    seoText: {
      title: 'Web Performance Standards',
      p1: 'Choose the optimal format based on page speed goals and graphic layers.',
      faqs: [
        { q: 'Why is WebP recommended?', a: 'WebP provides the best balance between quality and small file sizes.' }
      ]
    }
  },
  'blog/jpg-vs-png-vs-webp': {
    title: 'JPG vs PNG vs WebP: Differences & Comparison | OptiPic Blog',
    description: 'Compare JPG, PNG, and WebP formats. Understand compression types, transparency, and browser compatibility.',
    h1: 'JPG vs PNG vs WebP',
    accept: '',
    defaultFormat: 'webp',
    seoText: {
      title: 'Format Comparison Matrix',
      p1: 'A breakdown of lossy, lossless, and alpha transparency parameters.',
      faqs: [
        { q: 'Which is smaller: JPG or WebP?', a: 'WebP is typically 30% smaller than JPG for equivalent visual quality.' }
      ]
    }
  },
  'blog/how-to-reduce-image-size': {
    title: 'How to Reduce Image Size Without Losing Quality | OptiPic Blog',
    description: 'Step-by-step guide to compress and optimize images locally. Pass Core Web Vitals audit instantly.',
    h1: 'How to Reduce Image Size Without Losing Quality',
    accept: '',
    defaultFormat: 'webp',
    seoText: {
      title: 'Lossless Compression Techniques',
      p1: 'How to combine resizing, quality sliding, and WebP converting to maximize size reduction.',
      faqs: [
        { q: 'Does resizing reduce file size?', a: 'Yes, lowering image dimensions reduces the pixel count and size significantly.' }
      ]
    }
  },
  'blog/why-webp-is-better-than-jpg': {
    title: 'Why WebP Is Better Than JPG for Modern Web | OptiPic Blog',
    description: 'Discover why WebP is the superior format. Learn how Google Pagespeed rewards WebP compression.',
    h1: 'Why WebP Is Better Than JPG',
    accept: '',
    defaultFormat: 'webp',
    seoText: {
      title: 'Modern Image Codecs',
      p1: 'How the WebP codec handles compression mapping more efficiently than traditional JPEG DCT blocks.',
      faqs: [
        { q: 'Is WebP supported by Shopify and WordPress?', a: 'Yes. Most modern CMS platforms fully support WebP.' }
      ]
    }
  },
  'blog/image-optimization-guide': {
    title: 'Image Optimization Guide for Web Developers | OptiPic Blog',
    description: 'Detailed developer guide on resizing, cropping, and batch compressing imagery assets to achieve 100 PageSpeed scores.',
    h1: 'Image Optimization Guide',
    accept: '',
    defaultFormat: 'webp',
    seoText: {
      title: 'Technical Web Optimization',
      p1: 'Best practices for modern developers to integrate automated visual pipelines.',
      faqs: [
        { q: 'What are Core Web Vitals?', a: 'Core Web Vitals measure page loading performance, interactivity, and visual stability.' }
      ]
    }
  }
};

// Tool metadata for home page visual card grid selector
const toolCards = [
  { id: 'compress-image', title: 'Image Compressor', icon: '⚡', desc: 'Reduce file sizes up to 80% with visual quality comparison.' },
  { id: 'resize-image', title: 'Image Resizer', icon: '📐', desc: 'Resize dimensions by width, height, percentage, or custom limits.' },
  { id: 'crop-image', title: 'Image Cropper', icon: '✂️', desc: 'Trim edges from photos using standard preset aspect ratios.' },
  { id: 'jpg-to-png', title: 'JPG to PNG', icon: '🔄', desc: 'Convert JPG images to PNG losslessly with transparent background support.' },
  { id: 'png-to-jpg', title: 'PNG to JPG', icon: '🔄', desc: 'Convert transparent PNG graphics into compressed JPG photos.' },
  { id: 'jpg-to-webp', title: 'JPG to WebP', icon: '🔄', desc: 'Generate web-optimized WebP images from standard JPEG photos.' },
  { id: 'png-to-webp', title: 'PNG to WebP', icon: '🔄', desc: 'Convert transparent PNG assets into compact modern WebP graphics.' },
  { id: 'webp-to-jpg', title: 'WebP to JPG', icon: '🔄', desc: 'Extract WebP assets back to standard JPG for max compatibility.' },
  { id: 'webp-to-png', title: 'WebP to PNG', icon: '🔄', desc: 'Export WebP images back to lossless PNG transparency files.' },
  { id: 'image-to-pdf', title: 'Image to PDF', icon: '📄', desc: 'Compile multiple JPG, PNG, WebP images into a single PDF document.' },
  { id: 'pdf-to-image', title: 'PDF to Image', icon: '📄', desc: 'Extract pages of any PDF document as individual PNG image files.' }
];

// Blog Article content details
const blogArticles = {
  'best-image-format-for-websites': {
    title: 'Best Image Format for Websites in 2026',
    date: 'June 18, 2026',
    readTime: '4 min read',
    intro: 'Images represent the majority of page loading weight on modern websites. Selecting the appropriate format directly dictates page speeds, bandwidth consumption, and Google PageSpeed SEO scores.',
    body: [
      { h3: '1. WebP: The Modern Gold Standard', p: 'WebP provides excellent lossy and lossless compression. It keeps background transparency layer details intact and compresses file sizes up to 80% smaller than classic PNG and JPEG files, making it highly recommended for logos, graphics, and visual layouts.' },
      { h3: '2. JPEG: Still Great for High-Detail Photos', p: 'JPEG uses lossy encoding, which is excellent for compressing photographic details. Use JPEG when WebP compatibility is not guaranteed or when working with high-dynamic-range color profile requirements.' },
      { h3: '3. PNG: Lossless Quality for Interface Design', p: 'PNG is completely lossless, preserving pixel lines. Use PNG strictly for vector graphics, text-heavy screenshots, charts, or elements where background transparency is required and WebP is not an option.' }
    ]
  },
  'jpg-vs-png-vs-webp': {
    title: 'JPG vs PNG vs WebP: Graphic Formats Compared',
    date: 'May 12, 2026',
    readTime: '5 min read',
    intro: 'Choosing the wrong format for an image can make page sizes expand unnecessarily. Let us break down JPG, PNG, and WebP parameters.',
    body: [
      { h3: 'Lossy vs Lossless Compression Type', p: 'JPG compression is lossy, meaning fine detail is discarded to shrink the size. PNG compression is lossless, keeping every pixel identical to the master document. WebP supports both types, meaning it can replace both JPG and PNG.' },
      { h3: 'Transparency Layer Support', p: 'PNG and WebP support transparency, making them suitable for floating UI icons or overlay elements. JPG files do not support alpha layers; transparency converts to white color pixels.' }
    ]
  },
  'how-to-reduce-image-size': {
    title: 'How to Reduce Image Size Without Losing Quality',
    date: 'April 22, 2026',
    readTime: '6 min read',
    intro: 'Visual pixelation can make professional templates look cheap. Here is how to compress imagery safely without adding blur.',
    body: [
      { h3: '1. Resize Image Dimensions to Match Viewports', p: 'An image that is 4000 pixels wide is unnecessarily large for a mobile layout. Downscale image width using OptiPic Resizer to match standard browser constraints first.' },
      { h3: '2. Tweak Quality Sliders Safely', p: 'Reducing the output quality range setting to 75-80% strips file metadata and micro-noise without creating visible pixelation or artifact blocks.' }
    ]
  },
  'why-webp-is-better-than-jpg': {
    title: 'Why WebP Is Better Than JPG for Page Speeds',
    date: 'March 15, 2026',
    readTime: '3 min read',
    intro: 'Why modern performance measurement tools like Google Lighthouse flags classic JPEG files for replacement.',
    body: [
      { h3: 'Page Speeds and Core Web Vitals', p: 'Page speeds are critical ranking signals for search engines. Serving WebP instead of JPG saves roughly 30% of asset size on average, accelerating Largest Contentful Paint (LCP) speeds.' }
    ]
  },
  'image-optimization-guide': {
    title: 'Image Optimization Guide for Web Developers',
    date: 'February 10, 2026',
    readTime: '7 min read',
    intro: 'A step-by-step developer checklist to build lighter, high-performance visual pipelines.',
    body: [
      { h3: 'Visual Assets Optimization Checklist', p: '1. Crop out unnecessary layout margins. 2. Resize output width to match target dimensions. 3. Compress using WebP format at 80% quality. 4. Package batch exports inside ZIP folders to streamline downloads.' }
    ]
  }
};

// Helper: check if route is a converter
const isConverterRoute = (r) => {
  const cleanR = r.replace('convert-', '');
  return [
    'jpg-to-png',
    'png-to-jpg',
    'jpg-to-webp',
    'png-to-webp',
    'webp-to-jpg',
    'webp-to-png',
    'image-to-pdf',
    'pdf-to-image'
  ].includes(cleanR);
};

// Helper: check if route is an image converter (format-to-format)
const isImageConverterRoute = (r) => {
  const cleanR = r.replace('convert-', '');
  return [
    'jpg-to-png',
    'png-to-jpg',
    'jpg-to-webp',
    'png-to-webp',
    'webp-to-jpg',
    'webp-to-png'
  ].includes(cleanR);
};

// Helper: determine the next route URL when changing converter target format
const getNewRouteForTargetFormat = (currentRoute, targetFormat) => {
  let targetSlug = targetFormat === 'jpeg' ? 'jpg' : targetFormat;
  const isPSeo = currentRoute.startsWith('convert-');
  const baseRoute = isPSeo ? currentRoute.replace('convert-', '') : currentRoute;

  let source = '';
  if (baseRoute.startsWith('png-to-')) source = 'png';
  else if (baseRoute.startsWith('jpg-to-') || baseRoute.startsWith('jpeg-to-')) source = 'jpg';
  else if (baseRoute.startsWith('webp-to-')) source = 'webp';
  else if (baseRoute.startsWith('pdf-to-')) source = 'pdf';
  else if (baseRoute.startsWith('image-to-')) source = 'image';

  if (!source) return currentRoute;

  if (source === targetSlug) {
    return isPSeo ? 'compress-image' : 'compress-image';
  }

  const newBaseRoute = `${source}-to-${targetSlug}`;
  const newRoute = isPSeo ? `convert-${newBaseRoute}` : newBaseRoute;

  if (seoRoutes[newRoute]) {
    return newRoute;
  }
  return isPSeo ? `convert-jpg-to-png` : 'jpg-to-png';
};

export default function App() {
  const [route, setRoute] = useState('');
  const [queue, setQueue] = useState([]);
  const [activePreviewId, setActivePreviewId] = useState(null);
  const [previewMode, setPreviewMode] = useState('adjacent'); // 'adjacent' (Side-by-Side) or 'slider' (Split Slider)
  
  // Compressor Tuning states
  const [format, setFormat] = useState('webp');
  const [quality, setQuality] = useState(80);
  const [resizeMode, setResizeMode] = useState('none');
  const [resizeWidth, setResizeWidth] = useState('');
  const [resizeHeight, setResizeHeight] = useState('');
  const [resizeScale, setResizeScale] = useState('50');
  const [keepAspect, setKeepAspect] = useState(true);

  // Crop-specific settings
  const [cropRatio, setCropRatio] = useState('1:1'); // '1:1' | '16:9' | '4:3' | 'free'
  const [cropPosition, setCropPosition] = useState('center'); // 'center' | 'top-left' | 'bottom-right'

  // UI shared states
  const [isDragOver, setIsDragOver] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [showConverterDropdown, setShowConverterDropdown] = useState(false);

  const fileInputRef = useRef(null);
  const dropdownRef = useRef(null);
  const activeRouteConfig = seoRoutes[route] || seoRoutes[''];
  const activeItem = queue.find(item => item.id === activePreviewId);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowConverterDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Clear queue and reset settings when transitioning between different tool routes
  useEffect(() => {
    setQueue(prevQueue => {
      prevQueue.forEach(item => {
        if (item.originalUrl) URL.revokeObjectURL(item.originalUrl);
        if (item.compressedUrl && item.compressedUrl !== item.originalUrl) {
          URL.revokeObjectURL(item.compressedUrl);
        }
      });
      return [];
    });
    setActivePreviewId(null);
  }, [route]);

  // Pathname router

  useEffect(() => {
    const handlePopState = () => {
      let path = window.location.pathname.replace(/^\//, ''); // remove leading slash
      if (path === '') {
        window.history.replaceState(null, '', '/compress-image');
        path = 'compress-image';
      }
      setRoute(path);
      
      const config = seoRoutes[path] || seoRoutes[''];
      document.title = config.title;
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', config.description);

      // Reset format defaults based on route type
      setFormat(config.defaultFormat);
      
      // Auto-configure resize setting for dedicated resizer
      if (path === 'resize-image') {
        setResizeMode('percentage');
      } else {
        setResizeMode('none');
      }

      // Dynamic JSON-LD FAQ Schema injection for programmatic SEO
      const existingScript = document.getElementById('seo-faq-schema');
      if (existingScript) existingScript.remove();

      if (config.seoText && config.seoText.faqs) {
        const schemaData = {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": config.seoText.faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.a
            }
          }))
        };
        const script = document.createElement('script');
        script.id = 'seo-faq-schema';
        script.type = 'application/ld+json';
        script.innerHTML = JSON.stringify(schemaData);
        document.head.appendChild(script);
      }
    };

    // Global click interceptor for HTML5 PushState navigation
    const handleLinkClick = (e) => {
      const anchor = e.target.closest('a');
      if (anchor && anchor.href && anchor.host === window.location.host && !anchor.getAttribute('download') && anchor.target !== '_blank') {
        const url = new URL(anchor.href);
        e.preventDefault();
        const targetPath = url.pathname === '/' ? '/compress-image' : url.pathname;
        window.history.pushState(null, '', targetPath);
        handlePopState();
      }
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleLinkClick);
    handlePopState();

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  // Sync inputs with active item settings
  useEffect(() => {
    if (activeItem) {
      setFormat(activeItem.targetFormat);
      setQuality(Math.round(activeItem.quality * 100));
      if (activeItem.resizeSettings) {
        setResizeMode(activeItem.resizeSettings.mode || 'none');
        setResizeWidth(activeItem.resizeSettings.width || '');
        setResizeHeight(activeItem.resizeSettings.height || '');
        setResizeScale(activeItem.resizeSettings.scale || '50');
        setKeepAspect(activeItem.resizeSettings.keepAspect !== false);
      }
      if (activeItem.cropSettings) {
        setCropRatio(activeItem.cropSettings.ratio || '1:1');
        setCropPosition(activeItem.cropSettings.position || 'center');
      }
    }
  }, [activePreviewId]);

  // Adjust settings for active item and re-process
  const handleTuningChange = (updatedFields) => {
    if (!activePreviewId) return;

    setQueue(prevQueue => prevQueue.map(item => {
      if (item.id === activePreviewId) {
        const newItem = { ...item };
        if ('format' in updatedFields) newItem.targetFormat = updatedFields.format;
        if ('quality' in updatedFields) newItem.quality = updatedFields.quality / 100;
        
        newItem.resizeSettings = {
          ...newItem.resizeSettings,
          ...updatedFields.resizeSettings
        };

        if ('cropSettings' in updatedFields) {
          newItem.cropSettings = {
            ...newItem.cropSettings,
            ...updatedFields.cropSettings
          };
        }

        newItem.status = 'processing';
        newItem.progress = 20;

        setTimeout(() => runCanvasProcessing(newItem), 0);
        return newItem;
      }
      return item;
    }));
  };

  // Canvas processing pipeline
  const runCanvasProcessing = (item) => {
    const img = new Image();
    img.src = item.originalUrl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      let origWidth = img.naturalWidth;
      let origHeight = img.naturalHeight;
      let sourceX = 0;
      let sourceY = 0;
      let sourceW = origWidth;
      let sourceH = origHeight;

      // 1. Crop Processing
      if (route === 'crop-image' && item.cropSettings) {
        const ratio = item.cropSettings.ratio;
        const pos = item.cropSettings.position;

        let targetRatio = 1.0;
        if (ratio === '16:9') targetRatio = 16 / 9;
        else if (ratio === '4:3') targetRatio = 4 / 3;
        else if (ratio === 'free') targetRatio = null;

        if (targetRatio) {
          if (origWidth / origHeight > targetRatio) {
            sourceH = origHeight;
            sourceW = origHeight * targetRatio;
          } else {
            sourceW = origWidth;
            sourceH = origWidth / targetRatio;
          }

          if (pos === 'center') {
            sourceX = (origWidth - sourceW) / 2;
            sourceY = (origHeight - sourceH) / 2;
          } else if (pos === 'top-left') {
            sourceX = 0;
            sourceY = 0;
          } else if (pos === 'bottom-right') {
            sourceX = origWidth - sourceW;
            sourceY = origHeight - sourceH;
          }
        }
      }

      let targetW = sourceW;
      let targetH = sourceH;

      // 2. Resize Processing
      const rSettings = item.resizeSettings;
      if (rSettings && rSettings.mode !== 'none') {
        if (rSettings.mode === 'width' && rSettings.width) {
          targetW = parseInt(rSettings.width);
          targetH = (sourceH / sourceW) * targetW;
        } else if (rSettings.mode === 'height' && rSettings.height) {
          targetH = parseInt(rSettings.height);
          targetW = (sourceW / sourceH) * targetH;
        } else if (rSettings.mode === 'percentage') {
          const scaleVal = (parseInt(rSettings.scale) || 50) / 100;
          targetW = sourceW * scaleVal;
          targetH = sourceH * scaleVal;
        } else if (rSettings.mode === 'custom') {
          const customW = parseInt(rSettings.width);
          const customH = parseInt(rSettings.height);
          if (rSettings.keepAspect) {
            if (customW && !customH) {
              targetW = customW;
              targetH = (sourceH / sourceW) * targetW;
            } else if (customH && !customW) {
              targetH = customH;
              targetW = (sourceW / sourceH) * targetH;
            } else if (customW && customH) {
              const ratio = Math.min(customW / sourceW, customH / sourceH);
              targetW = sourceW * ratio;
              targetH = sourceH * ratio;
            }
          } else {
            targetW = customW || sourceW;
            targetH = customH || sourceH;
          }
        }
      }

      canvas.width = targetW;
      canvas.height = targetH;
      ctx.drawImage(img, sourceX, sourceY, sourceW, sourceH, 0, 0, targetW, targetH);

      // Quantize colors for PNG if quality < 1.0 to achieve real size compression
      if (item.targetFormat === 'png' && item.quality < 1.0) {
        try {
          const imgData = ctx.getImageData(0, 0, targetW, targetH);
          const data = imgData.data;
          const q = item.quality;
          const step = Math.round(1 + Math.pow(1 - q, 1.5) * 63);
          if (step > 1) {
            for (let i = 0; i < data.length; i += 4) {
              if (data[i + 3] > 0) {
                data[i] = Math.min(255, Math.round(data[i] / step) * step);
                data[i + 1] = Math.min(255, Math.round(data[i + 1] / step) * step);
                data[i + 2] = Math.min(255, Math.round(data[i + 2] / step) * step);
              }
            }
            ctx.putImageData(imgData, 0, 0);
          }
        } catch (e) {
          console.error("PNG quantization failed:", e);
        }
      }

      let mimeType = 'image/jpeg';
      if (item.targetFormat === 'png') mimeType = 'image/png';
      else if (item.targetFormat === 'webp') mimeType = 'image/webp';
      else if (item.targetFormat === 'jpg' || item.targetFormat === 'jpeg') mimeType = 'image/jpeg';

      canvas.toBlob((blob) => {
        if (!blob) {
          setQueue(prev => prev.map(q => q.id === item.id ? { ...q, status: 'error', progress: 100 } : q));
          return;
        }

        if (item.compressedUrl && item.compressedUrl !== item.originalUrl) {
          URL.revokeObjectURL(item.compressedUrl);
        }

        let originalFormat = 'webp';
        if (item.file.type === 'image/png') originalFormat = 'png';
        else if (item.file.type === 'image/jpeg' || item.file.type === 'image/jpg') originalFormat = 'jpeg';
        else if (item.file.type === 'image/webp') originalFormat = 'webp';

        const isSameFormat = (item.targetFormat === originalFormat) || 
                             (item.targetFormat === 'jpeg' && originalFormat === 'jpeg') ||
                             (item.targetFormat === 'jpg' && originalFormat === 'jpeg');

        let finalBlob = blob;
        let finalSize = blob.size;
        let finalUrl = URL.createObjectURL(blob);
        let savings = Math.max(0, Math.round(((item.originalSize - blob.size) / item.originalSize) * 100));

        if (blob.size > item.originalSize && isSameFormat) {
          finalBlob = item.file;
          finalSize = item.originalSize;
          finalUrl = item.originalUrl;
          savings = 0;
        }

        setQueue(prev => prev.map(q => q.id === item.id ? {
          ...q,
          status: 'success',
          progress: 100,
          compressedBlob: finalBlob,
          compressedSize: finalSize,
          compressedSizeFormatted: formatBytes(finalSize),
          compressedUrl: finalUrl,
          savings: savings
        } : q));
      }, mimeType, item.quality);
    };

    img.onerror = () => {
      setQueue(prev => prev.map(q => q.id === item.id ? { ...q, status: 'error', progress: 100 } : q));
    };
  };

  // Uploaded files list handler (handles PDFs and images)
  const handleFiles = async (files) => {
    if (files.length === 0) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (route === 'pdf-to-image') {
      // PDF to Image flow
      const pdfFiles = Array.from(files).filter(f => f.type === 'application/pdf');
      if (pdfFiles.length === 0) {
        alert('Please select a valid PDF document.');
        return;
      }

      for (let fIdx = 0; fIdx < pdfFiles.length; fIdx++) {
        const file = pdfFiles[fIdx];
        const pdfUrl = URL.createObjectURL(file);
        
        try {
          const loadingTask = pdfjsLib.getDocument(pdfUrl);
          const pdf = await loadingTask.promise;
          const newItems = [];

          for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const viewport = page.getViewport({ scale: 2.0 }); // High quality 2x scale
            
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = viewport.width;
            canvas.height = viewport.height;

            const renderContext = { canvasContext: ctx, viewport: viewport };
            await page.render(renderContext).promise;

            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
            if (!blob) continue;

            const id = Date.now() + Math.random().toString(36).substr(2, 9);
            const item = {
              id,
              name: `${getFilenameWithoutExt(file.name)}_page_${pageNum}.png`,
              file: new File([blob], `${getFilenameWithoutExt(file.name)}_page_${pageNum}.png`, { type: 'image/png' }),
              originalSize: blob.size,
              originalSizeFormatted: formatBytes(blob.size),
              compressedSize: blob.size,
              compressedSizeFormatted: formatBytes(blob.size),
              savings: 0,
              originalUrl: URL.createObjectURL(blob),
              compressedUrl: URL.createObjectURL(blob),
              compressedBlob: blob,
              status: 'success',
              progress: 100,
              targetFormat: format === 'pdf' ? 'png' : format,
              quality: 0.95,
              resizeSettings: { mode: 'none' }
            };
            newItems.push(item);
          }

          if (newItems.length > 0) {
            setQueue(prev => [...prev, ...newItems]);
            if (!activePreviewId) setActivePreviewId(newItems[0].id);
          }
        } catch (e) {
          console.error(e);
          alert('Failed to parse PDF document pages.');
        } finally {
          URL.revokeObjectURL(pdfUrl);
        }
      }
    } else {
      // Standard image flow
      const newItems = [];
      const allowedMimeTypes = activeRouteConfig.accept.split(', ').map(type => type.trim());

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!validTypes.includes(file.type)) continue;
        
        // Strict routing filter (except compressor / home page)
        if (route !== '' && route !== 'compress-image' && route !== 'resize-image' && route !== 'crop-image' && route !== 'image-to-pdf') {
          if (!allowedMimeTypes.includes(file.type)) {
            alert(`Only files matching the format "${activeRouteConfig.accept}" are allowed on this page.`);
            continue;
          }
        }

        const id = Date.now() + Math.random().toString(36).substr(2, 9);
        
        let originalFormat = 'webp';
        if (file.type === 'image/png') originalFormat = 'png';
        else if (file.type === 'image/jpeg' || file.type === 'image/jpg') originalFormat = 'jpeg';
        else if (file.type === 'image/webp') originalFormat = 'webp';

        const isCompressionOrEditRoute = ['compress-image', 'resize-image', 'crop-image', ''].includes(route);
        const targetForm = isCompressionOrEditRoute ? originalFormat : activeRouteConfig.defaultFormat;

        const item = {
          id,
          name: file.name,
          file,
          originalSize: file.size,
          originalSizeFormatted: formatBytes(file.size),
          compressedSize: 0,
          compressedSizeFormatted: '...',
          savings: 0,
          originalUrl: URL.createObjectURL(file),
          compressedUrl: null,
          compressedBlob: null,
          status: 'pending',
          progress: 20,
          targetFormat: targetForm === 'pdf' ? 'jpeg' : targetForm, // default image format inside pdf is jpeg
          quality: quality / 100,
          resizeSettings: {
            mode: resizeMode,
            width: resizeWidth ? parseInt(resizeWidth) : null,
            height: resizeHeight ? parseInt(resizeHeight) : null,
            scale: resizeScale ? parseInt(resizeScale) : 50,
            keepAspect: keepAspect
          },
          cropSettings: {
            ratio: cropRatio,
            position: cropPosition
          }
        };
        newItems.push(item);
      }

      if (newItems.length > 0) {
        setQueue(prev => [...prev, ...newItems]);
        if (!activePreviewId) setActivePreviewId(newItems[0].id);
        newItems.forEach(item => setTimeout(() => runCanvasProcessing(item), 0));
      }
    }
  };

  // Apply tuning settings globally
  const applySettingsToAll = () => {
    if (queue.length === 0) return;

    setQueue(prev => prev.map(item => {
      const newItem = {
        ...item,
        targetFormat: format,
        quality: quality / 100,
        resizeSettings: {
          mode: resizeMode,
          width: resizeWidth ? parseInt(resizeWidth) : null,
          height: resizeHeight ? parseInt(resizeHeight) : null,
          scale: resizeScale ? parseInt(resizeScale) : 50,
          keepAspect: keepAspect
        },
        cropSettings: {
          ratio: cropRatio,
          position: cropPosition
        },
        status: 'processing',
        progress: 20
      };
      setTimeout(() => runCanvasProcessing(newItem), 0);
      return newItem;
    }));
  };

  // Download ZIP or PDF Document depending on the route type
  const triggerBatchDownload = async () => {
    const successfulItems = queue.filter(item => item.status === 'success');
    if (successfulItems.length === 0) return;

    if (route === 'image-to-pdf') {
      // PDF generation
      setIsZipping(true);
      try {
        const JsPDFClass = getJsPDF();
        if (!JsPDFClass) {
          alert('PDF generation module is still loading. Please try again in a few seconds.');
          setIsZipping(false);
          return;
        }
        const doc = new JsPDFClass();
        
        for (let i = 0; i < successfulItems.length; i++) {
          const item = successfulItems[i];
          if (i > 0) doc.addPage();
          
          // Render image onto PDF document page
          const imgData = await new Promise((resolve) => {
            const img = new Image();
            img.src = item.compressedUrl;
            img.onload = () => {
              const canvas = document.createElement('canvas');
              canvas.width = img.naturalWidth;
              canvas.height = img.naturalHeight;
              canvas.getContext('2d').drawImage(img, 0, 0);
              resolve(canvas.toDataURL('image/jpeg', 0.95));
            };
          });

          // PDF margins math (width: 210mm, height: 297mm standard A4 size)
          doc.addImage(imgData, 'JPEG', 10, 10, 190, 277);
        }
        
        doc.save(`optipic_document_${Date.now()}.pdf`);
      } catch (e) {
        console.error(e);
        alert('Failed to construct PDF document file.');
      } finally {
        setIsZipping(false);
      }
      return;
    }

    if (successfulItems.length === 1) {
      const item = successfulItems[0];
      const link = document.createElement('a');
      link.href = item.compressedUrl;
      link.download = `optipic_${getFilenameWithoutExt(item.name)}.${item.targetFormat}`;
      link.click();
      return;
    }

    setIsZipping(true);
    try {
      const zip = new JSZip();
      successfulItems.forEach(item => {
        const filename = `optipic_${getFilenameWithoutExt(item.name)}.${item.targetFormat}`;
        zip.file(filename, item.compressedBlob);
      });

      const blob = await zip.generateAsync({ type: 'blob' });
      const zipUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = zipUrl;
      link.download = `optipic_batch_${Date.now()}.zip`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(zipUrl), 1000);
    } catch (e) {
      console.error(e);
      alert('Failed to package ZIP archive.');
    } finally {
      setIsZipping(false);
    }
  };

  // Convert and auto-download flow for dedicated image converter routes
  const handleConvertAndDownload = async () => {
    if (queue.length === 0) return;
    setIsConverting(true);

    // Set all items in the queue to processing state
    setQueue(prev => prev.map(item => ({ ...item, status: 'processing', progress: 30 })));

    const processItem = (item) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = item.originalUrl;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          let origWidth = img.naturalWidth;
          let origHeight = img.naturalHeight;

          canvas.width = origWidth;
          canvas.height = origHeight;
          ctx.drawImage(img, 0, 0, origWidth, origHeight);

          let mimeType = 'image/jpeg';
          if (format === 'png') mimeType = 'image/png';
          else if (format === 'webp') mimeType = 'image/webp';
          else if (format === 'jpg' || format === 'jpeg') mimeType = 'image/jpeg';

          canvas.toBlob((blob) => {
            if (!blob) {
              setQueue(prev => prev.map(q => q.id === item.id ? { ...q, status: 'error', progress: 100 } : q));
              resolve({ ...item, status: 'error', progress: 100 });
              return;
            }

            const compUrl = URL.createObjectURL(blob);
            const savings = Math.max(0, Math.round(((item.originalSize - blob.size) / item.originalSize) * 100));

            const updatedItem = {
              ...item,
              status: 'success',
              progress: 100,
              compressedBlob: blob,
              compressedSize: blob.size,
              compressedSizeFormatted: formatBytes(blob.size),
              compressedUrl: compUrl,
              targetFormat: format,
              savings: savings
            };

            setQueue(prev => prev.map(q => q.id === item.id ? updatedItem : q));
            resolve(updatedItem);
          }, mimeType, 1.0);
        };
        img.onerror = () => {
          setQueue(prev => prev.map(q => q.id === item.id ? { ...q, status: 'error', progress: 100 } : q));
          resolve({ ...item, status: 'error', progress: 100 });
        };
      });
    };

    try {
      const processedItems = await Promise.all(queue.map(item => processItem(item)));
      const successfulItems = processedItems.filter(item => item.status === 'success');
      if (successfulItems.length === 0) {
        alert('All conversions failed.');
        return;
      }

      if (successfulItems.length === 1) {
        const item = successfulItems[0];
        const link = document.createElement('a');
        link.href = item.compressedUrl;
        link.download = `optipic_${getFilenameWithoutExt(item.name)}.${format}`;
        link.click();
      } else {
        const zip = new JSZip();
        successfulItems.forEach(item => {
          const filename = `optipic_${getFilenameWithoutExt(item.name)}.${format}`;
          zip.file(filename, item.compressedBlob);
        });
        const blob = await zip.generateAsync({ type: 'blob' });
        const zipUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = zipUrl;
        link.download = `optipic_batch_${Date.now()}.zip`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(zipUrl), 1000);
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred during conversion.');
    } finally {
      setIsConverting(false);
    }
  };

  // Delete individual item
  const deleteQueueItem = (id, e) => {
    e.stopPropagation();
    const item = queue.find(i => i.id === id);
    if (item) {
      URL.revokeObjectURL(item.originalUrl);
      if (item.compressedUrl && item.compressedUrl !== item.originalUrl) {
        URL.revokeObjectURL(item.compressedUrl);
      }
    }

    setQueue(prev => prev.filter(i => i.id !== id));
    if (activePreviewId === id) {
      const remaining = queue.filter(i => i.id !== id);
      setActivePreviewId(remaining.length > 0 ? remaining[0].id : null);
    }
  };

  // Clear entire queue
  const clearQueue = () => {
    queue.forEach(item => {
      URL.revokeObjectURL(item.originalUrl);
      if (item.compressedUrl && item.compressedUrl !== item.originalUrl) {
        URL.revokeObjectURL(item.compressedUrl);
      }
    });
    setQueue([]);
    setActivePreviewId(null);
  };

  // Math calculations
  let totalOrigSize = 0;
  let totalCompSize = 0;
  queue.forEach(item => {
    totalOrigSize += item.originalSize;
    totalCompSize += item.status === 'success' ? item.compressedSize : item.originalSize;
  });
  const savedBytes = Math.max(0, totalOrigSize - totalCompSize);
  const savedPercentage = totalOrigSize > 0 ? Math.round((savedBytes / totalOrigSize) * 100) : 0;

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a href="/compress-image" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
              {isConverterRoute(route) ? (
                <>
                  <ChevronsRight className="logo-icon" style={{ transform: 'rotate(0deg)' }} />
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center' }}>
                    {(() => {
                      const source = route.includes('png-to') ? 'PNG' : 
                                     route.includes('jpg-to') || route.includes('jpeg-to') ? 'JPG' : 
                                     route.includes('webp-to') ? 'WebP' : 
                                     route.includes('pdf-to') ? 'PDF' : 
                                     route.includes('image-to') ? 'Image' : 'Image';
                      const target = route.includes('-to-pdf') ? 'PDF' : 
                                     format === 'jpeg' || format === 'jpg' ? 'JPG' : 
                                     format === 'png' ? 'PNG' : 
                                     format === 'webp' ? 'WebP' : 'Image';
                      return (
                        <>
                          {source}
                          <span style={{ color: 'var(--primary)', margin: '0 0.4rem', fontSize: '1.35rem', fontWeight: 900 }}>➔</span>
                          {target}
                        </>
                      );
                    })()}
                  </span>
                </>
              ) : (
                <>
                  <Aperture className="logo-icon" />
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>OptiPic</span>
                </>
              )}
            </a>
            <span className="badge">11 Tools Online</span>
          </div>
          {route !== '' && (
            <a href="/compress-image" className="seo-link" style={{ textDecoration: 'none', fontSize: '0.85rem' }}>
              &larr; Back to Tools
            </a>
          )}
        </div>
        
        {/* Dynamic Route H1 Header */}
        {!isConverterRoute(route) && (
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', marginTop: '0.5rem', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
            {activeRouteConfig.h1}
          </h1>
        )}
        <p className="subtitle" style={{ marginTop: '0.25rem', fontSize: '0.9rem' }}>
          {activeRouteConfig.description}
        </p>

        {/* Popular links navigation capsules */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem', position: 'relative' }}>
          <a href="/compress-image" className={`seo-link ${route === 'compress-image' ? 'active' : ''}`}>⚡ Compressor</a>
          
          <div ref={dropdownRef} className="converter-dropdown-container" style={{ position: 'relative' }}>
            <button 
              onClick={() => setShowConverterDropdown(!showConverterDropdown)}
              className={`seo-link ${isConverterRoute(route) ? 'active' : ''}`}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.35rem', 
                cursor: 'pointer',
                background: isConverterRoute(route) ? 'var(--primary)' : 'var(--bg-card)',
                color: isConverterRoute(route) ? '#0f172a' : 'var(--text-muted)',
                border: '1px solid var(--border-color)',
                outline: 'none',
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '0.85rem',
                padding: '0.5rem 1.15rem',
                borderRadius: '9999px',
                transition: 'var(--transition)'
              }}
            >
              🔄 Converter <span style={{ fontSize: '0.65rem', marginLeft: '0.2rem' }}>▼</span>
            </button>
            
            {showConverterDropdown && (
              <div 
                className="dropdown-menu"
                style={{
                  position: 'absolute',
                  top: '125%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
                  zIndex: 100,
                  display: 'flex',
                  flexDirection: 'column',
                  width: '200px',
                  padding: '0.5rem',
                  gap: '0.25rem'
                }}
              >
                {[
                  { path: 'jpg-to-png', label: 'JPG to PNG' },
                  { path: 'png-to-jpg', label: 'PNG to JPG' },
                  { path: 'jpg-to-webp', label: 'JPG to WebP' },
                  { path: 'png-to-webp', label: 'PNG to WebP' },
                  { path: 'webp-to-jpg', label: 'WebP to JPG' },
                  { path: 'webp-to-png', label: 'WebP to PNG' },
                  { path: 'image-to-pdf', label: 'Image to PDF' },
                  { path: 'pdf-to-image', label: 'PDF to Image' },
                ].map(item => (
                  <a
                    key={item.path}
                    href={`/${item.path}`}
                    onClick={() => setShowConverterDropdown(false)}
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      textDecoration: 'none',
                      color: route === item.path ? 'var(--primary-text)' : 'var(--text-main)',
                      fontSize: '0.85rem',
                      fontWeight: route === item.path ? '700' : '500',
                      background: route === item.path ? 'var(--primary-glow)' : 'transparent',
                      textAlign: 'left',
                      transition: 'var(--transition)'
                    }}
                    onMouseEnter={(e) => {
                      if (route !== item.path) e.target.style.background = 'rgba(0,0,0,0.03)';
                    }}
                    onMouseLeave={(e) => {
                      if (route !== item.path) e.target.style.background = 'transparent';
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Switch Content */}
      <main style={{ minHeight: '60vh', marginTop: '1.5rem' }}>
        {route === '' && (
          /* Home State: Interactive Selection Grid */
          <section className="tool-dashboard-section">
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', textAlign: 'center', marginBottom: '2.5rem', color: 'var(--text-main)' }}>
              Select an Image Tool to Begin
            </h2>
            <div className="tool-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {toolCards.map(tool => (
                <a 
                  href={`#/${tool.id}`} 
                  key={tool.id} 
                  className="tool-card"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.75rem',
                    textDecoration: 'none',
                    color: 'var(--text-main)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    transition: 'var(--transition)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '2rem' }}>{tool.icon}</span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-main)' }}>
                      {tool.title}
                    </h3>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                    {tool.desc}
                  </p>
                </a>
              ))}
            </div>
          </section>
        )}

        {route === 'blog' && (
          /* Blog Catalog Section */
          <section className="blog-catalog-section">
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', textAlign: 'center', marginBottom: '2.5rem', color: 'var(--text-main)' }}>
              Latest Articles & Guides
            </h2>
            <div className="blog-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {Object.entries(blogArticles).map(([slug, article]) => (
                <a 
                  href={`#/blog/${slug}`} 
                  key={slug} 
                  className="blog-card"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.75rem',
                    textDecoration: 'none',
                    color: 'var(--text-main)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    transition: 'var(--transition)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{article.date} &bull; {article.readTime}</span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-main)', margin: 0 }}>
                    {article.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                    {article.intro}
                  </p>
                  <span style={{ color: 'var(--primary-text)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: 'auto' }}>
                    Read Article &rarr;
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {route.startsWith('blog/') && (() => {
          const slug = route.substring(5); // remove 'blog/'
          const article = blogArticles[slug];
          if (!article) {
            return (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <h3>Article Not Found</h3>
                <p><a href="#/blog" className="btn btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>Back to Blog</a></p>
              </div>
            );
          }
          return (
            <article className="blog-article-view" style={{ background: 'var(--bg-card)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
              <header style={{ marginBottom: '2rem' }}>
                <a href="#/blog" style={{ display: 'inline-block', marginBottom: '1rem', textDecoration: 'none', color: 'var(--primary-text)', fontWeight: 600 }}>&larr; Back to Blog</a>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>{article.title}</h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Published on {article.date} &bull; {article.readTime}
                </div>
              </header>
              <div className="divider" style={{ margin: '1.5rem 0' }}></div>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: 'var(--text-main)', marginBottom: '2rem', fontStyle: 'italic' }}>{article.intro}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {article.body.map((block, idx) => (
                  <div key={idx}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>{block.h3}</h3>
                    <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-muted)' }}>{block.p}</p>
                  </div>
                ))}
              </div>
            </article>
          );
        })()}

        {route !== '' && !route.startsWith('blog') && (
          /* Active Tool Workspace */
          <>
            {/* Hidden File Input */}
            <input 
              type="file" 
              ref={fileInputRef}
              multiple 
              accept={activeRouteConfig.accept}
              style={{ display: 'none' }}
              onChange={(e) => { handleFiles(e.target.files); e.target.value = ''; }}
            />

            {/* Upload Zone */}
            {queue.length === 0 && (
              <div 
                className={`upload-zone ${isDragOver ? 'dragover' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setIsDragOver(false); handleFiles(e.dataTransfer.files); }}
                onClick={() => fileInputRef.current.click()}
              >
                <div className="upload-content" onClick={(e) => e.stopPropagation()}>
                  <div className="upload-icon-container">
                    <UploadCloud className="upload-icon" />
                  </div>
                  <h3>Drag & drop your files here</h3>
                  <p>Accepts: {activeRouteConfig.accept.toUpperCase().replace(/IMAGE\//g, '').replace(/APPLICATION\//g, '').replace(/,/g, ', ')}</p>
                  <button className="btn btn-primary" onClick={() => fileInputRef.current.click()}>
                    <ImageIcon size={18} /> Browse Files
                  </button>
                </div>
              </div>
            )}

            {/* Empty State */}
            {queue.length === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '5rem 2rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', textAlign: 'center', marginTop: '1.5rem' }}>
                <ImageIcon size={48} style={{ color: 'var(--border-color)', marginBottom: '1.5rem' }} />
                <h3>No files added yet</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '360px', marginTop: '0.5rem' }}>
                  Drag & drop files here to start converting and optimizing.
                </p>
              </div>
            )}

            {/* Main Queue Dashboard */}
            {queue.length > 0 && (
              isImageConverterRoute(route) ? (
                <div className="converter-workspace" style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 360px',
                  gap: '1.5rem',
                  marginTop: '1.5rem'
                }}>
                  {/* Left panel: File Queue List */}
                  <div style={{
                    background: 'var(--bg-card)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-color)',
                    padding: '1.5rem',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                        <Layers size={18} /> Source Files ({queue.length})
                      </h3>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }} onClick={() => fileInputRef.current.click()}>
                          Add Files
                        </button>
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem', color: 'var(--danger)' }} onClick={clearQueue}>
                          Clear
                        </button>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {queue.map(item => (
                        <div key={item.id} style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.75rem 1rem',
                          background: 'var(--bg-main)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-color)'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                            <img src={item.originalUrl} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                            <div style={{ overflow: 'hidden' }}>
                              <p style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>{item.name}</p>
                              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{item.originalSizeFormatted}</p>
                            </div>
                          </div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            {item.status === 'success' && (
                              <span style={{ fontSize: '0.75rem', color: 'var(--success-text)', fontWeight: 700 }}>
                                Ready ({item.compressedSizeFormatted})
                              </span>
                            )}
                            {item.status === 'processing' && (
                              <span style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>
                                Converting...
                              </span>
                            )}
                            <button onClick={(e) => deleteQueueItem(item.id, e)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right panel: Compressor options and Convert button */}
                  <div style={{
                    background: 'var(--bg-card)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-color)',
                    padding: '1.5rem',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.25rem'
                  }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', margin: 0 }}>
                      <Sliders size={18} /> Convert Settings
                    </h3>
                    
                    {/* Format selection */}
                    <div className="tuning-group">
                      <label>Convert To</label>
                      <div className="select-wrapper">
                        <select 
                          value={format} 
                          onChange={(e) => {
                            const newFormat = e.target.value;
                            setFormat(newFormat);
                            
                            // Programmatically update route, URL path, page title, and SEO descriptions
                            const nextRoute = getNewRouteForTargetFormat(route, newFormat);
                            if (nextRoute !== route) {
                              window.history.pushState(null, '', `/${nextRoute}`);
                              setRoute(nextRoute);
                              
                              const config = seoRoutes[nextRoute] || seoRoutes[''];
                              document.title = config.title;
                              
                              const metaDesc = document.querySelector('meta[name="description"]');
                              if (metaDesc) metaDesc.setAttribute('content', config.description);

                              // Auto-configure resize settings based on route
                              if (nextRoute === 'resize-image') {
                                setResizeMode('percentage');
                              } else {
                                setResizeMode('none');
                              }

                              // Dynamic FAQ Schema injection
                              const existingScript = document.getElementById('seo-faq-schema');
                              if (existingScript) existingScript.remove();

                              if (config.seoText && config.seoText.faqs) {
                                const schemaData = {
                                  "@context": "https://schema.org",
                                  "@type": "FAQPage",
                                  "mainEntity": config.seoText.faqs.map(faq => ({
                                    "@type": "Question",
                                    "name": faq.q,
                                    "acceptedAnswer": {
                                      "@type": "Answer",
                                      "text": faq.a
                                    }
                                  }))
                                };
                                const script = document.createElement('script');
                                script.id = 'seo-faq-schema';
                                script.type = 'application/ld+json';
                                script.innerHTML = JSON.stringify(schemaData);
                                document.head.appendChild(script);
                              }
                            }
                          }}
                        >
                          <option value="jpeg">JPEG (.jpg)</option>
                          <option value="png">PNG (.png)</option>
                          <option value="webp">WebP (.webp)</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                      <button 
                        className="btn btn-primary" 
                        style={{ width: '100%', padding: '0.85rem 1.5rem', fontSize: '1.05rem', justifyContent: 'center' }}
                        onClick={handleConvertAndDownload}
                        disabled={isConverting}
                      >
                        {isConverting ? (
                          <>
                            <Loader className="spin" size={18} /> Converting...
                          </>
                        ) : (
                          <>
                            <Download size={18} /> Convert & Download
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <section className="gallery-section">
                    <div className="gallery-header">
                      <div className="gallery-title">
                        <Layers size={20} className="header-icon" />
                        <h2>Queue</h2>
                        <span className="gallery-stats">({queue.length} files)</span>
                      </div>
                      <div className="gallery-stats">
                        {route === 'image-to-pdf' ? 'PDF Export ready' : `Saved: ${formatBytes(savedBytes)} (-${savedPercentage}%)`}
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <button className="btn btn-secondary" onClick={() => fileInputRef.current.click()}>
                          <UploadCloud size={16} /> Add Files
                        </button>
                        <button className="btn btn-secondary" onClick={clearQueue}>
                          <Trash2 size={16} /> Clear
                        </button>
                        <button 
                          className="btn btn-success" 
                          onClick={triggerBatchDownload}
                          disabled={isZipping || queue.filter(item => item.status === 'success').length === 0}
                        >
                          {isZipping ? <Loader className="spin" size={16} /> : <Download size={16} />}
                          {route === 'image-to-pdf' ? 'Download PDF Document' : 'Download All Files'}
                        </button>
                      </div>
                    </div>

                    <div className="gallery-grid">
                      {queue.map(item => {
                        const isActive = item.id === activePreviewId;
                        const isSuccess = item.status === 'success';
                        const isProcessing = item.status === 'processing';
                        return (
                          <div 
                            key={item.id} 
                            className={`gallery-card ${item.status} ${isActive ? 'active' : ''}`}
                            onClick={() => setActivePreviewId(item.id)}
                          >
                            <div className="card-image-container">
                              <img src={item.originalUrl} alt={item.name} className="card-thumb" />
                              <div className="card-badges">
                                <span className="card-badge type-orig">{getFileExtension(item.name)}</span>
                                {route !== 'image-to-pdf' && <span className="card-badge type-dest">{item.targetFormat}</span>}
                                {isSuccess && route !== 'image-to-pdf' && <span className="card-badge saving">-{item.savings}%</span>}
                              </div>
                            </div>
                            <div className="card-filename" title={item.name}>{item.name}</div>
                            <div className="card-sizes">
                              <span>{item.originalSizeFormatted}</span>
                              {isSuccess && route !== 'image-to-pdf' ? (
                                <>
                                  <ChevronsRight size={12} />
                                  <span style={{ color: 'var(--success-text)', fontWeight: 700 }}>
                                    {item.compressedSizeFormatted}
                                  </span>
                                </>
                              ) : (
                                <span style={{ fontSize: '0.75rem' }}>
                                  {isProcessing ? 'Rendering...' : 'Ready'}
                                </span>
                              )}
                            </div>
                            <div className="card-btn-row" onClick={(e) => e.stopPropagation()}>
                              {isSuccess && route !== 'image-to-pdf' && (
                                <a 
                                  className="card-action-btn" 
                                  href={item.compressedUrl} 
                                  download={`optipic_${getFilenameWithoutExt(item.name)}.${item.targetFormat}`}
                                >
                                  <Download size={14} />
                                </a>
                              )}
                              <button className="card-action-btn delete" onClick={(e) => deleteQueueItem(item.id, e)}>
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <div className="card-progress-bar" style={{ width: `${item.progress}%` }}></div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* Settings panel details */}
                  {activeItem && (
                    <section className="comparison-section">
                      <div className="comparison-view-card">
                        <div className="comparison-view-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                          <div className="comparison-view-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Eye size={18} className="header-icon" />
                            <h3>Live Comparison Preview</h3>
                          </div>
                          <div style={{ display: 'flex', background: 'var(--bg-main)', padding: '0.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', gap: '0.25rem' }}>
                            <button 
                              onClick={() => setPreviewMode('adjacent')}
                              style={{
                                padding: '0.3rem 0.75rem',
                                border: 'none',
                                background: previewMode === 'adjacent' ? 'var(--primary)' : 'transparent',
                                color: previewMode === 'adjacent' ? '#ffffff' : 'var(--text-muted)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'var(--transition)'
                              }}
                            >
                              Side-by-Side
                            </button>
                            <button 
                              onClick={() => setPreviewMode('slider')}
                              style={{
                                padding: '0.3rem 0.75rem',
                                border: 'none',
                                background: previewMode === 'slider' ? 'var(--primary)' : 'transparent',
                                color: previewMode === 'slider' ? '#ffffff' : 'var(--text-muted)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'var(--transition)'
                              }}
                            >
                              Split Slider
                            </button>
                          </div>
                          <button className="close-btn" onClick={() => setActivePreviewId(null)}>
                            <X size={16} />
                          </button>
                        </div>
                        <div className="comparison-box" style={{ padding: previewMode === 'adjacent' ? '0.75rem' : '1rem' }}>
                          {activeItem.status === 'success' ? (
                            previewMode === 'slider' ? (
                              <ComparisonSlider 
                                beforeUrl={activeItem.originalUrl}
                                afterUrl={activeItem.compressedUrl}
                                beforeSizeText={activeItem.originalSizeFormatted}
                                afterSizeText={activeItem.compressedSizeFormatted}
                              />
                            ) : (
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', width: '100%' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                                    <span>Original</span>
                                    <span>{activeItem.originalSizeFormatted}</span>
                                  </div>
                                  <div className="slider-container" style={{ aspectRatio: '16/9', maxHeight: 'none', height: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <img src={activeItem.originalUrl} alt="Original" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', padding: '0.5rem' }} />
                                  </div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--success-text)' }}>
                                    <span>Compressed</span>
                                    <span>{activeItem.compressedSizeFormatted} (-{activeItem.savings}%)</span>
                                  </div>
                                  <div className="slider-container" style={{ aspectRatio: '16/9', maxHeight: 'none', height: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <img src={activeItem.compressedUrl} alt="Compressed" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', padding: '0.5rem' }} />
                                  </div>
                                </div>
                              </div>
                            )
                          ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '4rem 0' }}>
                              <Loader className="spin" size={32} style={{ color: 'var(--primary)' }} />
                              <p style={{ color: 'var(--text-muted)' }}>Processing edits...</p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Tuning dashboard details */}
                      <div className="tuning-panel">
                        <div className="tuning-title">
                          <Sliders size={18} className="header-icon" />
                          <h3>Adjust Output Settings</h3>
                        </div>
                        <div className="divider"></div>

                        {/* 1. Crop Options */}
                        {route === 'crop-image' && (
                          <>
                            <div className="tuning-group">
                              <label>Crop Aspect Preset</label>
                              <div className="select-wrapper">
                                <select 
                                  value={cropRatio} 
                                  onChange={(e) => {
                                    setCropRatio(e.target.value);
                                    handleTuningChange({ cropSettings: { ratio: e.target.value, position: cropPosition } });
                                  }}
                                >
                                  <option value="1:1">Square (1:1)</option>
                                  <option value="16:9">Widescreen (16:9)</option>
                                  <option value="4:3">Portrait (4:3)</option>
                                  <option value="free">Free (Full Image)</option>
                                </select>
                              </div>
                            </div>

                            <div className="tuning-group">
                              <label>Crop Position Alignment</label>
                              <div className="select-wrapper">
                                <select 
                                  value={cropPosition} 
                                  onChange={(e) => {
                                    setCropPosition(e.target.value);
                                    handleTuningChange({ cropSettings: { ratio: cropRatio, position: e.target.value } });
                                  }}
                                >
                                  <option value="center">Center Focus</option>
                                  <option value="top-left">Top-Left corner</option>
                                  <option value="bottom-right">Bottom-Right corner</option>
                                </select>
                              </div>
                            </div>
                            <div className="divider"></div>
                          </>
                        )}

                        {/* 2. Format selection */}
                        {route !== 'image-to-pdf' && (
                          <div className="tuning-group">
                            <label>Output Format</label>
                            <div className="select-wrapper">
                              <select 
                                value={format} 
                                onChange={(e) => {
                                  setFormat(e.target.value);
                                  handleTuningChange({ format: e.target.value });
                                }}
                              >
                                <option value="jpeg">JPEG (.jpg)</option>
                                <option value="png">PNG (.png)</option>
                                <option value="webp">WebP (.webp)</option>
                              </select>
                            </div>
                          </div>
                        )}

                        {/* 3. Quality slider */}
                        {route !== 'image-to-pdf' && (
                          <div className="tuning-group">
                            <div className="tuning-val-row">
                              <label>{format === 'png' ? 'Compression / Quality' : 'Quality'}</label>
                              <span className="val">{quality}%</span>
                            </div>
                            <input 
                              type="range" min="5" max="100" value={quality} className="slider-input"
                              onChange={(e) => setQuality(parseInt(e.target.value))}
                              onMouseUp={(e) => handleTuningChange({ quality: parseInt(e.target.value) })}
                              onTouchEnd={(e) => handleTuningChange({ quality: parseInt(e.target.value) })}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem' }}>
                              <span style={{ 
                                fontSize: '0.75rem', 
                                fontWeight: 600,
                                color: quality >= 85 ? 'var(--text-muted)' :
                                       quality >= 60 ? 'var(--success-text)' :
                                       quality >= 30 ? '#d97706' : 'var(--danger)'
                              }}>
                                {quality >= 85 ? '✨ High Quality' :
                                 quality >= 60 ? '⚡ Recommended Range' :
                                 quality >= 30 ? '⚖️ High Compression' :
                                 '⚠️ Max Compression'}
                              </span>
                              {activeItem.status === 'success' && (
                                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success-text)' }}>
                                  -{activeItem.savings}% Saved
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {route !== 'image-to-pdf' && <div className="divider"></div>}

                        {/* 4. Resizing details */}
                        {route !== 'image-to-pdf' && (
                          <>
                            <div className="tuning-group">
                              <label>Resize Options</label>
                              <div className="select-wrapper">
                                <select 
                                  value={resizeMode} 
                                  onChange={(e) => {
                                    setResizeMode(e.target.value);
                                    handleTuningChange({
                                      resizeSettings: {
                                        mode: e.target.value,
                                        width: e.target.value === 'width' || e.target.value === 'custom' ? resizeWidth : null,
                                        height: e.target.value === 'height' || e.target.value === 'custom' ? resizeHeight : null,
                                        scale: e.target.value === 'percentage' ? resizeScale : 50,
                                        keepAspect
                                      }
                                    });
                                  }}
                                >
                                  <option value="none">Do Not Resize</option>
                                  <option value="width">Target Width</option>
                                  <option value="height">Target Height</option>
                                  <option value="percentage">Scale Percentage</option>
                                  <option value="custom">Custom (W x H)</option>
                                </select>
                              </div>
                            </div>

                            {resizeMode === 'percentage' && (
                              <div className="tuning-group">
                                <label>Scale (%)</label>
                                <input 
                                  type="number" min="1" max="100" value={resizeScale}
                                  onChange={(e) => {
                                    setResizeScale(e.target.value);
                                    handleTuningChange({ resizeSettings: { mode: 'percentage', scale: e.target.value, keepAspect } });
                                  }}
                                />
                              </div>
                            )}

                            {resizeMode === 'width' && (
                              <div className="tuning-group">
                                <label>Width (px)</label>
                                <input 
                                  type="number" value={resizeWidth} placeholder="e.g. 1920"
                                  onChange={(e) => {
                                    setResizeWidth(e.target.value);
                                    handleTuningChange({ resizeSettings: { mode: 'width', width: e.target.value, keepAspect } });
                                  }}
                                />
                              </div>
                            )}

                            {resizeMode === 'height' && (
                              <div className="tuning-group">
                                <label>Height (px)</label>
                                <input 
                                  type="number" value={resizeHeight} placeholder="e.g. 1080"
                                  onChange={(e) => {
                                    setResizeHeight(e.target.value);
                                    handleTuningChange({ resizeSettings: { mode: 'height', height: e.target.value, keepAspect } });
                                  }}
                                />
                              </div>
                            )}

                            {resizeMode === 'custom' && (
                              <>
                                <div className="resize-subgrid">
                                  <div className="tuning-group">
                                    <label>Width</label>
                                    <input 
                                      type="number" value={resizeWidth} placeholder="Width"
                                      onChange={(e) => {
                                        setResizeWidth(e.target.value);
                                        handleTuningChange({ resizeSettings: { mode: 'custom', width: e.target.value, height: resizeHeight, keepAspect } });
                                      }}
                                    />
                                  </div>
                                  <div className="tuning-group">
                                    <label>Height</label>
                                    <input 
                                      type="number" value={resizeHeight} placeholder="Height"
                                      onChange={(e) => {
                                        setResizeHeight(e.target.value);
                                        handleTuningChange({ resizeSettings: { mode: 'custom', width: resizeWidth, height: e.target.value, keepAspect } });
                                      }}
                                    />
                                  </div>
                                </div>
                                <div className="tuning-group">
                                  <label className="aspect-ratio-label">
                                    <input 
                                      type="checkbox" checked={keepAspect}
                                      onChange={(e) => {
                                        setKeepAspect(e.target.checked);
                                        handleTuningChange({ resizeSettings: { mode: 'custom', width: resizeWidth, height: resizeHeight, keepAspect: e.target.checked } });
                                      }}
                                    />
                                    Keep aspect ratio
                                  </label>
                                </div>
                              </>
                            )}

                            <div className="divider"></div>
                          </>
                        )}

                        <button className="btn btn-secondary" onClick={applySettingsToAll} style={{ width: '100%', justifyContent: 'center' }}>
                          Apply Settings to All
                        </button>
                      </div>
                    </section>
                  )}
                </>
              )
            )}
          </>
        )}
      </main>

      {/* Related Tools Crawling Section (Shown on all pages) */}
      <section className="related-tools-section" style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
          Related Optimization Tools
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a href="/jpg-to-png" className="seo-link" style={{ padding: '0.5rem 1rem', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'var(--text-main)', fontSize: '0.9rem' }}>JPG to PNG</a>
          <a href="/png-to-jpg" className="seo-link" style={{ padding: '0.5rem 1rem', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'var(--text-main)', fontSize: '0.9rem' }}>PNG to JPG</a>
          <a href="/jpg-to-webp" className="seo-link" style={{ padding: '0.5rem 1rem', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'var(--text-main)', fontSize: '0.9rem' }}>JPG to WebP</a>
          <a href="/resize-image" className="seo-link" style={{ padding: '0.5rem 1rem', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'var(--text-main)', fontSize: '0.9rem' }}>Resize Image</a>
          <a href="/compress-image" className="seo-link" style={{ padding: '0.5rem 1rem', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'var(--text-main)', fontSize: '0.9rem' }}>Compress Image</a>
        </div>
      </section>

      {/* Dynamic SEO Text & FAQs Section */}
      {activeRouteConfig && activeRouteConfig.seoText && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem', padding: '2.5rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Info size={22} style={{ color: 'var(--primary)' }} />
              {activeRouteConfig.seoText.title}
            </h3>
            {(() => {
              const cleanKey = route === '' ? 'compress-image' : route.replace('convert-', '');
              const content = toolDescriptions[cleanKey] || activeRouteConfig.seoText.p1;
              return (
                <div 
                  className="seo-description-content"
                  style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.95rem', lineHeight: '1.7', display: 'flex', flexDirection: 'column', gap: '1rem' }}
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              );
            })()}
          </div>
          
          <div className="divider"></div>

          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <HelpCircle size={22} style={{ color: 'var(--primary)' }} />
              Frequently Asked Questions
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
              {activeRouteConfig.seoText.faqs.map((faq, index) => (
                <div key={index} style={{ background: 'var(--bg-main)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>{faq.q}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', lineHeight: '1.5' }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>&copy; 2026 OptiPic. 100% Secure & Client-Side. Created with <span className="heart-icon">&#9829;</span>.</p>
      </footer>
    </div>
  );
}
