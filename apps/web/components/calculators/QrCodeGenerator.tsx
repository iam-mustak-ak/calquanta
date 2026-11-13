"use client";

import { jsPDF } from "jspdf";
import {
    ArrowLeft,
    Check,
    Copy,
    Download,
    QrCode,
    Sparkles,
    Upload,
    X,
} from "@/components/content-icons";
import Link from "next/link";
import QRCode from "qrcode";
import { useCallback, useEffect, useRef, useState } from "react";

// Content Form Interfaces
interface WifiConfig {
    ssid: string;
    pass: string;
    encryption: "WPA" | "WEP" | "nopass";
    hidden: boolean;
}

interface EmailConfig {
    address: string;
    subject: string;
    body: string;
}

interface SmsConfig {
    phone: string;
    message: string;
}

// Styling Config Interface
interface QrConfig {
    bgType: "solid" | "gradient";
    bgColor: string;
    bgColor2: string;
    bgGradientType: "linear" | "radial";
    fgType: "solid" | "gradient";
    fgColor: string;
    fgColor2: string;
    fgGradientType: "linear" | "radial";
    bodyStyle: "square" | "rounded" | "dots";
    eyeStyle: "square" | "rounded" | "circle";
    useCustomEyeColors: boolean;
    eyeOuterColor: string;
    eyeInnerColor: string;
    logoBackgroundShape: "circle" | "square" | "none";
    logoSize: number; // 10% to 30%
    errorCorrectionLevel: "L" | "M" | "Q" | "H";
}

// Design Presets
interface Preset {
    name: string;
    description: string;
    config: QrConfig;
}

const PRESETS: Preset[] = [
    {
        name: "Classic Slate",
        description:
            "Professional, crisp square modules with a solid background",
        config: {
            bgType: "solid",
            bgColor: "#ffffff",
            bgColor2: "#f3f4f6",
            bgGradientType: "linear",
            fgType: "solid",
            fgColor: "#0f172a",
            fgColor2: "#3b82f6",
            fgGradientType: "linear",
            bodyStyle: "square",
            eyeStyle: "square",
            useCustomEyeColors: false,
            eyeOuterColor: "#0f172a",
            eyeInnerColor: "#0f172a",
            logoBackgroundShape: "square",
            logoSize: 20,
            errorCorrectionLevel: "H",
        },
    },
    {
        name: "Organic Flow",
        description:
            "Smooth rounded modules with a rich magenta-indigo gradient",
        config: {
            bgType: "solid",
            bgColor: "#ffffff",
            bgColor2: "#f5f3ff",
            bgGradientType: "linear",
            fgType: "gradient",
            fgColor: "#6366f1",
            fgColor2: "#d946ef",
            fgGradientType: "linear",
            bodyStyle: "rounded",
            eyeStyle: "rounded",
            useCustomEyeColors: true,
            eyeOuterColor: "#4f46e5",
            eyeInnerColor: "#c084fc",
            logoBackgroundShape: "circle",
            logoSize: 22,
            errorCorrectionLevel: "H",
        },
    },
    {
        name: "Cyberpunk Dots",
        description:
            "Minimalist circular dots with eye-catching teal accent corners",
        config: {
            bgType: "solid",
            bgColor: "#0f172a",
            bgColor2: "#1e1b4b",
            bgGradientType: "radial",
            fgType: "gradient",
            fgColor: "#06b6d4",
            fgColor2: "#3b82f6",
            fgGradientType: "linear",
            bodyStyle: "dots",
            eyeStyle: "circle",
            useCustomEyeColors: true,
            eyeOuterColor: "#06b6d4",
            eyeInnerColor: "#3b82f6",
            logoBackgroundShape: "circle",
            logoSize: 20,
            errorCorrectionLevel: "H",
        },
    },
];

