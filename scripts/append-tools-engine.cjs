const fs = require('fs');
const path = require('path');

const appJsPath = path.join(__dirname, '../app.js');
let appJs = fs.readFileSync(appJsPath, 'utf8');

const engineCode = `
    // ==========================================================
    // 10015-INSPIRED VIRAL TOOLS IMPLEMENTATION (UTILIFY 2.0)
    // ==========================================================

    // 1. CODE TO IMAGE CONVERTER
    const code2imgInput = document.getElementById("code2img-input");
    const code2imgLang = document.getElementById("code2img-lang");
    const code2imgTheme = document.getElementById("code2img-theme");
    const code2imgGradient = document.getElementById("code2img-gradient");
    const code2imgPadding = document.getElementById("code2img-padding");
    const code2imgPreviewBox = document.getElementById("code2img-preview-box");
    const code2imgPreviewText = document.getElementById("code2img-preview-text");
    const code2imgWindow = document.getElementById("code2img-window");
    const code2imgDownloadBtn = document.getElementById("code2img-download-btn");

    function updateCode2ImgPreview() {
        if (!code2imgPreviewText) return;
        const code = code2imgInput?.value || "// Type your code here";
        code2imgPreviewText.textContent = code;

        const pad = code2imgPadding?.value || "32";
        if (code2imgPreviewBox) code2imgPreviewBox.style.padding = pad + "px";

        const grad = code2imgGradient?.value || "cosmic";
        const gradients = {
            cosmic: "linear-gradient(135deg, #6366f1, #a855f7, #ec4899)",
            sunset: "linear-gradient(135deg, #f97316, #ef4444, #ec4899)",
            ocean: "linear-gradient(135deg, #06b6d4, #3b82f6, #6366f1)",
            emerald: "linear-gradient(135deg, #10b981, #059669, #047857)",
            transparent: "transparent"
        };
        if (code2imgPreviewBox) code2imgPreviewBox.style.background = gradients[grad] || gradients.cosmic;

        const theme = code2imgTheme?.value || "dracula";
        const themes = {
            dracula: { bg: "#1e1e2e", text: "#cdd6f4", border: "rgba(255,255,255,0.1)" },
            nord: { bg: "#2e3440", text: "#eceff4", border: "rgba(255,255,255,0.1)" },
            monokai: { bg: "#272822", text: "#f8f8f2", border: "rgba(255,255,255,0.1)" },
            cyberpunk: { bg: "#0d0221", text: "#00f0ff", border: "#ff007f" },
            "one-light": { bg: "#fafafa", text: "#383a42", border: "rgba(0,0,0,0.15)" }
        };
        const curTheme = themes[theme] || themes.dracula;
        if (code2imgWindow) {
            code2imgWindow.style.background = curTheme.bg;
            code2imgWindow.style.borderColor = curTheme.border;
        }
        if (code2imgPreviewText) code2imgPreviewText.style.color = curTheme.text;
    }

    if (code2imgInput) {
        code2imgInput.addEventListener("input", updateCode2ImgPreview);
        code2imgLang?.addEventListener("change", updateCode2ImgPreview);
        code2imgTheme?.addEventListener("change", updateCode2ImgPreview);
        code2imgGradient?.addEventListener("change", updateCode2ImgPreview);
        code2imgPadding?.addEventListener("change", updateCode2ImgPreview);
        updateCode2ImgPreview();
    }

    if (code2imgDownloadBtn && code2imgPreviewBox) {
        code2imgDownloadBtn.addEventListener("click", async () => {
            try {
                code2imgDownloadBtn.textContent = "Rendering Image...";
                code2imgDownloadBtn.disabled = true;
                
                // Canvas renderer for code graphic
                const pad = parseInt(code2imgPadding?.value || "32", 10);
                const code = code2imgInput?.value || "// Empty";
                const lines = code.split("\\n");
                
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");
                const lineHeight = 22;
                const fontSize = 14;
                ctx.font = fontSize + "px 'Courier New', monospace";
                
                let maxLineWidth = 0;
                lines.forEach(line => {
                    const w = ctx.measureText(line).width;
                    if (w > maxLineWidth) maxLineWidth = w;
                });

                const codeBoxWidth = Math.max(480, maxLineWidth + 48);
                const codeBoxHeight = lines.length * lineHeight + 56;
                canvas.width = (codeBoxWidth + pad * 2) * 2;
                canvas.height = (codeBoxHeight + pad * 2) * 2;
                ctx.scale(2, 2);

                // Background gradient
                const gradChoice = code2imgGradient?.value || "cosmic";
                if (gradChoice !== "transparent") {
                    const g = ctx.createLinearGradient(0, 0, canvas.width / 2, canvas.height / 2);
                    if (gradChoice === "sunset") { g.addColorStop(0, "#f97316"); g.addColorStop(1, "#ec4899"); }
                    else if (gradChoice === "ocean") { g.addColorStop(0, "#06b6d4"); g.addColorStop(1, "#3b82f6"); }
                    else if (gradChoice === "emerald") { g.addColorStop(0, "#10b981"); g.addColorStop(1, "#047857"); }
                    else { g.addColorStop(0, "#6366f1"); g.addColorStop(1, "#ec4899"); }
                    ctx.fillStyle = g;
                    ctx.roundRect ? ctx.roundRect(0, 0, canvas.width / 2, canvas.height / 2, 16) : ctx.rect(0, 0, canvas.width / 2, canvas.height / 2);
                    ctx.fill();
                }

                // Window container
                const winX = pad;
                const winY = pad;
                const themeChoice = code2imgTheme?.value || "dracula";
                const bgColor = themeChoice === "one-light" ? "#fafafa" : "#1e1e2e";
                const textColor = themeChoice === "one-light" ? "#383a42" : "#cdd6f4";
                
                ctx.fillStyle = bgColor;
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(winX, winY, codeBoxWidth, codeBoxHeight, 10);
                else ctx.rect(winX, winY, codeBoxWidth, codeBoxHeight);
                ctx.fill();

                // Window dots
                ctx.fillStyle = "#ff5f56"; ctx.beginPath(); ctx.arc(winX + 16, winY + 16, 5, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = "#ffbd2e"; ctx.beginPath(); ctx.arc(winX + 32, winY + 16, 5, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = "#27c93f"; ctx.beginPath(); ctx.arc(winX + 48, winY + 16, 5, 0, Math.PI * 2); ctx.fill();

                // Draw code text
                ctx.fillStyle = textColor;
                ctx.font = fontSize + "px 'Courier New', monospace";
                lines.forEach((line, idx) => {
                    ctx.fillText(line, winX + 20, winY + 46 + idx * lineHeight);
                });

                const dataUrl = canvas.toDataURL("image/png");
                const a = document.createElement("a");
                a.href = dataUrl;
                a.download = "utilify-code.png";
                a.click();
                showToast("Code graphic exported! ⚡");
            } catch (err) {
                console.error(err);
                showToast("Error generating image.");
            } finally {
                code2imgDownloadBtn.textContent = "⚡ Download Code Image (PNG)";
                code2imgDownloadBtn.disabled = false;
            }
        });
    }

    // 2. TWEET TO IMAGE CONVERTER
    const tweet2imgName = document.getElementById("tweet2img-name");
    const tweet2imgHandle = document.getElementById("tweet2img-handle");
    const tweet2imgText = document.getElementById("tweet2img-text");
    const tweet2imgVerified = document.getElementById("tweet2img-verified");
    const tweet2imgTheme = document.getElementById("tweet2img-theme");
    const tweet2imgRetweets = document.getElementById("tweet2img-retweets");
    const tweet2imgLikes = document.getElementById("tweet2img-likes");
    const tweet2imgCard = document.getElementById("tweet2img-card");
    const tweet2imgDownloadBtn = document.getElementById("tweet2img-download-btn");

    function updateTweetPreview() {
        if (!tweet2imgCard) return;
        const nameEl = document.getElementById("tweet2img-preview-name");
        const handleEl = document.getElementById("tweet2img-preview-handle");
        const textEl = document.getElementById("tweet2img-preview-content");
        const retweetsEl = document.getElementById("tweet2img-preview-retweets");
        const likesEl = document.getElementById("tweet2img-preview-likes");
        const badgeEl = document.getElementById("tweet2img-preview-badge");
        const avatarEl = document.getElementById("tweet2img-avatar-preview");

        if (nameEl) nameEl.textContent = tweet2imgName?.value || "User";
        if (handleEl) handleEl.textContent = "@" + (tweet2imgHandle?.value || "user").replace(/^@/, "");
        if (textEl) textEl.textContent = tweet2imgText?.value || "Hello World";
        if (retweetsEl) retweetsEl.textContent = tweet2imgRetweets?.value || "0";
        if (likesEl) likesEl.textContent = tweet2imgLikes?.value || "0";
        if (avatarEl && tweet2imgName) avatarEl.textContent = (tweet2imgName.value.trim()[0] || "U").toUpperCase();

        const verified = tweet2imgVerified?.value || "blue";
        if (badgeEl) {
            if (verified === "blue") { badgeEl.style.display = "inline"; badgeEl.style.color = "#1d9bf0"; }
            else if (verified === "gold") { badgeEl.style.display = "inline"; badgeEl.style.color = "#ffd700"; }
            else { badgeEl.style.display = "none"; }
        }

        const theme = tweet2imgTheme?.value || "dark";
        if (theme === "light") {
            tweet2imgCard.style.background = "#ffffff";
            tweet2imgCard.style.color = "#0f1419";
            tweet2imgCard.style.borderColor = "rgba(0,0,0,0.1)";
            if (nameEl) nameEl.style.color = "#0f1419";
            if (textEl) textEl.style.color = "#0f1419";
        } else if (theme === "dim") {
            tweet2imgCard.style.background = "#15202b";
            tweet2imgCard.style.color = "#ffffff";
            tweet2imgCard.style.borderColor = "rgba(255,255,255,0.15)";
            if (nameEl) nameEl.style.color = "#ffffff";
            if (textEl) textEl.style.color = "#ffffff";
        } else {
            tweet2imgCard.style.background = "#000000";
            tweet2imgCard.style.color = "#ffffff";
            tweet2imgCard.style.borderColor = "rgba(255,255,255,0.15)";
            if (nameEl) nameEl.style.color = "#ffffff";
            if (textEl) textEl.style.color = "#ffffff";
        }
    }

    if (tweet2imgName) {
        tweet2imgName.addEventListener("input", updateTweetPreview);
        tweet2imgHandle?.addEventListener("input", updateTweetPreview);
        tweet2imgText?.addEventListener("input", updateTweetPreview);
        tweet2imgVerified?.addEventListener("change", updateTweetPreview);
        tweet2imgTheme?.addEventListener("change", updateTweetPreview);
        tweet2imgRetweets?.addEventListener("input", updateTweetPreview);
        tweet2imgLikes?.addEventListener("input", updateTweetPreview);
        updateTweetPreview();
    }

    if (tweet2imgDownloadBtn && tweet2imgCard) {
        tweet2imgDownloadBtn.addEventListener("click", async () => {
            try {
                tweet2imgDownloadBtn.textContent = "Rendering Tweet...";
                tweet2imgDownloadBtn.disabled = true;

                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");
                canvas.width = 1100;
                canvas.height = 680;
                ctx.scale(2, 2);

                const theme = tweet2imgTheme?.value || "dark";
                const bg = theme === "light" ? "#ffffff" : (theme === "dim" ? "#15202b" : "#000000");
                const textColor = theme === "light" ? "#0f1419" : "#ffffff";
                const subColor = "#71767b";

                // Background
                ctx.fillStyle = bg;
                if (ctx.roundRect) ctx.roundRect(0, 0, 550, 340, 16);
                else ctx.rect(0, 0, 550, 340);
                ctx.fill();

                // Border
                ctx.strokeStyle = theme === "light" ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.15)";
                ctx.lineWidth = 1;
                ctx.stroke();

                // Avatar Circle
                ctx.fillStyle = "#6366f1";
                ctx.beginPath();
                ctx.arc(48, 48, 22, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 16px sans-serif";
                ctx.fillText((tweet2imgName?.value?.[0] || "U").toUpperCase(), 42, 54);

                // Name & Handle
                ctx.fillStyle = textColor;
                ctx.font = "bold 15px -apple-system, sans-serif";
                ctx.fillText(tweet2imgName?.value || "User", 80, 42);
                
                // Verified check
                if (tweet2imgVerified?.value === "blue") {
                    ctx.fillStyle = "#1d9bf0";
                    ctx.fillText(" ✓", 80 + ctx.measureText(tweet2imgName?.value || "User").width, 42);
                }

                ctx.fillStyle = subColor;
                ctx.font = "13px -apple-system, sans-serif";
                ctx.fillText("@" + (tweet2imgHandle?.value || "user").replace(/^@/, ""), 80, 58);

                // Logo X
                ctx.fillStyle = subColor;
                ctx.font = "18px sans-serif";
                ctx.fillText("𝕏", 510, 44);

                // Content
                ctx.fillStyle = textColor;
                ctx.font = "15px -apple-system, sans-serif";
                const text = tweet2imgText?.value || "";
                const words = text.split(" ");
                let line = "";
                let y = 100;
                words.forEach(word => {
                    const testLine = line + word + " ";
                    if (ctx.measureText(testLine).width > 480) {
                        ctx.fillText(line, 26, y);
                        line = word + " ";
                        y += 24;
                    } else {
                        line = testLine;
                    }
                });
                ctx.fillText(line, 26, y);

                // Timestamp
                y = Math.max(y + 36, 240);
                ctx.fillStyle = subColor;
                ctx.font = "12px -apple-system, sans-serif";
                ctx.fillText("10:24 AM · Nov 28, 2026 · Utilify Web", 26, y);

                // Divider
                ctx.strokeStyle = theme === "light" ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.1)";
                ctx.beginPath();
                ctx.moveTo(26, y + 12);
                ctx.lineTo(524, y + 12);
                ctx.stroke();

                // Retweets & Likes
                ctx.fillStyle = textColor;
                ctx.font = "bold 13px -apple-system, sans-serif";
                ctx.fillText(tweet2imgRetweets?.value || "0", 26, y + 36);
                ctx.fillStyle = subColor;
                ctx.font = "13px -apple-system, sans-serif";
                ctx.fillText(" Reposts", 26 + ctx.measureText(tweet2imgRetweets?.value || "0").width + 4, y + 36);

                const likesX = 140;
                ctx.fillStyle = textColor;
                ctx.font = "bold 13px -apple-system, sans-serif";
                ctx.fillText(tweet2imgLikes?.value || "0", likesX, y + 36);
                ctx.fillStyle = subColor;
                ctx.font = "13px -apple-system, sans-serif";
                ctx.fillText(" Likes", likesX + ctx.measureText(tweet2imgLikes?.value || "0").width + 4, y + 36);

                const dataUrl = canvas.toDataURL("image/png");
                const a = document.createElement("a");
                a.href = dataUrl;
                a.download = "utilify-tweet.png";
                a.click();
                showToast("Tweet mockup image downloaded! 🐦");
            } catch (err) {
                console.error(err);
                showToast("Error generating tweet graphic.");
            } finally {
                tweet2imgDownloadBtn.textContent = "⚡ Download Tweet Image (PNG)";
                tweet2imgDownloadBtn.disabled = false;
            }
        });
    }

    // 3. BIONIC READING CONVERTER
    const bionicInput = document.getElementById("bionic-input");
    const bionicFixation = document.getElementById("bionic-fixation");
    const bionicFixationVal = document.getElementById("bionic-fixation-val");
    const bionicSize = document.getElementById("bionic-size");
    const bionicOutput = document.getElementById("bionic-output");
    const bionicCopyBtn = document.getElementById("bionic-copy-btn");
    const bionicClearBtn = document.getElementById("bionic-clear-btn");
    const bionicWordsCount = document.getElementById("bionic-words-count");

    function renderBionicReading() {
        if (!bionicOutput) return;
        const text = bionicInput?.value || "";
        if (!text.trim()) {
            bionicOutput.innerHTML = '<span style="color:var(--text-muted);">Converted bionic reading text will appear here instantly...</span>';
            if (bionicWordsCount) bionicWordsCount.textContent = "0 words";
            return;
        }

        const fixation = parseInt(bionicFixation?.value || "2", 10);
        const words = text.split(/(\\s+)/);
        let count = 0;

        const converted = words.map(chunk => {
            if (/^\\s+$/.test(chunk)) return chunk.replace(/\\n/g, "<br>");
            count++;
            const len = chunk.length;
            const boldLen = Math.min(len, Math.max(1, Math.ceil(len * (fixation * 0.25))));
            const boldPart = chunk.slice(0, boldLen);
            const rest = chunk.slice(boldLen);
            return '<b style="font-weight:800; color:var(--text-color);">' + boldPart + '</b>' + rest;
        }).join("");

        bionicOutput.innerHTML = converted;
        bionicOutput.style.fontSize = bionicSize?.value || "1.05rem";
        if (bionicWordsCount) bionicWordsCount.textContent = count + " words";
    }

    if (bionicInput) {
        bionicInput.addEventListener("input", renderBionicReading);
        bionicFixation?.addEventListener("input", (e) => {
            if (bionicFixationVal) bionicFixationVal.textContent = e.target.value;
            renderBionicReading();
        });
        bionicSize?.addEventListener("change", renderBionicReading);
    }

    if (bionicCopyBtn && bionicOutput) {
        bionicCopyBtn.addEventListener("click", () => {
            const html = bionicOutput.innerHTML;
            navigator.clipboard.writeText(bionicOutput.innerText || "");
            showToast("Bionic text copied to clipboard! 📋");
        });
    }

    if (bionicClearBtn && bionicInput) {
        bionicClearBtn.addEventListener("click", () => {
            bionicInput.value = "";
            renderBionicReading();
        });
    }

    // 4. CSS GLASSMORPHISM GENERATOR
    const glassBlur = document.getElementById("glassgen-blur");
    const glassOpacity = document.getElementById("glassgen-opacity");
    const glassBorder = document.getElementById("glassgen-border");
    const glassRadius = document.getElementById("glassgen-radius");
    const glassBgSelect = document.getElementById("glassgen-bg-select");
    const glassCard = document.getElementById("glassgen-card");
    const glassContainer = document.getElementById("glassgen-preview-container");
    const glassCssCode = document.getElementById("glassgen-css-code");
    const glassCopyBtn = document.getElementById("glassgen-copy-btn");

    function updateGlassmorphism() {
        if (!glassCard) return;
        const blur = glassBlur?.value || 16;
        const opacity = glassOpacity?.value || 0.18;
        const border = glassBorder?.value || 0.25;
        const radius = glassRadius?.value || 16;

        document.getElementById("glassgen-blur-val").textContent = blur + "px";
        document.getElementById("glassgen-opacity-val").textContent = opacity;
        document.getElementById("glassgen-border-val").textContent = border;
        document.getElementById("glassgen-radius-val").textContent = radius + "px";

        glassCard.style.background = "rgba(255, 255, 255, " + opacity + ")";
        glassCard.style.backdropFilter = "blur(" + blur + "px)";
        glassCard.style.webkitBackdropFilter = "blur(" + blur + "px)";
        glassCard.style.border = "1px solid rgba(255, 255, 255, " + border + ")";
        glassCard.style.borderRadius = radius + "px";

        const bg = glassBgSelect?.value || "mesh";
        if (glassContainer) {
            if (bg === "neon") glassContainer.style.background = "linear-gradient(135deg, #0d0221, #0f172a, #1e1b4b)";
            else if (bg === "sunset") glassContainer.style.background = "linear-gradient(135deg, #f97316, #ec4899, #6366f1)";
            else glassContainer.style.background = "linear-gradient(135deg, #ec4899, #8b5cf6, #3b82f6)";
        }

        const css = "/* Glassmorphism by Utilify */\\n" +
            "background: rgba(255, 255, 255, " + opacity + ");\\n" +
            "backdrop-filter: blur(" + blur + "px);\\n" +
            "-webkit-backdrop-filter: blur(" + blur + "px);\\n" +
            "border-radius: " + radius + "px;\\n" +
            "border: 1px solid rgba(255, 255, 255, " + border + ");\\n" +
            "box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);";

        if (glassCssCode) glassCssCode.value = css;
    }

    if (glassBlur) {
        glassBlur.addEventListener("input", updateGlassmorphism);
        glassOpacity?.addEventListener("input", updateGlassmorphism);
        glassBorder?.addEventListener("input", updateGlassmorphism);
        glassRadius?.addEventListener("input", updateGlassmorphism);
        glassBgSelect?.addEventListener("change", updateGlassmorphism);
        updateGlassmorphism();
    }

    if (glassCopyBtn && glassCssCode) {
        glassCopyBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(glassCssCode.value);
            showToast("Glassmorphism CSS copied to clipboard! 💎");
        });
    }

    // 5. MAKE PDF LOOK SCANNED
    const pdfscanFile = document.getElementById("pdfscan-file");
    const pdfscanDropzone = document.getElementById("pdfscan-dropzone");
    const pdfscanMeta = document.getElementById("pdfscan-meta");
    const pdfscanFilename = document.getElementById("pdfscan-filename");
    const pdfscanDownloadBtn = document.getElementById("pdfscan-download-btn");
    let currentScanFile = null;

    if (pdfscanDropzone && pdfscanFile) {
        pdfscanDropzone.addEventListener("click", () => pdfscanFile.click());
        pdfscanDropzone.addEventListener("dragover", (e) => { e.preventDefault(); pdfscanDropzone.style.borderColor = "var(--indigo)"; });
        pdfscanDropzone.addEventListener("dragleave", (e) => { e.preventDefault(); pdfscanDropzone.style.borderColor = "var(--border-color)"; });
        pdfscanDropzone.addEventListener("drop", (e) => {
            e.preventDefault();
            pdfscanDropzone.style.borderColor = "var(--border-color)";
            if (e.dataTransfer.files[0]) handleScanUpload(e.dataTransfer.files[0]);
        });
        pdfscanFile.addEventListener("change", (e) => {
            if (e.target.files[0]) handleScanUpload(e.target.files[0]);
        });
    }

    function handleScanUpload(file) {
        currentScanFile = file;
        if (pdfscanFilename) pdfscanFilename.textContent = file.name;
        if (pdfscanMeta) pdfscanMeta.style.display = "block";
        if (pdfscanDownloadBtn) pdfscanDownloadBtn.disabled = false;
        showToast("Document loaded ready to scan!");
    }

    if (pdfscanDownloadBtn) {
        pdfscanDownloadBtn.addEventListener("click", async () => {
            if (!currentScanFile) return;
            try {
                pdfscanDownloadBtn.textContent = "Simulating Scanner...";
                pdfscanDownloadBtn.disabled = true;

                // Load image or PDF
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");

                if (currentScanFile.type === "application/pdf") {
                    const buf = await currentScanFile.arrayBuffer();
                    const pdfDoc = await PDFLib.PDFDocument.load(buf);
                    const newPdf = await PDFLib.PDFDocument.create();
                    
                    // Render page using pdfjs
                    const pdfjsDoc = await pdfjsLib.getDocument({ data: buf }).promise;
                    for (let i = 1; i <= Math.min(pdfjsDoc.numPages, 5); i++) {
                        const page = await pdfjsDoc.getPage(i);
                        const viewport = page.getViewport({ scale: 1.5 });
                        canvas.width = viewport.width;
                        canvas.height = viewport.height;

                        await page.render({ canvasContext: ctx, viewport }).promise;

                        // Apply scanner effect
                        applyScannerEffect(ctx, canvas.width, canvas.height);
                        
                        const imgData = canvas.toDataURL("image/jpeg", 0.85);
                        const embedImg = await newPdf.embedJpg(imgData);
                        const newPage = newPdf.addPage([viewport.width, viewport.height]);
                        newPage.drawImage(embedImg, { x: 0, y: 0, width: viewport.width, height: viewport.height });
                    }

                    const savedPdf = await newPdf.save();
                    const blob = new Blob([savedPdf], { type: "application/pdf" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "scanned_" + currentScanFile.name;
                    a.click();
                    showToast("Scanned PDF downloaded! 🖨️");
                } else {
                    // Image scan simulation
                    const img = new Image();
                    img.src = URL.createObjectURL(currentScanFile);
                    await new Promise(r => img.onload = r);
                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx.drawImage(img, 0, 0);

                    applyScannerEffect(ctx, canvas.width, canvas.height);

                    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
                    const a = document.createElement("a");
                    a.href = dataUrl;
                    a.download = "scanned_" + currentScanFile.name.replace(/\\.[^.]+$/, ".jpg");
                    a.click();
                    showToast("Scanned document image exported! 🖨️");
                }
            } catch (err) {
                console.error(err);
                showToast("Error simulating scanner.");
            } finally {
                pdfscanDownloadBtn.textContent = "⚡ Process & Download Scanned Document";
                pdfscanDownloadBtn.disabled = false;
            }
        });
    }

    function applyScannerEffect(ctx, width, height) {
        const mode = document.getElementById("pdfscan-mode")?.value || "grayscale";
        const noise = document.getElementById("pdfscan-noise")?.value || "medium";
        const imgData = ctx.getImageData(0, 0, width, height);
        const data = imgData.data;

        const noiseAmp = noise === "high" ? 22 : (noise === "low" ? 7 : 14);

        for (let i = 0; i < data.length; i += 4) {
            let r = data[i];
            let g = data[i + 1];
            let b = data[i + 2];

            // Scanner grayscale/contrast
            if (mode === "grayscale" || mode === "bw") {
                let gray = 0.299 * r + 0.587 * g + 0.114 * b;
                if (mode === "bw") {
                    gray = gray > 140 ? 255 : 30; // Thresholding photocopier
                }
                r = g = b = gray;
            }

            // Scanner paper noise
            const n = (Math.random() - 0.5) * noiseAmp;
            data[i] = Math.min(255, Math.max(0, r + n));
            data[i + 1] = Math.min(255, Math.max(0, g + n));
            data[i + 2] = Math.min(255, Math.max(0, b + n));
        }

        ctx.putImageData(imgData, 0, 0);
    }

    // 6. KEYBOARD TESTER
    const keytestLastKey = document.getElementById("keytest-last-key");
    const keytestLastCode = document.getElementById("keytest-last-code");
    const keytestCount = document.getElementById("keytest-tested-count");
    const keytestResetBtn = document.getElementById("keytest-reset-btn");
    const testedKeysSet = new Set();

    if (keytestLastKey) {
        window.addEventListener("keydown", (e) => {
            // Only capture if on the keyboard tester panel or visible
            const panel = document.getElementById("panel-keytest");
            if (!panel || panel.style.display === "none") return;

            keytestLastKey.textContent = e.key === " " ? "Spacebar" : e.key;
            if (keytestLastCode) keytestLastCode.textContent = e.code;

            const keyEl = document.querySelector('.k-key[data-key="' + e.code + '"]');
            if (keyEl) {
                keyEl.style.background = "#10b981";
                keyEl.style.color = "#ffffff";
                keyEl.style.borderColor = "#059669";
                keyEl.style.boxShadow = "0 0 10px rgba(16,185,129,0.5)";
                testedKeysSet.add(e.code);
                if (keytestCount) keytestCount.textContent = testedKeysSet.size;
            }
        });

        if (keytestResetBtn) {
            keytestResetBtn.addEventListener("click", () => {
                document.querySelectorAll(".k-key").forEach(k => {
                    k.style.background = "var(--bg-card)";
                    k.style.color = "var(--text-color)";
                    k.style.borderColor = "var(--border-color)";
                    k.style.boxShadow = "none";
                });
                testedKeysSet.clear();
                if (keytestCount) keytestCount.textContent = "0";
                if (keytestLastKey) keytestLastKey.textContent = "None";
                if (keytestLastCode) keytestLastCode.textContent = "-";
                showToast("Keyboard reset ready for testing!");
            });
        }
    }

    // 7. CPS TEST (CLICKS PER SECOND)
    const cpsPad = document.getElementById("cps-pad");
    const cpsPadText = document.getElementById("cps-pad-text");
    const cpsTimer = document.getElementById("cps-timer");
    const cpsClicks = document.getElementById("cps-clicks");
    const cpsScore = document.getElementById("cps-score");
    const cpsResultBadge = document.getElementById("cps-result-badge");
    const cpsRankTitle = document.getElementById("cps-rank-title");
    const cpsRestartBtn = document.getElementById("cps-restart-btn");
    const cpsTimeBtns = document.querySelectorAll(".cps-time-btn");

    let cpsDuration = 5;
    let cpsClicksCount = 0;
    let cpsActive = false;
    let cpsInterval = null;
    let cpsStartTime = null;

    cpsTimeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            if (cpsActive) return;
            cpsTimeBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            cpsDuration = parseFloat(btn.dataset.time);
            resetCps();
        });
    });

    function resetCps() {
        cpsClicksCount = 0;
        cpsActive = false;
        clearInterval(cpsInterval);
        if (cpsTimer) cpsTimer.textContent = cpsDuration.toFixed(1) + "s";
        if (cpsClicks) cpsClicks.textContent = "0";
        if (cpsScore) cpsScore.textContent = "0.0";
        if (cpsPadText) cpsPadText.textContent = "CLICK HERE TO START!";
        if (cpsResultBadge) cpsResultBadge.style.display = "none";
    }

    if (cpsPad) {
        cpsPad.addEventListener("mousedown", (e) => {
            if (e.button !== 0) return;
            if (!cpsActive && cpsClicksCount === 0) {
                // Start test
                cpsActive = true;
                cpsClicksCount = 1;
                cpsStartTime = Date.now();
                if (cpsPadText) cpsPadText.textContent = "CLICK! CLICK! CLICK!";
                if (cpsClicks) cpsClicks.textContent = "1";

                cpsInterval = setInterval(() => {
                    const elapsed = (Date.now() - cpsStartTime) / 1000;
                    const remaining = Math.max(0, cpsDuration - elapsed);
                    if (cpsTimer) cpsTimer.textContent = remaining.toFixed(1) + "s";
                    const currentCps = (cpsClicksCount / Math.max(0.1, elapsed)).toFixed(1);
                    if (cpsScore) cpsScore.textContent = currentCps;

                    if (remaining <= 0) {
                        clearInterval(cpsInterval);
                        cpsActive = false;
                        const finalScore = (cpsClicksCount / cpsDuration).toFixed(2);
                        if (cpsScore) cpsScore.textContent = finalScore;
                        if (cpsPadText) cpsPadText.textContent = "TEST FINISHED!";
                        
                        let rank = "🐢 Turtle (0-5 CPS)";
                        if (finalScore >= 12) rank = "⚡ Godlike Clicker (12+ CPS)";
                        else if (finalScore >= 9) rank = "🐆 Cheetah Speed (9-12 CPS)";
                        else if (finalScore >= 6) rank = "🐇 Rabbit (6-9 CPS)";

                        if (cpsRankTitle) cpsRankTitle.textContent = "Rank: " + rank;
                        if (cpsResultBadge) cpsResultBadge.style.display = "block";
                        showToast("CPS Test Complete: " + finalScore + " CPS! ⚡");
                    }
                }, 50);
            } else if (cpsActive) {
                cpsClicksCount++;
                if (cpsClicks) cpsClicks.textContent = cpsClicksCount;
            }
        });
    }

    if (cpsRestartBtn) {
        cpsRestartBtn.addEventListener("click", resetCps);
    }

    // 8. IMAGE TO ASCII ART CONVERTER
    const imgasciiFile = document.getElementById("imgascii-file");
    const imgasciiDropzone = document.getElementById("imgascii-dropzone");
    const imgasciiWidth = document.getElementById("imgascii-width");
    const imgasciiWidthVal = document.getElementById("imgascii-width-val");
    const imgasciiInvert = document.getElementById("imgascii-invert");
    const imgasciiOutput = document.getElementById("imgascii-output");
    const imgasciiCopyBtn = document.getElementById("imgascii-copy-btn");
    const imgasciiDownloadBtn = document.getElementById("imgascii-download-btn");
    let currentAsciiImg = null;

    const asciiRamp = "@%#*+=-:. ";

    if (imgasciiDropzone && imgasciiFile) {
        imgasciiDropzone.addEventListener("click", () => imgasciiFile.click());
        imgasciiDropzone.addEventListener("dragover", (e) => { e.preventDefault(); imgasciiDropzone.style.borderColor = "var(--indigo)"; });
        imgasciiDropzone.addEventListener("dragleave", (e) => { e.preventDefault(); imgasciiDropzone.style.borderColor = "var(--border-color)"; });
        imgasciiDropzone.addEventListener("drop", (e) => {
            e.preventDefault();
            imgasciiDropzone.style.borderColor = "var(--border-color)";
            if (e.dataTransfer.files[0]) handleAsciiUpload(e.dataTransfer.files[0]);
        });
        imgasciiFile.addEventListener("change", (e) => {
            if (e.target.files[0]) handleAsciiUpload(e.target.files[0]);
        });
    }

    function handleAsciiUpload(file) {
        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
            currentAsciiImg = img;
            renderAsciiArt();
            showToast("Image converted to ASCII art! 🎨");
        };
    }

    function renderAsciiArt() {
        if (!currentAsciiImg || !imgasciiOutput) return;
        const targetWidth = parseInt(imgasciiWidth?.value || "80", 10);
        if (imgasciiWidthVal) imgasciiWidthVal.textContent = targetWidth + " chars";

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const aspect = currentAsciiImg.height / currentAsciiImg.width;
        const targetHeight = Math.floor(targetWidth * aspect * 0.5);

        canvas.width = targetWidth;
        canvas.height = targetHeight;
        ctx.drawImage(currentAsciiImg, 0, 0, targetWidth, targetHeight);

        const imgData = ctx.getImageData(0, 0, targetWidth, targetHeight);
        const data = imgData.data;
        const invert = imgasciiInvert?.checked || false;

        let result = "";
        for (let y = 0; y < targetHeight; y++) {
            let row = "";
            for (let x = 0; x < targetWidth; x++) {
                const idx = (y * targetWidth + x) * 4;
                const r = data[idx];
                const g = data[idx + 1];
                const b = data[idx + 2];
                let lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                if (invert) lum = 1 - lum;

                const charIdx = Math.floor(lum * (asciiRamp.length - 1));
                row += asciiRamp[charIdx];
            }
            result += row + "\\n";
        }

        imgasciiOutput.textContent = result;
    }

    if (imgasciiWidth) {
        imgasciiWidth.addEventListener("input", renderAsciiArt);
        imgasciiInvert?.addEventListener("change", renderAsciiArt);
    }

    if (imgasciiCopyBtn && imgasciiOutput) {
        imgasciiCopyBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(imgasciiOutput.textContent);
            showToast("ASCII Art copied to clipboard! 📋");
        });
    }

    if (imgasciiDownloadBtn && imgasciiOutput) {
        imgasciiDownloadBtn.addEventListener("click", () => {
            const blob = new Blob([imgasciiOutput.textContent], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "ascii_art.txt";
            a.click();
            URL.revokeObjectURL(url);
            showToast("Downloaded ascii_art.txt! 💾");
        });
    }
`;

// Check if already appended
if (!appJs.includes('// 1. CODE TO IMAGE CONVERTER')) {
  // Find the final '});' of DOMContentLoaded
  const lastIndex = appJs.lastIndexOf('});');
  if (lastIndex !== -1) {
    appJs = appJs.substring(0, lastIndex) + '\n' + engineCode + '\n});\n';
    fs.writeFileSync(appJsPath, appJs, 'utf8');
    console.log('✅ Successfully added viral 10015 tools logic into app.js!');
  }
} else {
  console.log('ℹ️ Engine logic already present in app.js');
}
