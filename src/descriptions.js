export const toolDescriptions = {
  'compress-image': `
    <h2>Image Compressor: Complete Optimization Guide</h2>
    <p>Image compression is the essential process of reducing image file sizes to speed up website load times, save cellular bandwidth, and improve SEO performance. This guide explains how to balance compression, resize dimensions, and maintain visual quality.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> Lossy compression strips out imperceptible details to save up to 80% file size (JPEG/WebP), while Lossless compression preserves every single pixel perfectly but produces much larger files (PNG).
    </div>

    <section id="why-compress">
      <h2>Why Compress Images?</h2>
      <p>Optimizing your images is critical for modern web development. In the age of mobile browsing and Core Web Vitals, every kilobyte counts. Serving bloated, unoptimized images directly penalizes your search engine visibility and degrades user experience.</p>

      <h3>Boost Page Load Speed</h3>
      <p>Unoptimized images make up the majority of page weight. Compressing them accelerates your site's load speed, ensuring a fluid user experience. When users land on a website, they expect it to load in under two seconds. If large images block the rendering thread, visitors will bounce, resulting in lost conversions and lower engagement scores.</p>

      <h3>Improve SEO and Core Web Vitals</h3>
      <p>Search engines reward faster loading sites. Compressing assets lowers Largest Contentful Paint (LCP) scores and helps pass performance audits. Google uses page experience metrics as a direct ranking factor. By optimizing your image assets, you ensure your site ranks higher, experiences better indexing, and satisfies modern web speed criteria.</p>

      <h3>Save Bandwidth Costs</h3>
      <p>Lighter images consume less bandwidth on cellular networks and reduce server hosting traffic costs. For developers running high-traffic sites, bandwidth costs can compound rapidly. Compressed images reduce data transfer volumes, saving money for both site operators and visitors on limited mobile data plans.</p>

      <div class="article__warning">
        <strong>Privacy warning:</strong> OptiPic executes all compression locally inside your web browser. Your images are never uploaded to any servers, guaranteeing 100% data security.
      </div>
    </section>

    <section id="compression-table">
      <h2>Image Format Selection & Compression Modes</h2>
      <p>Choosing the correct file format is just as important as selecting the compression level. The table below lists the formats supported by our local image optimizer, detailing their characteristics and best use cases.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Format</th>
            <th>Compression Type</th>
            <th>Best Used For</th>
            <th>Avg. File Size Savings</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>WebP</td>
            <td>Lossy & Lossless (Super compact)</td>
            <td>General web images, illustrations, transparent assets</td>
            <td>60% - 85% compared to PNG</td>
          </tr>
          <tr>
            <td>JPEG / JPG</td>
            <td>Lossy (High details)</td>
            <td>Photographs, colorful banners, product listings</td>
            <td>50% - 80% compared to raw files</td>
          </tr>
          <tr>
            <td>PNG</td>
            <td>Lossless (No detail loss)</td>
            <td>Logos, text-heavy screenshots, icons with transparency</td>
            <td>10% - 30% via metadata cleaning</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="tech-details">
      <h2>Under the Hood: How Browser-Based Compression Works</h2>
      <p>OptiPic compresses images without sending them to a server. Instead, it utilizes standard HTML5 canvas APIs and modern browser JavaScript engines to process files locally. Here is what happens when you drop a file:</p>
      <h3>Local File Reading</h3>
      <p>When you select an image, the browser reads the file as an offline binary stream using the <code>FileReader</code> API. This converts the image file into a local Object URL, allowing visual rendering without network requests.</p>
      <h3>Canvas Rasterization</h3>
      <p>The image is drawn onto an offscreen canvas element. Drawing the image onto canvas allows our script to access individual pixel data and downscale dimensions proportionally if resizing options are configured.</p>
      <h3>Lossy Compression Encoding</h3>
      <p>We trigger the canvas method <code>toDataURL()</code> or <code>toBlob()</code> with target quality coefficients (ranging from 0.05 to 1.0). The browser's native engine encodes the canvas pixels into JPG or WebP using advanced mathematical transforms, outputting a highly optimized graphic ready for immediate download.</p>
    </section>

    <section id="how-to">
      <h2>How to Compress Images Online</h2>
      <p>Our client-side optimizer makes image compression simple and secure. Follow these steps to optimize your visuals:</p>
      <ol>
        <li><strong>Select files</strong> — Drag and drop your JPG, PNG, or WebP files into the upload zone, or click standard browser file pickers to queue files.</li>
        <li><strong>Fine-tune settings</strong> — Adjust the quality slider (we recommend 75%-80%) and resize options to find the perfect size-to-quality balance.</li>
        <li><strong>Preview changes</strong> — Use the visual split-slider comparison tool to inspect the compressed file next to the original asset, ensuring clarity is maintained.</li>
        <li><strong>Save results</strong> — Click download on the active preview card, or batch package all files into a single ZIP archive file.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Setting compression quality to 75%-80% typically yields a file size reduction of over 70% with absolutely no visible loss of details.
      </div>
    </section>
  `,

  'png-to-jpg': `
    <h2>PNG to JPG: Complete Conversion Guide</h2>
    <p>Converting PNG to JPG is a common need when you want to reduce file sizes for photography or web publishing. This guide explains when and why to convert, and how to do it securely in your browser.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> PNG is a lossless format (larger files, perfect quality preservation, supports transparency), while JPG uses lossy compression (smaller files, some quality loss, no transparency support).
    </div>

    <section id="why-convert">
      <h2>Why Convert PNG to JPG?</h2>
      <p>There are several key reasons to convert your PNG files to JPG format. While PNG is ideal for design layouts, JPG is the undisputed standard for digital photography distribution and general web viewing.</p>

      <h3>Significantly Reduce File Size</h3>
      <p>PNG compression is lossless, which means files can be extremely large, especially for high-resolution images. Converting photos to JPG can reduce file sizes by up to 80-90% without visible quality degradation. This allows you to store thousands of additional images on your storage disks and email them without reaching message size limits.</p>

      <h3>Boost Web Load Times</h3>
      <p>Lighter images load much faster on web pages. Serving JPGs instead of large PNGs improves PageSpeed scores, satisfies Google SEO rankings, and saves cellular bandwidth for your visitors. Pages loaded with heavy PNGs feel sluggish, causing mobile visitors on weaker connections to abandon your site.</p>

      <h3>Universal Compatibility</h3>
      <p>JPG is supported by virtually all platforms, web browsers, document editors, operating systems, and social media sites, making it the most shared image format online. Certain platforms reject PNG files or display them incorrectly, making JPG the safest formatting choice.</p>

      <div class="article__warning">
        <strong>Transparency warning:</strong> PNG supports transparency, but JPG does not. When converting transparent PNGs to JPG, transparent areas are automatically filled with white background.
      </div>
    </section>

    <section id="png-vs-jpg">
      <h2>PNG vs JPG: Which Format to Use?</h2>
      <p>Understanding which format is suited for your specific task saves time and prevents unwanted blur. The table below outlines common application scenarios for both formats.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Use PNG When...</th>
            <th>Use JPG When...</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Image needs transparent areas (logos, transparent badges)</td>
            <td>Storing digital photographs and portraits</td>
          </tr>
          <tr>
            <td>Quality must be preserved exactly (vector assets, textures)</td>
            <td>File size optimization is the primary goal</td>
          </tr>
          <tr>
            <td>Image contains text or UI elements (charts, diagrams)</td>
            <td>Sharing images on social media and chat apps</td>
          </tr>
          <tr>
            <td>Screenshots and software user interfaces</td>
            <td>Email attachments and website article graphics</td>
          </tr>
          <tr>
            <td>Logos, banners, and typography graphics</td>
            <td>Web images requiring quick viewport renders</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="conversion-tech">
      <h2>Technical Specifications of PNG to JPG Conversion</h2>
      <p>The conversion process is executed locally inside your web browser. This ensures that your files are never transmitted across the network, remaining entirely private. Our tool utilizes the canvas raster context to redraw the PNG file details. Since JPG does not support alpha transparency channels, our conversion engine fills transparent pixels with a solid white background color before exporting the compressed file stream.</p>
      <h3>Color Gamut Preservation</h3>
      <p>Our renderer preserves original RGB color values during the format conversion, ensuring that skin tones, landscape hues, and details remain true to the source file. The file is rendered at full 24-bit color depth (8 bits per channel), which prevents color banding on colorful gradients.</p>
    </section>

    <section id="how-to">
      <h2>How to Convert PNG to JPG</h2>
      <p>Our client-side converter makes the process fast, safe, and private:</p>
      <ol>
        <li><strong>Select files</strong> — Click SELECT FILES or drag and drop PNG images into the drop area. You can upload multiple files at once.</li>
        <li><strong>Review settings</strong> — The tool is optimized to render files at maximum quality without resizing, keeping files "same as it is".</li>
        <li><strong>Convert & Download</strong> — Click the Convert & Download button. The tool processes files instantly in local RAM and triggers browser downloads.</li>
        <li><strong>ZIP Export</strong> — If multiple files were uploaded, you can download all output JPEGs packaged inside a single ZIP file.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> All processing is done offline using browser canvas buffers. Your photos never leave your device, ensuring 100% data privacy.
      </div>
    </section>
  `,

  'jpg-to-png': `
    <h2>JPG to PNG: Complete Conversion Guide</h2>
    <p>Converting JPG to PNG is a common need when you require lossless image quality, text legibility, or need to prepare files for transparent editing. This guide explains when and why to convert, and how to do it securely in your browser.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> JPG uses lossy compression (smaller files, some quality loss), while PNG is lossless (larger files, perfect quality preservation) and supports transparency.
    </div>

    <section id="why-convert">
      <h2>Why Convert JPG to PNG?</h2>
      <p>There are several important reasons to convert JPG files to PNG format. Although PNG files are typically larger, their lossless structure is essential for graphic design and professional document workflows.</p>

      <h3>Preserve Quality During Editing</h3>
      <p>Every time you edit and save a JPG, it gets compressed again, gradually degrading quality (a phenomenon known as generation loss). PNG files don't lose quality when saved, making them ideal for images that need multiple rounds of editing and saving in design packages.</p>

      <h3>Prepare for Transparency</h3>
      <p>If you plan to remove backgrounds or add transparent areas in photo editing software, you need to work with PNG. JPG doesn't support transparency—every pixel must have a color. Converting the file to PNG prepares the file template to support alpha layers.</p>

      <h3>Better for Graphics and Text</h3>
      <p>PNG handles sharp edges, text, and solid colors much better than JPG. Converting screenshots, diagrams, or images with text to PNG prevents the fuzzy artifacts that JPG compression creates around high-contrast details.</p>

      <div class="article__warning">
        <strong>Important:</strong> Converting JPG to PNG won't restore quality that was already lost during JPG compression. The PNG will perfectly preserve the current state of the image, including any existing artifacts.
      </div>
    </section>

    <section id="jpg-vs-png">
      <h2>JPG vs PNG: Which Format to Use?</h2>
      <p>The table below summarizes the key trade-offs between JPG and PNG formats, helping you determine when to convert your assets.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Use JPG When...</th>
            <th>Use PNG When...</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Storing photographs and portraits</td>
            <td>Image needs transparent areas</td>
          </tr>
          <tr>
            <td>File size is critical for storage</td>
            <td>Quality must be preserved exactly</td>
          </tr>
          <tr>
            <td>Sharing on social media and messaging apps</td>
            <td>Image contains text, symbols, or UI elements</td>
          </tr>
          <tr>
            <td>Email attachments and website posts</td>
            <td>Screenshots and technical diagrams</td>
          </tr>
          <tr>
            <td>Web images (with WebP alternative)</td>
            <td>Logos, brands, and typography graphics</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="technical-details">
      <h2>The Mechanics of JPG to PNG Conversion</h2>
      <p>Our client-side tool loads the JPG image and converts it into an uncompressed canvas bitmap. It then encodes this bitmap into a portable network graphics (PNG) file stream. This process is lossless, meaning that no further details are stripped from the image during encoding. The output PNG file represents the exact pixel configuration of the input JPEG, formatted as a lossless array.</p>
      <h3>File Size Implications</h3>
      <p>Be aware that converting a JPG to PNG will usually increase the file size significantly. Because PNG utilizes lossless DEFLATE compression instead of lossy cosine transforms, the resulting file will be heavier. This is completely normal and is the trade-off for preserving pixel-perfect visual data during subsequent editing steps.</p>
    </section>

    <section id="how-to">
      <h2>How to Convert JPG to PNG</h2>
      <p>Our converter makes the process fast and private:</p>
      <ol>
        <li><strong>Select files</strong> — Click SELECT FILES or drag and drop JPG images into the drop area.</li>
        <li><strong>Render</strong> — The tool configures the target extension to PNG automatically.</li>
        <li><strong>Convert</strong> — Click Convert & Download to process your images instantly in your browser.</li>
        <li><strong>Save</strong> — Save individual files or download everything as a ZIP folder.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Converting to PNG will increase file size significantly—sometimes 5-10x larger. This is normal and expected because PNG doesn't use lossy compression.
      </div>
    </section>
  `,

  'jpg-to-webp': `
    <h2>JPG to WebP: Complete Conversion Guide</h2>
    <p>WebP is a modern graphic format developed by Google to replace classic JPEG files. Converting JPG to WebP shrinks file sizes by 30% or more, letting pages load faster on mobile networks.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> WebP uses superior compression techniques compared to JPG, generating noticeably smaller files at equivalent visual details.
    </div>

    <section id="why-convert">
      <h2>Why Convert JPG to WebP?</h2>
      <p>Key performance advantages of WebP format conversion make it the preferred format for modern web engineering. Google actively recommends WebP for search optimization.</p>

      <h3>Enormous Bandwidth Savings</h3>
      <p>WebP images are typically 30% smaller than JPEGs. Converting your assets lowers page weights, directly speeding up load times. For websites with large galleries or catalog pages, this translates to megabytes of data saved on every page load.</p>

      <h3>Full Compatibility</h3>
      <p>WebP is fully supported by Chrome, Safari, Firefox, Edge, and Shopify, making it safe for general web deployment. Legacy browsers that do not support WebP can be served JPEGs using simple HTML5 <code>&lt;picture&gt;</code> fallback tags.</p>

      <h3>Google Pagespeed Boost</h3>
      <p>Google Lighthouse audits flag legacy formats and recommend WebP conversion to hit 100/100 performance marks. Sites using WebP pass LCP requirements much more easily, resulting in organic traffic improvements.</p>

      <div class="article__warning">
        <strong>Privacy warning:</strong> All conversion processes run offline inside your web browser. Your files are never sent to third-party hosting systems.
      </div>
    </section>

    <section id="webp-comparison">
      <h2>Format Size Comparison Matrix</h2>
      <p>The matrix below compares average sizes and savings when converting legacy image formats into modern WebP containers.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Format Target</th>
            <th>Average Savings</th>
            <th>Compatibility</th>
            <th>Ideal Quality Setting</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>JPG to WebP</td>
            <td>~30% size reduction</td>
            <td>100% Modern Web Browsers</td>
            <td>75% - 80% Quality</td>
          </tr>
          <tr>
            <td>PNG to WebP</td>
            <td>~70-80% size reduction</td>
            <td>100% Modern Web Browsers</td>
            <td>Lossless (Alpha support)</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="tech-encoding">
      <h2>Encoding Technologies Behind WebP</h2>
      <p>WebP relies on predictive coding to encode images. It uses pixel block analysis from neighboring sectors to predict the values of subsequent pixel groups, encoding only the difference between pixels rather than the pixels themselves. This predictive algorithm is much more efficient than the block DCT method used by JPEG, allowing WebP to preserve sharp borders and colors at extremely low file weights.</p>
    </section>

    <section id="how-to">
      <h2>How to Convert JPG to WebP</h2>
      <p>Convert your photos instantly with these steps:</p>
      <ol>
        <li><strong>Select files</strong> — Drag and drop your JPG assets into the upload dropzone.</li>
        <li><strong>Process</strong> — The converter will default to WebP format, maintaining the original pixel resolution.</li>
        <li><strong>Convert</strong> — Click Convert & Download to encode as WebP in your browser memory.</li>
        <li><strong>Save</strong> — Download individual WebP files or batch package as a ZIP file.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Use WebP for all blog posts and content images to keep mobile data usage low for your readers.
      </div>
    </section>
  `,

  'png-to-webp': `
    <h2>PNG to WebP: Complete Conversion Guide</h2>
    <p>PNG is excellent for transparent graphic elements, but it is often heavy. Converting PNG to WebP keeps background transparency layers intact while shrinking the size up to 80%.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> WebP supports the same transparent alpha layers as PNG but wraps them in a modern compression wrapper to reduce file size.
    </div>

    <section id="why-convert">
      <h2>Why Convert PNG to WebP?</h2>
      <p>Converting from PNG to WebP provides the best of both worlds: you preserve the transparent background layers required for site graphics while achieving the file size of compressed JPEGs.</p>

      <h3>Retain Background Transparency</h3>
      <p>WebP supports alpha transparency channels, making it a perfect drop-in replacement for transparent website UI elements, floating logos, and product graphics.</p>

      <h3>Massive Size Cuts</h3>
      <p>Lossless PNG files are heavy. Converting to WebP produces size reductions of 70% or more, accelerating LCP rendering and boosting mobile user satisfaction scores.</p>

      <h3>Perfect Vector Coding</h3>
      <p>WebP compression maintains sharp edges and solid blocks of color, avoiding the fuzzy artifacts that standard JPG compression creates around text blocks and vector logos.</p>

      <div class="article__warning">
        <strong>Notice:</strong> High-resolution vector screenshots converted to WebP are lossless and keep clean lines intact.
      </div>
    </section>

    <section id="png-webp-table">
      <h2>Format Specifications</h2>
      <p>Below is a comparative specifications sheet of PNG and WebP, showcasing transparency, compression, and weight traits.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>PNG</th>
            <th>WebP</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Transparency Support</td>
            <td>Yes (Full Alpha Channel)</td>
            <td>Yes (Full Alpha Channel)</td>
          </tr>
          <tr>
            <td>Compression Type</td>
            <td>Lossless Only</td>
            <td>Lossless & Lossy Options</td>
          </tr>
          <tr>
            <td>File Size Weight</td>
            <td>Heavy (Uncompressed feel)</td>
            <td>Extremely Light</td>
          </tr>
          <tr>
            <td>Web Performance Rating</td>
            <td>Poor (Bloats LCP times)</td>
            <td>Excellent (Optimized)</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="transparency-handling">
      <h2>How Transparency is Maintained</h2>
      <p>During the conversion from PNG to WebP, our client-side encoder extracts the alpha transparency map from the PNG container. Instead of discarding this layer, the browser's WebP writer encodes it using lossless entropy coding. This ensures that when the WebP is loaded on your webpage, it overlays perfectly on top of colored backgrounds without blocky borders or white backgrounds.</p>
    </section>

    <section id="how-to">
      <h2>How to Convert PNG to WebP</h2>
      <p>Step-by-step conversion workflow:</p>
      <ol>
        <li><strong>Upload</strong> — Drag and drop PNG files into the file drop area.</li>
        <li><strong>Configure</strong> — Target extension will default to WebP. Keep quality settings as is.</li>
        <li><strong>Convert</strong> — Click Convert & Download to compress to WebP format locally.</li>
        <li><strong>Download</strong> — Save files directly or as a ZIP package.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Replace floating website logos and graphics with WebPs to save kilobytes on every page load.
      </div>
    </section>
  `,

  'webp-to-jpg': `
    <h2>WebP to JPG: Complete Conversion Guide</h2>
    <p>WebP provides great web compression, but it can suffer from format compatibility issues in legacy offline software. Converting WebP back to JPG ensures maximum compatibility.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> WebP is optimized for web browsers, whereas JPG is universally supported by legacy editors, printing companies, and older systems.
    </div>

    <section id="why-convert">
      <h2>Why Convert WebP to JPG?</h2>
      <p>Converting WebP back to the classic JPEG format is necessary when working in offline desktop environments, printing documents, or uploading assets to legacy databases.</p>

      <h3>Universal System Support</h3>
      <p>JPG works with print design layouts, office suites, document editors, and older devices that do not support modern formats. It is the absolute standard for photo sharing across offline platforms.</p>

      <h3>Streamlined Graphic Editing</h3>
      <p>Many older graphic software packages do not support direct importing of WebP files, requiring JPG format conversion before you can open and edit your graphics.</p>

      <h3>Solid Background Support</h3>
      <p>JPEG is the standard format for printing and photograph development, offering predictable CMYK conversions and color outputs on commercial printing presses.</p>

      <div class="article__warning">
        <strong>Transparency warning:</strong> JPEG does not support transparency. Transparent areas in WebP are automatically filled with white in the output JPG.
      </div>
    </section>

    <section id="webp-jpg-table">
      <h2>Compatibility Checklist</h2>
      <p>The checklist below displays WebP and JPG support across different operating systems, devices, and design software.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Platform</th>
            <th>WebP Support</th>
            <th>JPG Support</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Modern Web Browsers (Chrome, Safari, Firefox)</td>
            <td>100% Natively Supported</td>
            <td>100% Natively Supported</td>
          </tr>
          <tr>
            <td>Legacy Offline Programs (Office 2013, old Photoshop)</td>
            <td>Limited / Requires Plugins</td>
            <td>100% Natively Supported</td>
          </tr>
          <tr>
            <td>Print Layout Software (InDesign, Quark)</td>
            <td>Very Limited</td>
            <td>100% Natively Supported</td>
          </tr>
          <tr>
            <td>Desktop OS Image Previewers (Older Windows/macOS)</td>
            <td>Requires Updates</td>
            <td>100% Natively Supported</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="rendering-math">
      <h2>How the Conversion is Handled</h2>
      <p>Our tool loads the WebP binary stream, renders the canvas context, and uses the browser's JPEG encoder to write the file. The raster grid is flattened. Since WebP files are already compressed, converting them back to JPG does not restore original raw camera details, but our tool uses a quality coefficient of 1.0 (100% quality) during the JPEG render to ensure no further compression loss is introduced.</p>
    </section>

    <section id="how-to">
      <h2>How to Convert WebP to JPG</h2>
      <p>Convert your files instantly:</p>
      <ol>
        <li><strong>Select files</strong> — Drag and drop WebP images into the upload area.</li>
        <li><strong>Review</strong> — The workspace loads files and sets destination format to JPG automatically.</li>
        <li><strong>Convert</strong> — Click Convert & Download to render as JPG.</li>
        <li><strong>Save</strong> — Save files locally to your device or download a ZIP folder.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Choose JPG when printing graphics or sharing media with clients who have legacy operating systems.
      </div>
    </section>
  `,

  'webp-to-png': `
    <h2>WebP to PNG: Complete Conversion Guide</h2>
    <p>Convert WebP graphics back to lossless PNG transparency files. WebP files are often lossy, but converting them to PNG prepares them for detail editing iterations in design suites.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> WebP is a compressed web-delivery format, while PNG is a lossless design format that preserves transparency layers.
    </div>

    <section id="why-convert">
      <h2>Why Convert WebP to PNG?</h2>
      <p>Converting WebP to PNG is essential when you need to extract web graphics to edit them in high-end design software, preserving transparency layers and preventing generation loss.</p>

      <h3>Preserve Alpha Layers</h3>
      <p>If you have transparent web graphics in WebP, converting to PNG keeps those alpha layers intact for use in software like Photoshop, Illustrator, or Figma without issues.</p>

      <h3>Generation Loss Prevention</h3>
      <p>PNG format is lossless. Editing and saving PNGs repeatedly will not introduce compression blocks or blur graphics, keeping your workspaces clean.</p>

      <h3>Vector Software Import</h3>
      <p>Many vector programs require PNG structures for imports, texture mapping, and 3D modeling pipelines, rejecting modern WebP formats.</p>

      <div class="article__warning">
        <strong>Important:</strong> Converting a lossy WebP to PNG will not restore detail lost in original compression, but it prevents further detail loss.
      </div>
    </section>

    <section id="transparency-table">
      <h2>Transparency & Layer Support Matrix</h2>
      <p>Check how different image channels are mapped and preserved during the conversion process from WebP to PNG format.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Channel type</th>
            <th>WebP Input</th>
            <th>PNG Output</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>RGB Color Channels</td>
            <td>Preserved</td>
            <td>Preserved</td>
            <td>100% Accurate</td>
          </tr>
          <tr>
            <td>Alpha Channel (Transparency)</td>
            <td>Preserved</td>
            <td>Preserved</td>
            <td>100% Accurate</td>
          </tr>
          <tr>
            <td>Exif Metadata</td>
            <td>Stripped</td>
            <td>Cleaned</td>
            <td>Privacy Shielded</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="png-encoding">
      <h2>Lossless PNG Re-encoding Details</h2>
      <p>When you trigger the conversion, our code processes the WebP graphic using the browser's local canvas context. The color data and transparency values of every single pixel are mapped onto a temporary buffer. This buffer is then exported as a PNG stream using the DEFLATE compression method. The output PNG represents the pixel-perfect representation of the source WebP, ready for professional edit cycles.</p>
    </section>

    <section id="how-to">
      <h2>How to Convert WebP to PNG</h2>
      <p>Bypass server uploads and convert locally:</p>
      <ol>
        <li><strong>Select files</strong> — Drag and drop WebP assets into the workspace.</li>
        <li><strong>Verify</strong> — Confirm that the target format dropdown is set to PNG.</li>
        <li><strong>Convert</strong> — Click Convert & Download to transform into PNG in your browser.</li>
        <li><strong>Save</strong> — Download individual PNGs or batch zip archives.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Use PNG for files that need to be edited multiple times to maintain visual clarity.
      </div>
    </section>
  `,

  'resize-image': `
    <h2>Image Resizer: Dimension Optimization Guide</h2>
    <p>Resizing image resolutions is one of the most effective ways to lower page weights. This guide teaches you how to scale dimensions proportionally, reduce file weight, and prevent visual distortion.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> Resizing downscales the absolute pixel resolution (e.g. 4000px to 1000px) which shrinks file size exponentially, while Compression strips metadata and details.
    </div>

    <section id="why-resize">
      <h2>Why Resize Images?</h2>
      <p>Resizing images to fit the exact container dimensions of your website prevents browsers from having to downscale large files on the fly, saving CPU power and load time.</p>

      <h3>Optimize Viewport Weight</h3>
      <p>Serving a 4000px photo inside an 800px display box is highly inefficient. Resizing matches the display requirements, saving bandwidth and improving mobile rendering times.</p>

      <h3>Improve Mobile Page Speeds</h3>
      <p>Smaller dimensions load faster on mobile devices, preventing layout shift (CLS) and boosting Google Core Web Vitals scores.</p>

      <h3>Standardize Asset Sizes</h3>
      <p>Scale image dimensions to match standard social media post headers, blog card layouts, email newsletters, and product listings.</p>

      <div class="article__warning">
        <strong>Notice:</strong> Keep the aspect ratio checkbox checked to prevent stretching or squashing elements when resizing.
      </div>
    </section>

    <section id="resize-modes">
      <h2>Resizing Scaling Modes</h2>
      <p>Our tool supports multiple resizing modes to adapt to various design and publishing workflows.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Scaling Mode</th>
            <th>Parameters</th>
            <th>Best For</th>
            <th>How It Works</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Percentage Scale</td>
            <td>1% to 100% proportionally</td>
            <td>Quick general scale cuts</td>
            <td>Reduces width and height by a relative fraction</td>
          </tr>
          <tr>
            <td>Target Width</td>
            <td>Width in px (Auto height)</td>
            <td>Fitting sidebar layouts and blog columns</td>
            <td>Locks width, calculates height automatically to preserve ratio</td>
          </tr>
          <tr>
            <td>Target Height</td>
            <td>Height in px (Auto width)</td>
            <td>Fitting slider banners and list items</td>
            <td>Locks height, calculates width automatically to preserve ratio</td>
          </tr>
          <tr>
            <td>Custom Dimensions</td>
            <td>Width & Height in px</td>
            <td>Strict layout templates</td>
            <td>Allows setting independent values (requires unchecked aspect ratio)</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="resizing-interpolation">
      <h2>Pixel Interpolation & Downscaling Quality</h2>
      <p>When downscaling images, browsers use built-in interpolation algorithms (like bi-cubic or bilinear filtering) to merge adjacent pixels together. This prevents the pixelation and jagged lines that simple nearest-neighbor scaling causes. OptiPic utilizes offscreen canvas elements to leverage the browser's hardware-accelerated interpolation, yielding smooth curves and crisp text even when downscaling images by 50% or more.</p>
    </section>

    <section id="how-to">
      <h2>How to Resize Image Dimensions</h2>
      <p>Resize images offline in your browser:</p>
      <ol>
        <li><strong>Select files</strong> — Drag and drop images into the drop area.</li>
        <li><strong>Adjust scaling</strong> — Pick a resizing mode (percentage, width, height) and enter target values.</li>
        <li><strong>Check Aspect</strong> — Ensure "Keep aspect ratio" is enabled to prevent visual distortion.</li>
        <li><strong>Save</strong> — Download resized files locally or package them as a ZIP.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Downsizing image width by 50% reduces total pixel counts (and overall file size) by roughly 75%.
      </div>
    </section>
  `,

  'crop-image': `
    <h2>Image Cropper: Visual Composition Guide</h2>
    <p>Cropping removes layout borders, focuses on main subjects, and changes aspect ratios to fit profile photo boxes, headers, and social grids.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> Cropping trims outer pixel columns to adjust ratios and frame details, whereas Resizing changes scale without changing content.
    </div>

    <section id="why-crop">
      <h2>Why Crop Images?</h2>
      <p>Proper cropping is an essential part of graphic design and photography composition. It allows you to emphasize your main subject and fit layout templates perfectly.</p>

      <h3>Focus on Key Subjects</h3>
      <p>Cut out distracting background details and focus on the main topic in the frame. This draws the viewer's eye to the key element and makes your layout look professional.</p>

      <h3>Standardize Aspect Ratios</h3>
      <p>Crop images to clean square blocks for profile boxes, widescreen 16:9 ratios for slides, or classic portrait sizes to maintain alignment across cards.</p>

      <h3>Fit Layout Containers</h3>
      <p>Remove white margins and borders to fit layouts without stretching or squashing the image, which can look amateurish.</p>

      <div class="article__warning">
        <strong>Important:</strong> Cropping removes image details permanently in the output file, helping lower dimensions and sizes.
      </div>
    </section>

    <section id="crop-presets">
      <h2>Common Aspect Ratio Presets</h2>
      <p>Use the presets below to format your photos for common social media and blogging platforms.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Aspect Preset</th>
            <th>Ratio Dimensions</th>
            <th>Standard Use Case</th>
            <th>Visual Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Square (1:1)</td>
            <td>Equal Width and Height</td>
            <td>Avatars, social media posts, thumbnails</td>
            <td>Balanced focus, great for faces and products</td>
          </tr>
          <tr>
            <td>Widescreen (16:9)</td>
            <td>16 units wide, 9 units high</td>
            <td>YouTube thumbnails, banners, slides</td>
            <td>Cinematic, landscape-friendly horizontal view</td>
          </tr>
          <tr>
            <td>Portrait (4:3)</td>
            <td>4 units wide, 3 units high</td>
            <td>Classic print photos, portraits</td>
            <td>Traditional layout, natural vertical frame</td>
          </tr>
          <tr>
            <td>Free Crop</td>
            <td>Variable custom select</td>
            <td>Custom design templates</td>
            <td>Allows full control over cropping box dimensions</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="cropping-logic">
      <h2>Browser-Based Canvas Cropping Math</h2>
      <p>When you select an aspect ratio and alignment preset (like Center Focus or Top-Left), our JavaScript code calculates the coordinates of the clipping box. It determines the source x, y offsets and the source width and height. It then uses the canvas <code>drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)</code> function to draw only the clipped section onto a new canvas, which is then exported at original quality.</p>
    </section>

    <section id="how-to">
      <h2>How to Crop Images Online</h2>
      <p>Frame your graphics instantly with these steps:</p>
      <ol>
        <li><strong>Upload</strong> — Select your image file to display the workspace.</li>
        <li><strong>Select Preset</strong> — Choose an aspect ratio preset and crop alignment (Center, Top-Left, Bottom-Right).</li>
        <li><strong>Preview</strong> — Verify the crop boundaries on the live preview canvas.</li>
        <li><strong>Save</strong> — Click Convert & Download to output the cropped graphic.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Use Center focus alignment to keep main topics in focus when applying square crops.
      </div>
    </section>
  `,

  'image-to-pdf': `
    <h2>Image to PDF: Complete Conversion Guide</h2>
    <p>Compile multiple images into a single PDF document. Ideal for sharing portfolios, consolidation of scanned receipts, design mockups, and presentations.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> Image to PDF compiles loose PNG/JPG assets into a single document layout, ensuring formatting remains consistent on all systems.
    </div>

    <section id="why-pdf">
      <h2>Why Convert Images to PDF?</h2>
      <p>Converting photos and graphics into PDF pages simplifies file sharing, ensures universal formatting, and prepares documents for professional print layouts.</p>

      <h3>Streamline Document Sharing</h3>
      <p>Consolidating dozens of photos into a single PDF makes file sharing organized and professional. Instead of sending an email with 20 loose image attachments, send a single structured PDF file.</p>

      <h3>Protect Document Layouts</h3>
      <p>PDF keeps vector fonts, graphic positions, and image margins consistent across all mobile devices and desktop operating systems, avoiding formatting shifts.</p>

      <h3>Easy Printing Compatibility</h3>
      <p>PDF is the printing standard worldwide. Converting scanned receipts, tax forms, or design layouts to PDF ensures they print with exact page boundaries.</p>

      <div class="article__warning">
        <strong>Important:</strong> OptiPic builds PDF documents client-side using jsPDF. Your images never leave your local workspace.
      </div>
    </section>

    <section id="pdf-layouts">
      <h2>Image and PDF Layout Specifications</h2>
      <p>Our compiler formats document sizes automatically based on standard page dimensions. Below is the mapping detail.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Page Layout</th>
            <th>Dimensions</th>
            <th>Orientation</th>
            <th>Compression Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Standard A4</td>
            <td>210 x 297 mm</td>
            <td>Portrait / Auto-fits image</td>
            <td>Lossless placement</td>
          </tr>
          <tr>
            <td>Standard Letter</td>
            <td>8.5 x 11 inches</td>
            <td>Portrait / Auto-fits image</td>
            <td>Lossless placement</td>
          </tr>
          <tr>
            <td>Image Dimension Match</td>
            <td>Variable px scale</td>
            <td>Matches source asset bounds</td>
            <td>Direct render</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="pdf-compilation-tech">
      <h2>How the PDF is Compiled Locally</h2>
      <p>Our tool runs entirely inside your browser using the <code>jsPDF</code> library. When you click compile, the script creates a document outline. For each image in your queue, it reads the image size, calculates scaling parameters to fit the target page dimensions, and draws the image onto the PDF canvas context using JPEG or PNG formatting. Finally, it bundles the file pages into a local Blob URL, letting you download the compiled PDF instantly without upload delays.</p>
    </section>

    <section id="how-to">
      <h2>How to Convert Images to PDF</h2>
      <p>Package your assets in seconds:</p>
      <ol>
        <li><strong>Upload</strong> — Add JPG, PNG, or WebP images into the dropzone.</li>
        <li><strong>Arrange</strong> — Order files to match the desired page sequence.</li>
        <li><strong>Compile</strong> — Click Download PDF Document to compile pages.</li>
        <li><strong>Download</strong> — Save the PDF file to your local computer.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Compress images before converting to PDF to keep final PDF file sizes compact and easy to email.
      </div>
    </section>
  `,

  'pdf-to-image': `
    <h2>PDF to Image: Page Extraction Guide</h2>
    <p>Extract pages from PDF documents as individual PNG or JPEG files. Ideal for presentation slides, website imports, or graphics editing.</p>

    <div class="article__highlight">
      <strong>Key Difference:</strong> PDF to Image uses rendering scripts to draw document vectors onto canvas buffers and export them as high-quality web-ready images.
    </div>

    <section id="why-extract">
      <h2>Why Convert PDF to Image?</h2>
      <p>Extracting PDF pages as separate images is helpful when you need to share specific document slides on websites, social feeds, or inside design suites.</p>

      <h3>Web Layout Integration</h3>
      <p>Images can be displayed natively on any webpage or social media feed without requiring a PDF reader plugin, improving user accessibility.</p>

      <h3>Detailed Page Editing</h3>
      <p>Extract pages to import into graphic editors like Photoshop or Canva for markup, overlays, or adding custom graphics.</p>

      <h3>Presentation Slide Sharing</h3>
      <p>Convert report decks into images to insert directly into PowerPoint slides or Google Slides without formatting bugs.</p>

      <div class="article__warning">
        <strong>Notice:</strong> Pages are rendered at a 2x scale factor to ensure text blocks and details remain sharp.
      </div>
    </section>

    <section id="extraction-formats">
      <h2>Extraction Format Options</h2>
      <p>You can choose to extract pages as PNG or JPEG. Review the differences below to make the best choice.</p>
      <table class="article__table">
        <thead>
          <tr>
            <th>Format Option</th>
            <th>Visual Quality</th>
            <th>Recommended For</th>
            <th>File Size Weight</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>PNG (.png)</td>
            <td>Pixel-perfect rendering</td>
            <td>Text-heavy documents, charts, vectors</td>
            <td>Medium-High size</td>
          </tr>
          <tr>
            <td>JPEG (.jpg)</td>
            <td>Slight lossy encoding</td>
            <td>Colorful slide decks, photo collections</td>
            <td>Lightweight size</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="pdfjs-rendering">
      <h2>Under the Hood: PDF.js Rendering Vector Math</h2>
      <p>Our extraction tool utilizes Google Chrome and modern browser instances of <code>pdfjs-dist</code>. The script reads the PDF binary, parses page coordinates, and scales vector content by a 2x device pixel ratio. It then rasterizes the parsed vector nodes onto a canvas buffer, maintaining clear fonts and sharp lines. The canvas buffer is then outputted as a PNG or JPEG file for direct download.</p>
    </section>

    <section id="how-to">
      <h2>How to Extract PDF Pages as Images</h2>
      <p>Extract pages locally in your browser:</p>
      <ol>
        <li><strong>Select document</strong> — Choose a PDF file from your device.</li>
        <li><strong>Review pages</strong> — Confirm page rendering blocks in the queue.</li>
        <li><strong>Format</strong> — Choose whether to save pages as PNG or JPG.</li>
        <li><strong>Extract</strong> — Click Convert & Download to save all pages to your device.</li>
      </ol>
      <div class="article__tip">
        <strong>Pro Tip:</strong> Extract pages as PNG for text-heavy documents to keep letters and symbols perfectly sharp.
      </div>
    </section>
  `
};