export function QrCodeGenerator() {
    // Form and input types
    const [contentType, setContentType] = useState<
        "url" | "text" | "wifi" | "email" | "sms"
    >("url");
    const [url, setUrl] = useState("https://www.calquanta.com");
    const [text, setText] = useState("");
    const [wifi, setWifi] = useState<WifiConfig>({
        ssid: "",
        pass: "",
        encryption: "WPA",
        hidden: false,
    });
    const [email, setEmail] = useState<EmailConfig>({
        address: "",
        subject: "",
        body: "",
    });
    const [sms, setSms] = useState<SmsConfig>({
        phone: "",
        message: "",
    });

    // Customizer Configurations (initially Classic Slate)
    const [config, setConfig] = useState<QrConfig>({ ...PRESETS[0]!.config });

    // Logo Upload states
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoUrl, setLogoUrl] = useState<string | null>(null);
    const [loadedLogo, setLoadedLogo] = useState<HTMLImageElement | null>(null);

    // Copying status
    const [copied, setCopied] = useState(false);

    // Canvas references
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    // Quick preset selector helper
    const applyPreset = (preset: Preset) => {
        setConfig({ ...preset.config });
    };

    // Construct raw QR content string depending on type selected
    const getQrContent = useCallback((): string => {
        switch (contentType) {
            case "url":
                return url.trim() || "https://www.calquanta.com";
            case "text":
                return text || "CalQuanta Tools";
            case "wifi": {
                const { ssid, pass, encryption, hidden } = wifi;
                if (!ssid) return "WIFI:S:SSID;T:WPA;P:PASSWORD;;";
                return `WIFI:S:${ssid};T:${encryption};P:${pass};H:${hidden ? "true" : "false"};;`;
            }
            case "email": {
                const { address, subject, body } = email;
                if (!address) return "mailto:hello@example.com";
                const query = [];
                if (subject)
                    query.push(`subject=${encodeURIComponent(subject)}`);
                if (body) query.push(`body=${encodeURIComponent(body)}`);
                return `mailto:${address}${query.length > 0 ? "?" + query.join("&") : ""}`;
            }
            case "sms": {
                const { phone, message } = sms;
                if (!phone) return "SMSTO:5551234:Hello";
                return `SMSTO:${phone}:${message}`;
            }
            default:
                return "CalQuanta";
        }
    }, [contentType, url, text, wifi, email, sms]);

    // Load logo image asynchronously
    useEffect(() => {
        if (!logoUrl) return;

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = logoUrl;

        const handleLoad = () => {
            setLoadedLogo(img);
        };

        const handleError = () => {
            console.error("Failed to load logo image");
            setLoadedLogo(null);
        };

        img.onload = handleLoad;
        img.onerror = handleError;

        return () => {
            img.onload = null;
            img.onerror = null;
        };
    }, [logoUrl]);

    // Draw handler
    const drawQr = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const qrText = getQrContent();

        try {
            // 1. Generate Raw QR Matrix
            const qr = QRCode.create(qrText, {
                errorCorrectionLevel: config.errorCorrectionLevel,
            });
            const { modules } = qr;
            const size = modules.size;

            // 2. Compute sizing to fit in 512x512 canvas
            const canvasSize = 512;
            canvas.width = canvasSize;
            canvas.height = canvasSize;
            const cellSize = Math.floor(canvasSize / size);
            const offset = Math.floor((canvasSize - size * cellSize) / 2);

            // 3. Clear and draw background
            ctx.clearRect(0, 0, canvasSize, canvasSize);
            if (config.bgType === "solid") {
                ctx.fillStyle = config.bgColor;
                ctx.fillRect(0, 0, canvasSize, canvasSize);
            } else {
                const startX = 0;
                const startY = 0;
                const endX = canvasSize;
                const endY = canvasSize;
                let bgGrad: CanvasGradient;

                if (config.bgGradientType === "linear") {
                    bgGrad = ctx.createLinearGradient(
                        startX,
                        startY,
                        endX,
                        endY,
                    );
                } else {
                    bgGrad = ctx.createRadialGradient(
                        canvasSize / 2,
                        canvasSize / 2,
                        10,
                        canvasSize / 2,
                        canvasSize / 2,
                        canvasSize / 1.2,
                    );
                }
                bgGrad.addColorStop(0, config.bgColor);
                bgGrad.addColorStop(1, config.bgColor2);
                ctx.fillStyle = bgGrad;
                ctx.fillRect(0, 0, canvasSize, canvasSize);
            }

            // 4. Setup foreground colors / gradients
            let fgStyle: string | CanvasGradient = config.fgColor;
            const startX = offset;
            const startY = offset;
            const endX = offset + size * cellSize;
            const endY = offset + size * cellSize;

            if (config.fgType === "gradient") {
                if (config.fgGradientType === "linear") {
                    const grad = ctx.createLinearGradient(
                        startX,
                        startY,
                        endX,
                        endY,
                    );
                    grad.addColorStop(0, config.fgColor);
                    grad.addColorStop(1, config.fgColor2);
                    fgStyle = grad;
                } else {
                    const centerX = startX + (endX - startX) / 2;
                    const centerY = startY + (endY - startY) / 2;
                    const radius = (endX - startX) / 1.2;
                    const grad = ctx.createRadialGradient(
                        centerX,
                        centerY,
                        0,
                        centerX,
                        centerY,
                        radius,
                    );
                    grad.addColorStop(0, config.fgColor);
                    grad.addColorStop(1, config.fgColor2);
                    fgStyle = grad;
                }
            }

            // Helper to check if row/col is in one of the three finder patterns
            const isFinderPattern = (r: number, c: number) => {
                if (r < 7 && c < 7) return true; // Top-Left
                if (r < 7 && c >= size - 7) return true; // Top-Right
                if (r >= size - 7 && c < 7) return true; // Bottom-Left
                return false;
            };

            // Calculate modules size covered by center logo
            // Always an odd number of modules so it centers perfectly
            const logoModules = loadedLogo
                ? Math.max(3, Math.floor(size * (config.logoSize / 100)) | 1)
                : 0;

            const isLogoArea = (r: number, c: number) => {
                if (logoModules <= 0) return false;
                const center = Math.floor(size / 2);
                const half = Math.floor(logoModules / 2);
                return (
                    r >= center - half &&
                    r <= center + half &&
                    c >= center - half &&
                    c <= center + half
                );
            };

            // 5. Draw QR Body Modules
            ctx.beginPath();
            for (let r = 0; r < size; r++) {
                for (let c = 0; c < size; c++) {
                    if (
                        modules.get(r, c) &&
                        !isFinderPattern(r, c) &&
                        !isLogoArea(r, c)
                    ) {
                        const x = offset + c * cellSize;
                        const y = offset + r * cellSize;

                        if (config.bodyStyle === "dots") {
                            const cx = x + cellSize / 2;
                            const cy = y + cellSize / 2;
                            const rad = cellSize * 0.42;
                            ctx.moveTo(cx + rad, cy);
                            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
                        } else if (config.bodyStyle === "rounded") {
                            const rad = cellSize * 0.25;
                            ctx.roundRect(x, y, cellSize, cellSize, rad);
                        } else {
                            // Square modules
                            ctx.rect(x, y, cellSize, cellSize);
                        }
                    }
                }
            }
            ctx.fillStyle = fgStyle;
            ctx.fill();

            // 6. Draw custom Finder Pattern eyes
            const eyeOuterStyle = config.useCustomEyeColors
                ? config.eyeOuterColor
                : fgStyle;
            const eyeInnerStyle = config.useCustomEyeColors
                ? config.eyeInnerColor
                : fgStyle;

            const drawSingleEye = (x: number, y: number) => {
                const totalEyeSize = 7 * cellSize;

                // Draw outer shape with even-odd cutout
                ctx.fillStyle = eyeOuterStyle;
                ctx.beginPath();
                if (config.eyeStyle === "circle") {
                    ctx.arc(
                        x + totalEyeSize / 2,
                        y + totalEyeSize / 2,
                        totalEyeSize / 2,
                        0,
                        Math.PI * 2,
                    );
                    ctx.arc(
                        x + totalEyeSize / 2,
                        y + totalEyeSize / 2,
                        totalEyeSize / 2 - cellSize,
                        0,
                        Math.PI * 2,
                    );
                } else if (config.eyeStyle === "rounded") {
                    ctx.roundRect(
                        x,
                        y,
                        totalEyeSize,
                        totalEyeSize,
                        cellSize * 2,
                    );
                    ctx.roundRect(
                        x + cellSize,
                        y + cellSize,
                        totalEyeSize - 2 * cellSize,
                        totalEyeSize - 2 * cellSize,
                        cellSize,
                    );
                } else {
                    // Classic square eye
                    ctx.rect(x, y, totalEyeSize, totalEyeSize);
                    ctx.rect(
                        x + cellSize,
                        y + cellSize,
                        totalEyeSize - 2 * cellSize,
                        totalEyeSize - 2 * cellSize,
                    );
                }
                ctx.fill("evenodd");

                // Draw inner dot
                ctx.fillStyle = eyeInnerStyle;
                ctx.beginPath();
                const innerX = x + 2 * cellSize;
                const innerY = y + 2 * cellSize;
                const innerSize = 3 * cellSize;

                if (config.eyeStyle === "circle") {
                    ctx.arc(
                        innerX + innerSize / 2,
                        innerY + innerSize / 2,
                        innerSize / 2,
                        0,
                        Math.PI * 2,
                    );
                } else if (config.eyeStyle === "rounded") {
                    ctx.roundRect(
                        innerX,
                        innerY,
                        innerSize,
                        innerSize,
                        cellSize * 0.8,
                    );
                } else {
                    ctx.rect(innerX, innerY, innerSize, innerSize);
                }
                ctx.fill();
            };

            // Draw three corner finders
            drawSingleEye(offset, offset); // Top-left
            drawSingleEye(offset + (size - 7) * cellSize, offset); // Top-right
            drawSingleEye(offset, offset + (size - 7) * cellSize); // Bottom-left

            // 7. Draw Logo Overlay
            if (loadedLogo) {
                const cx = canvasSize / 2;
                const cy = canvasSize / 2;
                const logoPxSize = canvasSize * (config.logoSize / 100);

                // Draw Background Shield
                if (config.logoBackgroundShape !== "none") {
                    ctx.fillStyle =
                        config.bgType === "solid" ? config.bgColor : "#ffffff";
                    ctx.beginPath();
                    const padding = 8;
                    const shieldSize = logoPxSize + padding * 2;

                    if (config.logoBackgroundShape === "circle") {
                        ctx.arc(cx, cy, shieldSize / 2, 0, Math.PI * 2);
                    } else {
                        // Square (rounded)
                        ctx.roundRect(
                            cx - shieldSize / 2,
                            cy - shieldSize / 2,
                            shieldSize,
                            shieldSize,
                            8,
                        );
                    }
                    ctx.fill();
                }

                // Draw logo image
                ctx.drawImage(
                    loadedLogo,
                    cx - logoPxSize / 2,
                    cy - logoPxSize / 2,
                    logoPxSize,
                    logoPxSize,
                );
            }
        } catch (err) {
            console.error("QR Code rendering error:", err);
        }
    }, [getQrContent, config, loadedLogo]);

    // Redraw QR whenever config, contents, or loaded logo changes
    useEffect(() => {
        drawQr();
    }, [drawQr]);

    // File handler for Custom Logo
    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setLogoFile(file);
        const reader = new FileReader();
        reader.onload = (event) => {
            if (event.target?.result) {
                setLogoUrl(event.target.result as string);
                // Ensure error correction is HIGH when using a logo for scan durability
                setConfig((prev) => ({ ...prev, errorCorrectionLevel: "H" }));
            }
        };
        reader.readAsDataURL(file);
    };

    // Remove logo
    const clearLogo = () => {
        setLogoFile(null);
        setLogoUrl(null);
        setLoadedLogo(null);
    };

    // Exporters
    const downloadPng = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const url = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.download = "custom-qrcode.png";
        a.href = url;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    // Manual SVG Generator
    const downloadSvg = () => {
        const qrText = getQrContent();
        try {
            const qr = QRCode.create(qrText, {
                errorCorrectionLevel: config.errorCorrectionLevel,
            });
            const { modules } = qr;
            const size = modules.size;
            const canvasSize = 512;
            const cellSize = Math.floor(canvasSize / size);
            const offset = Math.floor((canvasSize - size * cellSize) / 2);

            let svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">\n`;

            // SVG Background
            if (config.bgType === "solid") {
                svgContent += `  <rect width="512" height="512" fill="${config.bgColor}" />\n`;
            } else {
                svgContent += `  <defs>\n`;
                if (config.bgGradientType === "linear") {
                    svgContent += `    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">\n`;
                } else {
                    svgContent += `    <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">\n`;
                }
                svgContent += `      <stop offset="0%" stop-color="${config.bgColor}" />\n`;
                svgContent += `      <stop offset="100%" stop-color="${config.bgColor2}" />\n`;
                svgContent +=
                    config.bgGradientType === "linear"
                        ? `    </linearGradient>\n`
                        : `    </radialGradient>\n`;
                svgContent += `  </defs>\n`;
                svgContent += `  <rect width="512" height="512" fill="url(#bgGrad)" />\n`;
            }

            // Foreground style definitions
            svgContent += `  <defs>\n`;
            if (config.fgType === "gradient") {
                if (config.fgGradientType === "linear") {
                    svgContent += `    <linearGradient id="fgGrad" x1="0%" y1="0%" x2="100%" y2="100%">\n`;
                } else {
                    svgContent += `    <radialGradient id="fgGrad" cx="50%" cy="50%" r="70%">\n`;
                }
                svgContent += `      <stop offset="0%" stop-color="${config.fgColor}" />\n`;
                svgContent += `      <stop offset="100%" stop-color="${config.fgColor2}" />\n`;
                svgContent +=
                    config.fgGradientType === "linear"
                        ? `    </linearGradient>\n`
                        : `    </radialGradient>\n`;
            }
            svgContent += `  </defs>\n`;

            const fgFill =
                config.fgType === "gradient" ? "url(#fgGrad)" : config.fgColor;
            const eyeOuterStyle = config.useCustomEyeColors
                ? config.eyeOuterColor
                : fgFill;
            const eyeInnerStyle = config.useCustomEyeColors
                ? config.eyeInnerColor
                : fgFill;

            const isFinderPattern = (r: number, c: number) => {
                if (r < 7 && c < 7) return true;
                if (r < 7 && c >= size - 7) return true;
                if (r >= size - 7 && c < 7) return true;
                return false;
            };

            const logoModules = loadedLogo
                ? Math.max(3, Math.floor(size * (config.logoSize / 100)) | 1)
                : 0;
            const isLogoArea = (r: number, c: number) => {
                if (logoModules <= 0) return false;
                const center = Math.floor(size / 2);
                const half = Math.floor(logoModules / 2);
                return (
                    r >= center - half &&
                    r <= center + half &&
                    c >= center - half &&
                    c <= center + half
                );
            };

            // Draw body path in one group
            svgContent += `  <g fill="${fgFill}">\n`;
            for (let r = 0; r < size; r++) {
                for (let c = 0; c < size; c++) {
                    if (
                        modules.get(r, c) &&
                        !isFinderPattern(r, c) &&
                        !isLogoArea(r, c)
                    ) {
                        const x = offset + c * cellSize;
                        const y = offset + r * cellSize;

                        if (config.bodyStyle === "dots") {
                            const cx = x + cellSize / 2;
                            const cy = y + cellSize / 2;
                            svgContent += `    <circle cx="${cx}" cy="${cy}" r="${cellSize * 0.42}" />\n`;
                        } else if (config.bodyStyle === "rounded") {
                            svgContent += `    <rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="${cellSize * 0.25}" ry="${cellSize * 0.25}" />\n`;
                        } else {
                            svgContent += `    <rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" />\n`;
                        }
                    }
                }
            }
            svgContent += `  </g>\n`;

            // Function to draw SVG Eye
            const buildSvgEye = (x: number, y: number) => {
                const totalSize = 7 * cellSize;
                let eyeMarkup = "";

                // Outer eye path (using evenodd fill rule for cutout)
                if (config.eyeStyle === "circle") {
                    const cx = x + totalSize / 2;
                    const cy = y + totalSize / 2;
                    const rOut = totalSize / 2;
                    const rIn = totalSize / 2 - cellSize;
                    // Compound circle paths
                    eyeMarkup += `  <path fill="${eyeOuterStyle}" fill-rule="evenodd" d="M ${cx} ${cy - rOut} A ${rOut} ${rOut} 0 1 0 ${cx} ${cy + rOut} A ${rOut} ${rOut} 0 1 0 ${cx} ${cy - rOut} Z M ${cx} ${cy - rIn} A ${rIn} ${rIn} 0 1 1 ${cx} ${cy + rIn} A ${rIn} ${rIn} 0 1 1 ${cx} ${cy - rIn} Z" />\n`;
                } else if (config.eyeStyle === "rounded") {
                    const rOut = cellSize * 2;
                    const rIn = cellSize;
                    // Outer rounded rect and inner cutout
                    eyeMarkup += `  <path fill="${eyeOuterStyle}" fill-rule="evenodd" d="M ${x + rOut} ${y} h ${totalSize - 2 * rOut} a ${rOut} ${rOut} 0 0 1 ${rOut} ${rOut} v ${totalSize - 2 * rOut} a ${rOut} ${rOut} 0 0 1 -${rOut} ${rOut} h -${totalSize - 2 * rOut} a ${rOut} ${rOut} 0 0 1 -${rOut} -${rOut} v -${totalSize - 2 * rOut} a ${rOut} ${rOut} 0 0 1 ${rOut} -${rOut} Z M ${x + cellSize + rIn} ${y + cellSize} h ${totalSize - 2 * cellSize - 2 * rIn} a ${rIn} ${rIn} 0 0 1 ${rIn} ${rIn} v ${totalSize - 2 * cellSize - 2 * rIn} a ${rIn} ${rIn} 0 0 1 -${rIn} ${rIn} h -${totalSize - 2 * cellSize - 2 * rIn} a ${rIn} ${rIn} 0 0 1 -${rIn} -${rIn} v -${totalSize - 2 * cellSize - 2 * rIn} a ${rIn} ${rIn} 0 0 1 ${rIn} -${rIn} Z" />\n`;
                } else {
                    // Square
                    eyeMarkup += `  <path fill="${eyeOuterStyle}" fill-rule="evenodd" d="M ${x} ${y} h ${totalSize} v ${totalSize} h -${totalSize} Z M ${x + cellSize} ${y + cellSize} h ${totalSize - 2 * cellSize} v ${totalSize - 2 * cellSize} h -${totalSize - 2 * cellSize} Z" />\n`;
                }

                // Inner eye dot
                const innerX = x + 2 * cellSize;
                const innerY = y + 2 * cellSize;
                const innerSize = 3 * cellSize;

                if (config.eyeStyle === "circle") {
                    eyeMarkup += `  <circle cx="${innerX + innerSize / 2}" cy="${innerY + innerSize / 2}" r="${innerSize / 2}" fill="${eyeInnerStyle}" />\n`;
                } else if (config.eyeStyle === "rounded") {
                    eyeMarkup += `  <rect x="${innerX}" y="${innerY}" width="${innerSize}" height="${innerSize}" rx="${cellSize * 0.8}" ry="${cellSize * 0.8}" fill="${eyeInnerStyle}" />\n`;
                } else {
                    eyeMarkup += `  <rect x="${innerX}" y="${innerY}" width="${innerSize}" height="${innerSize}" fill="${eyeInnerStyle}" />\n`;
                }

                return eyeMarkup;
            };

            svgContent += buildSvgEye(offset, offset); // TL
            svgContent += buildSvgEye(offset + (size - 7) * cellSize, offset); // TR
            svgContent += buildSvgEye(offset, offset + (size - 7) * cellSize); // BL

            // SVG Logo
            if (logoUrl) {
                const cx = canvasSize / 2;
                const cy = canvasSize / 2;
                const logoPxSize = canvasSize * (config.logoSize / 100);
                const padding = 8;
                const shieldSize = logoPxSize + padding * 2;

                // Logo Shield
                if (config.logoBackgroundShape !== "none") {
                    const shieldColor =
                        config.bgType === "solid" ? config.bgColor : "#ffffff";
                    if (config.logoBackgroundShape === "circle") {
                        svgContent += `  <circle cx="${cx}" cy="${cy}" r="${shieldSize / 2}" fill="${shieldColor}" />\n`;
                    } else {
                        svgContent += `  <rect x="${cx - shieldSize / 2}" y="${cy - shieldSize / 2}" width="${shieldSize}" height="${shieldSize}" rx="8" ry="8" fill="${shieldColor}" />\n`;
                    }
                }

                // Logo Image embedded as base64
                svgContent += `  <image x="${cx - logoPxSize / 2}" y="${cy - logoPxSize / 2}" width="${logoPxSize}" height="${logoPxSize}" href="${logoUrl}" />\n`;
            }

            svgContent += `</svg>`;

            const a = document.createElement("a");
            a.download = "custom-qrcode.svg";
            a.href =
                "data:image/svg+xml;charset=utf-8," +
                encodeURIComponent(svgContent);
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } catch (err) {
            console.error("SVG generation error:", err);
        }
    };

    // PDF Exporter
    const downloadPdf = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const doc = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
        });

        // Add visual headers for PDF
        doc.setFont("helvetica", "bold");
        doc.setFontSize(22);
        doc.setTextColor(15, 23, 42); // Slate 900
        doc.text("CalQuanta QR Code", 105, 30, { align: "center" });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139); // Slate 500
        doc.text(
            "Generated entirely in your browser using CalQuanta",
            105,
            38,
            { align: "center" },
        );

        // Add QR canvas image
        const imgData = canvas.toDataURL("image/png");
        // Center the 130mm x 130mm QR code on A4 page (width 210, height 297)
        const qrDim = 130;
        const xPos = (210 - qrDim) / 2;
        const yPos = 55;

        doc.addImage(imgData, "PNG", xPos, yPos, qrDim, qrDim);

        // Add metadata text at bottom
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(79, 70, 229); // Indigo 600
        doc.text("Target Content:", 40, 205);

        doc.setFont("mono", "normal");
        doc.setFontSize(9);
        doc.setTextColor(15, 23, 42);
        const splitText = doc.splitTextToSize(getQrContent(), 130);
        doc.text(splitText, 40, 212);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(148, 163, 184); // Slate 400
        doc.text(
            "Scan with your mobile camera to open or use the content.",
            105,
            260,
            { align: "center" },
        );

        doc.save("calquanta-qrcode.pdf");
    };

    // Copy QR content URL helper
    const copyContent = async () => {
        await navigator.clipboard.writeText(getQrContent());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Header section */}
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3 flex items-center justify-center md:justify-start gap-2">
                            <QrCode className="w-9 h-9 text-brand" /> Free QR Code
                            Generator with Logo
                        </h1>
                        <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                            Create fully customized, modern vector-ready QR
                            codes. Customize colors, gradients, module shapes,
                            eye corners, and embed your brand logo.
                        </p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Settings */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Panel 1: Content Input */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                        <div className="flex items-center gap-2 mb-6 border-b border-slate-100 dark:border-slate-800 pb-3">
                            <span className="text-brand font-black text-lg">
                                01
                            </span>
                            <h2 className="text-lg font-extrabold text-[#0d141b] dark:text-white uppercase tracking-wider">
                                QR Code Content
                            </h2>
                        </div>

                        {/* Content Type Picker tabs */}
                        <div className="grid grid-cols-5 gap-1 mb-6 bg-slate-50 dark:bg-slate-800/50 p-1.5 rounded-lg border border-slate-100 dark:border-slate-800/80">
                            {(
                                ["url", "text", "wifi", "email", "sms"] as const
                            ).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setContentType(type)}
                                    className={`py-2 px-1 text-xs font-bold rounded-md transition-all uppercase tracking-wider cursor-pointer ${
                                        contentType === type
                                            ? "bg-brand text-white shadow-sm"
                                            : "text-slate-600 dark:text-slate-400 hover:text-brand"
                                    }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>

                        {/* Dynamic Input Forms */}
                        <div className="space-y-4">
                            {contentType === "url" && (
                                <div>
                                    <label
                                        htmlFor="qr-url"
                                        className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                    >
                                        Website URL
                                    </label>
                                    <input
                                        id="qr-url"
                                        type="url"
                                        value={url}
                                        onChange={(e) => setUrl(e.target.value)}
                                        placeholder="https://example.com"
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold"
                                    />
                                </div>
                            )}

                            {contentType === "text" && (
                                <div>
                                    <label
                                        htmlFor="qr-text"
                                        className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                    >
                                        Text Content
                                    </label>
                                    <textarea
                                        id="qr-text"
                                        rows={4}
                                        value={text}
                                        onChange={(e) =>
                                            setText(e.target.value)
                                        }
                                        placeholder="Enter plain text or message here..."
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold"
                                    />
                                </div>
                            )}

                            {contentType === "wifi" && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label
                                            htmlFor="wifi-ssid"
                                            className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Network Name (SSID)
                                        </label>
                                        <input
                                            id="wifi-ssid"
                                            type="text"
                                            value={wifi.ssid}
                                            onChange={(e) =>
                                                setWifi({
                                                    ...wifi,
                                                    ssid: e.target.value,
                                                })
                                            }
                                            placeholder="My Home Wi-Fi"
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="wifi-pass"
                                            className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Password
                                        </label>
                                        <input
                                            id="wifi-pass"
                                            type="password"
                                            value={wifi.pass}
                                            disabled={
                                                wifi.encryption === "nopass"
                                            }
                                            onChange={(e) =>
                                                setWifi({
                                                    ...wifi,
                                                    pass: e.target.value,
                                                })
                                            }
                                            placeholder={
                                                wifi.encryption === "nopass"
                                                    ? "No Password Required"
                                                    : "••••••••"
                                            }
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold disabled:opacity-50"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="wifi-encryption"
                                            className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Security Type
                                        </label>
                                        <select
                                            id="wifi-encryption"
                                            value={wifi.encryption}
                                            onChange={(e) =>
                                                setWifi({
                                                    ...wifi,
                                                    encryption: e.target
                                                        .value as WifiConfig["encryption"],
                                                })
                                            }
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-bold"
                                        >
                                            <option value="WPA">
                                                WPA / WPA2
                                            </option>
                                            <option value="WEP">WEP</option>
                                            <option value="nopass">
                                                Unsecured (No Password)
                                            </option>
                                        </select>
                                    </div>
                                    <div className="md:col-span-2 flex items-center gap-2 mt-2">
                                        <input
                                            id="wifi-hidden"
                                            type="checkbox"
                                            checked={wifi.hidden}
                                            onChange={(e) =>
                                                setWifi({
                                                    ...wifi,
                                                    hidden: e.target.checked,
                                                })
                                            }
                                            className="w-4 h-4 text-brand rounded border-slate-300 focus:ring-brand cursor-pointer"
                                        />
                                        <label
                                            htmlFor="wifi-hidden"
                                            className="text-sm font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                                        >
                                            Hidden Network
                                        </label>
                                    </div>
                                </div>
                            )}

                            {contentType === "email" && (
                                <div className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="email-addr"
                                            className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Email Address
                                        </label>
                                        <input
                                            id="email-addr"
                                            type="email"
                                            value={email.address}
                                            onChange={(e) =>
                                                setEmail({
                                                    ...email,
                                                    address: e.target.value,
                                                })
                                            }
                                            placeholder="hello@example.com"
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email-subject"
                                            className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Subject (Optional)
                                        </label>
                                        <input
                                            id="email-subject"
                                            type="text"
                                            value={email.subject}
                                            onChange={(e) =>
                                                setEmail({
                                                    ...email,
                                                    subject: e.target.value,
                                                })
                                            }
                                            placeholder="Inquiry"
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email-body"
                                            className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Message Body (Optional)
                                        </label>
                                        <textarea
                                            id="email-body"
                                            rows={3}
                                            value={email.body}
                                            onChange={(e) =>
                                                setEmail({
                                                    ...email,
                                                    body: e.target.value,
                                                })
                                            }
                                            placeholder="Write your email body..."
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold"
                                        />
                                    </div>
                                </div>
                            )}

                            {contentType === "sms" && (
                                <div className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="sms-phone"
                                            className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Phone Number
                                        </label>
                                        <input
                                            id="sms-phone"
                                            type="tel"
                                            value={sms.phone}
                                            onChange={(e) =>
                                                setSms({
                                                    ...sms,
                                                    phone: e.target.value,
                                                })
                                            }
                                            placeholder="+1 (555) 000-0000"
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="sms-msg"
                                            className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            SMS Message
                                        </label>
                                        <textarea
                                            id="sms-msg"
                                            rows={3}
                                            value={sms.message}
                                            onChange={(e) =>
                                                setSms({
                                                    ...sms,
                                                    message: e.target.value,
                                                })
                                            }
                                            placeholder="Enter text message..."
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-semibold"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Panel 2: Templates */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                        <div className="flex items-center gap-2 mb-6 border-b border-slate-100 dark:border-slate-800 pb-3">
                            <span className="text-brand font-black text-lg">
                                02
                            </span>
                            <h2 className="text-lg font-extrabold text-[#0d141b] dark:text-white uppercase tracking-wider flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-amber-500" />{" "}
                                Choose Design Template
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {PRESETS.map((preset, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => applyPreset(preset)}
                                    className="p-5 border border-slate-100 dark:border-slate-800 hover:border-brand/30 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 text-left hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                                >
                                    <div>
                                        <h3 className="font-extrabold text-[#0d141b] dark:text-white mb-2 group-hover:text-brand transition-colors text-sm">
                                            {preset.name}
                                        </h3>
                                        <p className="text-xs text-[#4c739a] dark:text-slate-400 leading-normal">
                                            {preset.description}
                                        </p>
                                    </div>
                                    <div className="mt-4 flex gap-1 items-center self-end">
                                        <span className="text-[10px] font-black text-brand uppercase tracking-wider group-hover:translate-x-1 transition-transform inline-block">
                                            Apply →
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Panel 3: Customizable Styles */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-6">
                        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                            <span className="text-brand font-black text-lg">
                                03
                            </span>
                            <h2 className="text-lg font-extrabold text-[#0d141b] dark:text-white uppercase tracking-wider">
                                Custom Styles
                            </h2>
                        </div>

                        {/* Styles: Body shape & Eye styles */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label
                                    htmlFor="body-style"
                                    className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                >
                                    Module Body Shape
                                </label>
                                <select
                                    id="body-style"
                                    value={config.bodyStyle}
                                    onChange={(e) =>
                                        setConfig({
                                            ...config,
                                            bodyStyle: e.target
                                                .value as QrConfig["bodyStyle"],
                                        })
                                    }
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-bold"
                                >
                                    <option value="square">
                                        Square (Classic)
                                    </option>
                                    <option value="rounded">
                                        Rounded Squares (Organic)
                                    </option>
                                    <option value="dots">Dots (Modern)</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="eye-style"
                                    className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2"
                                >
                                    Corner Finder Eye Shape
                                </label>
                                <select
                                    id="eye-style"
                                    value={config.eyeStyle}
                                    onChange={(e) =>
                                        setConfig({
                                            ...config,
                                            eyeStyle: e.target
                                                .value as QrConfig["eyeStyle"],
                                        })
                                    }
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-bold"
                                >
                                    <option value="square">Square</option>
                                    <option value="rounded">
                                        Rounded Square
                                    </option>
                                    <option value="circle">
                                        Circular Ring
                                    </option>
                                </select>
                            </div>
                        </div>

                        {/* Colors Settings */}
                        <div className="space-y-6 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                            <h3 className="font-extrabold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                                Color Customization
                            </h3>

                            {/* Background Colors */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        Background Color Type
                                    </label>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() =>
                                                setConfig({
                                                    ...config,
                                                    bgType: "solid",
                                                })
                                            }
                                            className={`px-3 py-1 text-xs font-extrabold rounded-md uppercase tracking-wider transition-all border ${
                                                config.bgType === "solid"
                                                    ? "bg-brand text-white border-brand shadow-sm"
                                                    : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-brand"
                                            }`}
                                        >
                                            Solid
                                        </button>
                                        <button
                                            onClick={() =>
                                                setConfig({
                                                    ...config,
                                                    bgType: "gradient",
                                                })
                                            }
                                            className={`px-3 py-1 text-xs font-extrabold rounded-md uppercase tracking-wider transition-all border ${
                                                config.bgType === "gradient"
                                                    ? "bg-brand text-white border-brand shadow-sm"
                                                    : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-brand"
                                            }`}
                                        >
                                            Gradient
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="bg-color-picker"
                                            className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
                                        >
                                            {config.bgType === "gradient"
                                                ? "Gradient Color Start"
                                                : "Solid Color"}
                                        </label>
                                        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl">
                                            <input
                                                id="bg-color-picker"
                                                type="color"
                                                value={config.bgColor}
                                                onChange={(e) =>
                                                    setConfig({
                                                        ...config,
                                                        bgColor: e.target.value,
                                                    })
                                                }
                                                className="w-8 h-8 rounded-md border-0 cursor-pointer p-0"
                                            />
                                            <input
                                                aria-label="Background color hex code"
                                                type="text"
                                                value={config.bgColor}
                                                onChange={(e) =>
                                                    setConfig({
                                                        ...config,
                                                        bgColor: e.target.value,
                                                    })
                                                }
                                                className="w-full bg-transparent outline-none border-0 text-xs font-bold text-slate-700 dark:text-slate-300"
                                            />
                                        </div>
                                    </div>

                                    {config.bgType === "gradient" && (
                                        <div>
                                            <label
                                                htmlFor="bg-color-2-picker"
                                                className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
                                            >
                                                Gradient Color End
                                            </label>
                                            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl">
                                                <input
                                                    id="bg-color-2-picker"
                                                    type="color"
                                                    value={config.bgColor2}
                                                    onChange={(e) =>
                                                        setConfig({
                                                            ...config,
                                                            bgColor2:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-8 h-8 rounded-md border-0 cursor-pointer p-0"
                                                />
                                                <input
                                                    aria-label="Background gradient end color hex code"
                                                    type="text"
                                                    value={config.bgColor2}
                                                    onChange={(e) =>
                                                        setConfig({
                                                            ...config,
                                                            bgColor2:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-full bg-transparent outline-none border-0 text-xs font-bold text-slate-700 dark:text-slate-300"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {config.bgType === "gradient" && (
                                    <div className="flex items-center justify-between">
                                        <label
                                            htmlFor="bg-gradient-direction"
                                            className="text-xs font-bold text-slate-500 uppercase tracking-wider"
                                        >
                                            Gradient Direction
                                        </label>
                                        <select
                                            id="bg-gradient-direction"
                                            value={config.bgGradientType}
                                            onChange={(e) =>
                                                setConfig({
                                                    ...config,
                                                    bgGradientType: e.target
                                                        .value as QrConfig["bgGradientType"],
                                                })
                                            }
                                            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300"
                                        >
                                            <option value="linear">
                                                Linear (Diagonal)
                                            </option>
                                            <option value="radial">
                                                Radial (Center-Out)
                                            </option>
                                        </select>
                                    </div>
                                )}
                            </div>

                            {/* Foreground Colors */}
                            <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        Foreground Color Type
                                    </label>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() =>
                                                setConfig({
                                                    ...config,
                                                    fgType: "solid",
                                                })
                                            }
                                            className={`px-3 py-1 text-xs font-extrabold rounded-md uppercase tracking-wider transition-all border ${
                                                config.fgType === "solid"
                                                    ? "bg-brand text-white border-brand shadow-sm"
                                                    : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-brand"
                                            }`}
                                        >
                                            Solid
                                        </button>
                                        <button
                                            onClick={() =>
                                                setConfig({
                                                    ...config,
                                                    fgType: "gradient",
                                                })
                                            }
                                            className={`px-3 py-1 text-xs font-extrabold rounded-md uppercase tracking-wider transition-all border ${
                                                config.fgType === "gradient"
                                                    ? "bg-brand text-white border-brand shadow-sm"
                                                    : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-brand"
                                            }`}
                                        >
                                            Gradient
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="fg-color-picker"
                                            className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
                                        >
                                            {config.fgType === "gradient"
                                                ? "Gradient Color Start"
                                                : "Solid Color"}
                                        </label>
                                        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl">
                                            <input
                                                id="fg-color-picker"
                                                type="color"
                                                value={config.fgColor}
                                                onChange={(e) =>
                                                    setConfig({
                                                        ...config,
                                                        fgColor: e.target.value,
                                                    })
                                                }
                                                className="w-8 h-8 rounded-md border-0 cursor-pointer p-0"
                                            />
                                            <input
                                                aria-label="Foreground color hex code"
                                                type="text"
                                                value={config.fgColor}
                                                onChange={(e) =>
                                                    setConfig({
                                                        ...config,
                                                        fgColor: e.target.value,
                                                    })
                                                }
                                                className="w-full bg-transparent outline-none border-0 text-xs font-bold text-slate-700 dark:text-slate-300"
                                            />
                                        </div>
                                    </div>

                                    {config.fgType === "gradient" && (
                                        <div>
                                            <label
                                                htmlFor="fg-color-2-picker"
                                                className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
                                            >
                                                Gradient Color End
                                            </label>
                                            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl">
                                                <input
                                                    id="fg-color-2-picker"
                                                    type="color"
                                                    value={config.fgColor2}
                                                    onChange={(e) =>
                                                        setConfig({
                                                            ...config,
                                                            fgColor2:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-8 h-8 rounded-md border-0 cursor-pointer p-0"
                                                />
                                                <input
                                                    aria-label="Foreground gradient end color hex code"
                                                    type="text"
                                                    value={config.fgColor2}
                                                    onChange={(e) =>
                                                        setConfig({
                                                            ...config,
                                                            fgColor2:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-full bg-transparent outline-none border-0 text-xs font-bold text-slate-700 dark:text-slate-300"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {config.fgType === "gradient" && (
                                    <div className="flex items-center justify-between">
                                        <label
                                            htmlFor="fg-gradient-direction"
                                            className="text-xs font-bold text-slate-500 uppercase tracking-wider"
                                        >
                                            Gradient Direction
                                        </label>
                                        <select
                                            id="fg-gradient-direction"
                                            value={config.fgGradientType}
                                            onChange={(e) =>
                                                setConfig({
                                                    ...config,
                                                    fgGradientType: e.target
                                                        .value as QrConfig["fgGradientType"],
                                                })
                                            }
                                            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300"
                                        >
                                            <option value="linear">
                                                Linear (Diagonal)
                                            </option>
                                            <option value="radial">
                                                Radial (Center-Out)
                                            </option>
                                        </select>
                                    </div>
                                )}
                            </div>

                            {/* Eye Corner custom colors */}
                            <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                                <div className="flex items-center gap-2">
                                    <input
                                        id="custom-eye-colors"
                                        type="checkbox"
                                        checked={config.useCustomEyeColors}
                                        onChange={(e) =>
                                            setConfig({
                                                ...config,
                                                useCustomEyeColors:
                                                    e.target.checked,
                                            })
                                        }
                                        className="w-4 h-4 text-brand rounded border-slate-300 focus:ring-brand cursor-pointer"
                                    />
                                    <label
                                        htmlFor="custom-eye-colors"
                                        className="text-xs font-bold text-slate-500 uppercase tracking-wider cursor-pointer"
                                    >
                                        Use Custom Colors for Eye Corners
                                    </label>
                                </div>

                                {config.useCustomEyeColors && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label
                                                htmlFor="eye-outer-color-picker"
                                                className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
                                            >
                                                Eye Outer Frame
                                            </label>
                                            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl">
                                                <input
                                                    id="eye-outer-color-picker"
                                                    type="color"
                                                    value={config.eyeOuterColor}
                                                    onChange={(e) =>
                                                        setConfig({
                                                            ...config,
                                                            eyeOuterColor:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-8 h-8 rounded-md border-0 cursor-pointer p-0"
                                                />
                                                <input
                                                    aria-label="Outer eye color hex code"
                                                    type="text"
                                                    value={config.eyeOuterColor}
                                                    onChange={(e) =>
                                                        setConfig({
                                                            ...config,
                                                            eyeOuterColor:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-full bg-transparent outline-none border-0 text-xs font-bold text-slate-700 dark:text-slate-300"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="eye-inner-color-picker"
                                                className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
                                            >
                                                Eye Inner Dot
                                            </label>
                                            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl">
                                                <input
                                                    id="eye-inner-color-picker"
                                                    type="color"
                                                    value={config.eyeInnerColor}
                                                    onChange={(e) =>
                                                        setConfig({
                                                            ...config,
                                                            eyeInnerColor:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-8 h-8 rounded-md border-0 cursor-pointer p-0"
                                                />
                                                <input
                                                    aria-label="Inner eye color hex code"
                                                    type="text"
                                                    value={config.eyeInnerColor}
                                                    onChange={(e) =>
                                                        setConfig({
                                                            ...config,
                                                            eyeInnerColor:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-full bg-transparent outline-none border-0 text-xs font-bold text-slate-700 dark:text-slate-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Branding & Logo */}
                        <div className="space-y-6 pt-6 border-t border-slate-100 dark:border-slate-800/60">
                            <h3 className="font-extrabold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                Branding & Logo Overlay
                            </h3>

                            <div className="flex flex-col md:flex-row items-center gap-4">
                                <div className="relative flex-1 w-full">
                                    <input
                                        id="logo-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleLogoUpload}
                                        className="hidden"
                                    />
                                    <label
                                        htmlFor="logo-upload"
                                        className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl hover:border-brand dark:hover:border-brand/60 cursor-pointer transition-all w-full text-center"
                                    >
                                        <Upload className="w-5 h-5 text-slate-400" />
                                        <span className="text-sm font-extrabold text-slate-700 dark:text-slate-300">
                                            {logoFile
                                                ? logoFile.name
                                                : "Upload Logo Image (PNG / JPG)"}
                                        </span>
                                    </label>
                                </div>

                                {logoUrl && (
                                    <button
                                        onClick={clearLogo}
                                        className="flex items-center gap-1 text-xs font-black text-red-500 hover:text-red-600 bg-red-50 dark:bg-red-950/20 px-3 py-2 rounded-lg transition-colors cursor-pointer"
                                    >
                                        <X className="w-4 h-4" /> Remove Logo
                                    </button>
                                )}
                            </div>

                            {logoUrl && (
                                <div className="space-y-4 pt-2">
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                                Logo Size Percentage
                                            </label>
                                            <span className="px-2.5 py-0.5 bg-brand/10 text-brand rounded-md font-extrabold text-xs">
                                                {config.logoSize}%
                                            </span>
                                        </div>
                                        <input
                                            id="logo-size-range"
                                            type="range"
                                            min="10"
                                            max="30"
                                            value={config.logoSize}
                                            onChange={(e) =>
                                                setConfig({
                                                    ...config,
                                                    logoSize: parseInt(
                                                        e.target.value,
                                                    ),
                                                })
                                            }
                                            className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-brand bg-slate-100 dark:bg-slate-800"
                                        />
                                        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                                            <span>10% (Small)</span>
                                            <span>30% (Large)</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="logo-bg-shape"
                                            className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Logo Background Shield Shape
                                        </label>
                                        <select
                                            id="logo-bg-shape"
                                            value={config.logoBackgroundShape}
                                            onChange={(e) =>
                                                setConfig({
                                                    ...config,
                                                    logoBackgroundShape: e
                                                        .target
                                                        .value as QrConfig["logoBackgroundShape"],
                                                })
                                            }
                                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-brand focus:ring-1 focus:ring-brand outline-none text-slate-800 dark:text-white transition-all text-sm font-bold"
                                        >
                                            <option value="circle">
                                                Circular Shield
                                            </option>
                                            <option value="square">
                                                Rounded Square Shield
                                            </option>
                                            <option value="none">
                                                No Shield (Transparent)
                                            </option>
                                        </select>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Panel: Live Preview & Downloads */}
                <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
                    {/* Live Preview Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 flex flex-col items-center">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-wider mb-6 text-center self-stretch">
                            Live Interactive Preview
                        </p>

                        <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-inner flex items-center justify-center max-w-full">
                            <canvas
                                ref={canvasRef}
                                className="w-[320px] h-80 max-w-full rounded-lg shadow-sm border border-slate-200/40 bg-white"
                                style={{ imageRendering: "pixelated" }}
                            />
                        </div>

                        {/* Scan assistance indicator */}
                        <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 px-3 py-1.5 rounded-full border border-slate-100 dark:border-slate-800/20">
                            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                            Active Live Scanner Preview
                        </div>

                        {/* Action buttons */}
                        <div className="grid grid-cols-3 gap-2 w-full mt-8">
                            <button
                                onClick={downloadPng}
                                className="py-3 px-2 bg-brand text-white font-extrabold rounded-xl hover:opacity-95 transition-all shadow-md shadow-brand/10 flex flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-wider cursor-pointer"
                            >
                                <Download className="w-4 h-4" /> PNG Image
                            </button>
                            <button
                                onClick={downloadSvg}
                                className="py-3 px-2 bg-indigo-600 text-white font-extrabold rounded-xl hover:opacity-95 transition-all shadow-md shadow-indigo-600/10 flex flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-wider cursor-pointer"
                            >
                                <Download className="w-4 h-4" /> SVG Vector
                            </button>
                            <button
                                onClick={downloadPdf}
                                className="py-3 px-2 bg-slate-800 dark:bg-slate-700 text-white font-extrabold rounded-xl hover:opacity-95 transition-all shadow-md shadow-slate-800/10 flex flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-wider cursor-pointer"
                            >
                                <Download className="w-4 h-4" /> PDF Print
                            </button>
                        </div>
                    </div>

                    {/* QR Info and Details */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">
                                Code Specifications
                            </h3>
                            <button
                                onClick={copyContent}
                                className="text-xs font-black text-brand hover:underline flex items-center gap-1 cursor-pointer"
                            >
                                {copied ? (
                                    <Check className="w-3.5 h-3.5 text-green-500" />
                                ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                )}
                                {copied ? "Copied" : "Copy Raw Content"}
                            </button>
                        </div>

                        <div className="space-y-3.5">
                            <div className="flex justify-between text-xs">
                                <span className="font-semibold text-slate-500">
                                    Error Correction Level
                                </span>
                                <select
                                    aria-label="Error Correction Level"
                                    value={config.errorCorrectionLevel}
                                    onChange={(e) =>
                                        setConfig({
                                            ...config,
                                            errorCorrectionLevel: e.target
                                                .value as QrConfig["errorCorrectionLevel"],
                                        })
                                    }
                                    className="bg-transparent border-0 text-slate-800 dark:text-white font-bold text-right outline-none cursor-pointer"
                                >
                                    <option value="L">L (7% Recovery)</option>
                                    <option value="M">M (15% Recovery)</option>
                                    <option value="Q">Q (25% Recovery)</option>
                                    <option value="H">
                                        H (30% Recovery - Recommended for Logo)
                                    </option>
                                </select>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="font-semibold text-slate-500">
                                    Logo Embedded
                                </span>
                                <span className="font-bold text-slate-800 dark:text-white">
                                    {logoFile ? "Yes" : "No"}
                                </span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="font-semibold text-slate-500">
                                    Raw Content Length
                                </span>
                                <span className="font-bold text-slate-800 dark:text-white">
                                    {getQrContent().length} characters
                                </span>
                            </div>
                        </div>

                        {logoFile && config.errorCorrectionLevel !== "H" && (
                            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 text-[11px] text-amber-600 dark:text-amber-400 font-semibold leading-normal">
                                ⚠️ Note: Error correction level was adjusted.
                                High Level (H - 30%) is strongly recommended
                                when overlaying logos to maintain code
                                readability.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
